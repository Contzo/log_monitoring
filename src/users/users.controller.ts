import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Query,
  Delete,
  Patch,
  NotFoundException,
  Session,
  UseGuards,
  ParseIntPipe,
  Req,
} from "@nestjs/common";
import { CreateUserDto } from "./dtos/create-user.dto.js";
import { UsersService } from "./users.service.js";
import { UpdateUserDto } from "./dtos/update-user.dto.js";
import { UserDto } from "./dtos/user.dto.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { AuthService } from "./auth.service.js";
import { CurrentUser } from "./decorators/current-user.decorator.js";
import { User } from "./user.entity.js";
import { Public } from "../guards/public.decorator.js";
import { AdminGuard } from "../guards/admin.guard.js";
import { type Request } from "express";
import { GetUserDto } from "./dtos/get-user.dto.js";
import { Throttle } from "@nestjs/throttler";

@Controller("auth")
@Serialize(UserDto)
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private authService: AuthService,
  ) {} // inject the service

  // /auth/signup
  @Post("signup")
  @UseGuards(AdminGuard)
  async createUser(@Body() body: CreateUserDto) {
    const user = await this.authService.signUp(body.username, body.password);
    return user;
  }

  // /auth/login
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post("signin")
  @Public()
  async login(@Body() body: CreateUserDto, @Session() session: any) {
    const user = await this.authService.signIn(body.username, body.password);
    session.userId = user.id;
    return user;
  }

  @Get("whoAmI")
  whoAmI(@CurrentUser() user: User) {
    return user;
  }

  @Post("/signout")
  signOut(@Req() request: Request) {
    request.session = null;
  }

  // /auth/:id
  @Get("/:id")
  @UseGuards(AdminGuard)
  async findOne(@Param("id", ParseIntPipe) id: number) {
    const user = await this.usersService.findOne(id);
    if (!user) {
      throw new NotFoundException("User not found");
    }
    return user;
  }

  // /auth?username=alice
  @Get()
  @UseGuards(AdminGuard)
  findAllUsers(@Query() queryObject: GetUserDto) {
    return this.usersService.find(queryObject.username);
  }

  // /auth/:id
  @Delete("/:id")
  @UseGuards(AdminGuard)
  removeUser(@Param("id", ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }

  // /auth/:id
  @Patch("/:id")
  @UseGuards(AdminGuard)
  updateUser(@Param("id", ParseIntPipe) id: number, @Body() user: UpdateUserDto) {
    return this.usersService.update(id, user);
  }
}
