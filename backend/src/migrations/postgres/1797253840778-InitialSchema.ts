import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1797253840778 implements MigrationInterface {
    name = 'InitialSchema1797253840778'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "server" ("id" SERIAL NOT NULL, "serverName" character varying NOT NULL, "serverIp" character varying NOT NULL, "sshUser" character varying NOT NULL, "sshPort" integer NOT NULL, "lastSuccessAt" TIMESTAMP WITH TIME ZONE, "lastErrorAt" TIMESTAMP WITH TIME ZONE, "lastError" character varying, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_a4e9826199bbe951461bb69a797" UNIQUE ("serverName"), CONSTRAINT "UQ_fbbf5c61c04806c2dc0bd79b441" UNIQUE ("serverIp"), CONSTRAINT "PK_f8b8af38bdc23b447c0a57c7937" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "message" ("id" BIGSERIAL NOT NULL, "text" text NOT NULL, "logFileId" integer NOT NULL, "startOffset" bigint NOT NULL, "generation" bigint NOT NULL DEFAULT '0', "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_ba01f0a3e0123651915008bc578" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_04f7ecc7430fc2728f9b5c948e" ON "message"  ("logFileId", "id") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_a3e545a3de9d5499a0aff18a33" ON "message"  ("logFileId", "generation", "startOffset") `);
        await queryRunner.query(`CREATE TABLE "log_file" ("id" SERIAL NOT NULL, "logPath" character varying NOT NULL, "isEnabled" boolean NOT NULL DEFAULT false, "inode" character varying, "byteOffset" bigint NOT NULL DEFAULT '0', "generation" bigint NOT NULL DEFAULT '0', "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "lastSuccessAt" TIMESTAMP WITH TIME ZONE, "lastErrorAt" TIMESTAMP WITH TIME ZONE, "lastError" character varying, "serverId" integer NOT NULL, CONSTRAINT "PK_afb465958faf26da3335960426c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_a0a18d389a0254f30fbe4fafca" ON "log_file"  ("serverId", "logPath") `);
        await queryRunner.query(`ALTER TABLE "message" ADD CONSTRAINT "FK_e6bec965c2f4a33f746035476fb" FOREIGN KEY ("logFileId") REFERENCES "log_file"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "log_file" ADD CONSTRAINT "FK_89a142c4096f9fd1e21b81d6e12" FOREIGN KEY ("serverId") REFERENCES "server"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "log_file" DROP CONSTRAINT "FK_89a142c4096f9fd1e21b81d6e12"`);
        await queryRunner.query(`ALTER TABLE "message" DROP CONSTRAINT "FK_e6bec965c2f4a33f746035476fb"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a0a18d389a0254f30fbe4fafca"`);
        await queryRunner.query(`DROP TABLE "log_file"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a3e545a3de9d5499a0aff18a33"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_04f7ecc7430fc2728f9b5c948e"`);
        await queryRunner.query(`DROP TABLE "message"`);
        await queryRunner.query(`DROP TABLE "server"`);
    }

}
