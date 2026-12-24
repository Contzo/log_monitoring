export class ReplaceEmailWithUsername1797429704486 {
    name = 'ReplaceEmailWithUsername1797429704486';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "email" TO "username"`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "UQ_78a916df40e02a9deb1c4b75edb" UNIQUE ("username")`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "UQ_78a916df40e02a9deb1c4b75edb"`);
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "username" TO "email"`);
    }
}
//# sourceMappingURL=1797429704486-ReplaceEmailWithUsername.js.map