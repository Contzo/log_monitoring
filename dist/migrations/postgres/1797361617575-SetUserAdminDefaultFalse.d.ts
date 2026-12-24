import { MigrationInterface, QueryRunner } from "typeorm";
export declare class SetUserAdminDefaultFalse1797361617575 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
