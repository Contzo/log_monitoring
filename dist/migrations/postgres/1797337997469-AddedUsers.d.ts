import { MigrationInterface, QueryRunner } from "typeorm";
export declare class AddedUsers1797337997469 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
