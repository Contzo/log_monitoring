import {
  Injectable,
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { randomBytes, scrypt as _scrypt, timingSafeEqual } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_scrypt);
@Injectable()
export class AuthService {
  constructor(private userService: UsersService) {}

  async signUp(email: string, password: string) {
    // ── 1. Check if the email is already in use
    const users = await this.userService.find(email);
    if (users.length > 0) {
      throw new BadRequestException('Email already in use');
    }

    // ── 2. Hash the password
    // ── 2.1 Generate the salt ────────────────
    const salt = randomBytes(8).toString('hex'); // 8 bytes of random data
    // ── 2.2 Hash the salt and the password together
    const hash = (await scrypt(password, salt, 32)) as Buffer;
    // ── 2.3 Join the hash and salt ───────────
    const result = salt + '.' + hash.toString('hex');

    // ── 3. Create a new user and save it to the database
    const user = await this.userService.create(email, result);

    // ── 4. Return the user
    return user;
  }

  async signIn(email: string, password: string) {
    // ── 1. Find the user
    console.log(await this.userService.find(email));
    const [user] = await this.userService.find(email);
    // ── 2. Check if the user exists
    if (!user) {
      throw new NotFoundException('User not found');
    }
    // ── 3. Extract the salt and hash from the password in the database
    const [salt, storedHash] = user.password.split('.');
    console.log(salt, storedHash);

    // ── 4. Hash the password together with the extracted salt
    const hash = (await scrypt(password, salt, 32)) as Buffer;
    console.log(hash.toString('hex'));
    // ── 5. Compare the hash with the hash in the database
    // `timingSafeEqual` needs two Buffers of the same length: it throws instead
    // of returning false when they differ, so check the length ourselves first
    const storedHashBuffer = Buffer.from(storedHash, 'hex');
    if (
      hash.length !== storedHashBuffer.length ||
      !timingSafeEqual(hash, storedHashBuffer)
    ) {
      throw new UnauthorizedException('Invalid password');
    }
    // ── 6. If the hashes match, return the user
    return user;
  }
}
