import { MigrationInterface, QueryRunner } from "typeorm";
export declare class ReplaceEmailWithUsername1797429704486 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
