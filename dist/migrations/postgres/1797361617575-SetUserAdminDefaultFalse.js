export class SetUserAdminDefaultFalse1797361617575 {
    name = 'SetUserAdminDefaultFalse1797361617575';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "admin" SET DEFAULT false`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "admin" SET DEFAULT true`);
    }
}
//# sourceMappingURL=1797361617575-SetUserAdminDefaultFalse.js.map