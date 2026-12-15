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
    const user = await this.authService.signUp(body.email, body.password);
    return user;
  }

  // /auth/login
  @Post("signin")
  @Public()
  async login(@Body() body: CreateUserDto, @Session() session: any) {
    const user = await this.authService.signIn(body.email, body.password);
    session.userId = user.id;
    return user;
  }

  @Get("whoAmI")
  whoAmI(@CurrentUser() user: User) {
    return user;
  }

  @Post("/signout")
  signOut(@Session() session: any) {
    session.userId = null;
  }
  // /auth/:id
  @Get("/:id")
  @UseGuards(AdminGuard)
  async findOne(@Param("id") id: string) {
    const user = await this.usersService.findOne(parseInt(id));
    if (!user) {
      throw new NotFoundException("User not found");
    }
    return user;
  }

  // /auth?email=test@test.com
  @Get()
  @UseGuards(AdminGuard)
  findAllUsers(@Query("email") email: string) {
    return this.usersService.find(email);
  }

  // /auth/:id
  @Delete("/:id")
  @UseGuards(AdminGuard)
  removeUser(@Param("id") id: string) {
    return this.usersService.remove(parseInt(id));
  }

  // /auth/:id
  @Patch("/:id")
  @UseGuards(AdminGuard)
  updateUser(@Param("id") id: string, @Body() user: UpdateUserDto) {
    return this.usersService.update(parseInt(id), user);
  }
}
