import { IsNotEmpty, IsString, MinLength, ValidateIf } from "class-validator";

export class UpdateUserDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  username?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  password?: string;
}
