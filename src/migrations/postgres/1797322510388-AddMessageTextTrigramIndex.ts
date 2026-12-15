import { MigrationInterface, QueryRunner } from "typeorm";

export class AddMessageTextTrigramIndex1797322510388 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS pg_trgm`);
    await queryRunner.query(
      `CREATE INDEX "IDX_message_text_trgm" ON "message" USING GIN (LOWER("text") gin_trgm_ops)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."IDX_message_text_trgm"`);
  }
}
