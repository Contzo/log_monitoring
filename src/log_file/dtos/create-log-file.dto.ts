import { IsString, IsNotEmpty, IsInt, MaxLength, Matches } from "class-validator";

export class CreateLogFileDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  // Absolute path; only letters, digits, . _ - and /; must not end with "/"
  @Matches(/^\/[A-Za-z0-9._\/-]*[A-Za-z0-9._-]$/, {
    message: "logPath must be an absolute file path using only letters, digits, . _ - and /",
  })
  // No ".." segment (a lookahead, because @Matches can't express "must NOT match")
  @Matches(/^(?!.*(?:^|\/)\.\.(?:\/|$))/, {
    message: "logPath must not contain '..' segments",
  })
  logPath: string;

  @IsNotEmpty()
  @IsInt()
  serverId: number;
}
