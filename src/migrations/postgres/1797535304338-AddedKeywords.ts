import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedKeywords1797535304338 implements MigrationInterface {
    name = 'AddedKeywords1797535304338'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."key_word_severity_enum" AS ENUM('low', 'medium', 'high')`);
        await queryRunner.query(`CREATE TABLE "key_word" ("id" SERIAL NOT NULL, "keyword" character varying NOT NULL, "severity" "public"."key_word_severity_enum" NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_86726b88283da982b4745d6c408" UNIQUE ("keyword"), CONSTRAINT "PK_d9a28d366459744fb6a8a74dcb8" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "key_word"`);
        await queryRunner.query(`DROP TYPE "public"."key_word_severity_enum"`);
    }

}
