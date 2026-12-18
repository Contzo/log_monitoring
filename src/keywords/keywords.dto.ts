import { Expose, Transform } from "class-transformer";
import { IsIn, IsNotEmpty, IsString, MaxLength } from "class-validator";
import { SEVERITIES, type Severity } from "./keywords.entity.js";

export class CreateKeywordDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @Transform(({ value }) => (typeof value === "string" ? value.trim().toLowerCase() : value))
  keyword: string;

  @IsIn(SEVERITIES)
  severity: Severity;
}

export class KeywordDto {
  @Expose() id: number;
  @Expose() keyword: string;
  @Expose() severity: Severity;
  @Expose() createdAt: Date;
}
