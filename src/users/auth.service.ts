import { Injectable, BadRequestException, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { scrypt as _scrypt, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { generateHashedPassword } from "../common/generatePassword.js";

const scrypt = promisify(_scrypt);
@Injectable()
export class AuthService {
  constructor(private userService: UsersService) {}

  async signUp(username: string, password: string) {
    // ── 1. Check if the username is already in use
    const users = await this.userService.find(username);
    if (users.length > 0) {
      throw new BadRequestException("Username already in use");
    }

    // ── 2. Hash the password
    const result = await generateHashedPassword(password);
    // ── 3. Create a new user and save it to the database
    const user = await this.userService.create(username, result);

    // ── 4. Return the user
    return user;
  }

  async signIn(username: string, password: string) {
    // ── 1. Find the user
    const [user] = await this.userService.find(username);
    // ── 2. Check if the user exists
    if (!user) {
      throw new UnauthorizedException("Unauthorized access");
    }
    // ── 3. Extract the salt and hash from the password in the database
    const [salt, storedHash] = user.password.split(".");

    // ── 4. Hash the password together with the extracted salt
    const hash = (await scrypt(password, salt, 32)) as Buffer;
    // ── 5. Compare the hash with the hash in the database
    // `timingSafeEqual` needs two Buffers of the same length: it throws instead
    // of returning false when they differ, so check the length ourselves first
    const storedHashBuffer = Buffer.from(storedHash, "hex");
    if (hash.length !== storedHashBuffer.length || !timingSafeEqual(hash, storedHashBuffer)) {
      throw new UnauthorizedException("Unauthorized access");
    }
    // ── 6. If the hashes match, return the user
    return user;
  }
}
