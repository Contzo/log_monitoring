import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity.js";
import { generateHashedPassword } from "../common/generatePassword.js";

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repository: Repository<User>) {}

  create(username: string, password: string) {
    const user = this.repository.create({ username, password });

    return this.repository.save(user);
  }

  // Find one user using the id
  findOne(id: number): Promise<User | null> {
    return this.repository.findOne({ where: { id } });
  }

  // Find all the users with the matching username
  find(username: string): Promise<User[] | []> {
    return this.repository.find({ where: { username } });
  }

  // Update the user with the matching id
  async update(id: number, attrs: Partial<User>): Promise<User> {
    // find the user
    const user = await this.repository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException("User not found");
    }
    if (attrs.username) {
      const [existing] = await this.find(attrs.username);
      if (existing && existing.id !== id) {
        throw new BadRequestException("Username already in use");
      }
    }
    if (attrs.password) {
      attrs.password = await generateHashedPassword(attrs.password);
    }
    Object.assign(user, attrs); // update the user
    return this.repository.save(user);
  }

  // Delete the user with the matching id
  async remove(id: number): Promise<void> {
    // find the user
    const user = await this.repository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException("User not found");
    }
    await this.repository.remove(user);
  }
}
