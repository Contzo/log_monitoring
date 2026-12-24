export class AddMessageTextTrigramIndex1797322510388 {
    async up(queryRunner) {
        await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS pg_trgm`);
        await queryRunner.query(`CREATE INDEX "IDX_message_text_trgm" ON "message" USING GIN (LOWER("text") gin_trgm_ops)`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP INDEX "public"."IDX_message_text_trgm"`);
    }
}
//# sourceMappingURL=1797322510388-AddMessageTextTrigramIndex.js.map