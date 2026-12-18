import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { KeyWord } from "./keywords.entity.js";
import { CreateKeywordDto } from "./keywords.dto.js";
import { handleDbError } from "../common/db-errors.js";

@Injectable()
export class KeywordsService {
  constructor(@InjectRepository(KeyWord) private readonly repository: Repository<KeyWord>) {}

  findAll() {
    return this.repository.find({ order: { keyword: "ASC" } });
  }

  async create(dto: CreateKeywordDto) {
    try {
      return await this.repository.save(this.repository.create(dto));
    } catch (error) {
      handleDbError(error, `Keyword "${dto.keyword}" already exists`);
    }
  }

  async remove(id: number) {
    const result = await this.repository.delete(id);
    if (result.affected === 0) throw new NotFoundException(`Keyword ${id} not found`);
  }
}
