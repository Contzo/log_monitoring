import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { KeywordsController } from "./keywords.controller.js";
import { KeywordsService } from "./keywords.service.js";
import { KeyWord } from "./keywords.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([KeyWord])],
  controllers: [KeywordsController],
  providers: [KeywordsService],
})
export class KeywordsModule {}
