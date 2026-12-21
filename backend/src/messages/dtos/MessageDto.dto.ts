import { Expose } from "class-transformer";

export class MessageDto {
  @Expose()
  id: number;

  @Expose()
  text: string;

  @Expose()
  logFileId: number;

  @Expose()
  createdAt: Date;
}
