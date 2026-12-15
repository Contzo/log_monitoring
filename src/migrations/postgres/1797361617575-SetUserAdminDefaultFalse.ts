import { MigrationInterface, QueryRunner } from "typeorm";

export class SetUserAdminDefaultFalse1797361617575 implements MigrationInterface {
    name = 'SetUserAdminDefaultFalse1797361617575'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "admin" SET DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "admin" SET DEFAULT true`);
    }

}
