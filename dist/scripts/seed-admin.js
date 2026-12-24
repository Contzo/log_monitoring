import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import dataSource from "../data-source.js";
import { User } from "../users/user.entity.js";
import { generateHashedPassword } from "../common/generatePassword.js";
const USERNAME = "admin";
const MIN_LENGTH = 10;
async function askHidden(question) {
    const muted = new Writable({ write: (_chunk, _encoding, done) => done() });
    const rl = createInterface({ input: process.stdin, output: muted, terminal: true });
    process.stdout.write(question);
    try {
        return await rl.question("");
    }
    finally {
        rl.close();
        process.stdout.write("\n");
    }
}
async function seedAdmin() {
    if (!process.stdin.isTTY) {
        throw new Error("Run this script from an interactive terminal");
    }
    await dataSource.initialize();
    try {
        const users = dataSource.getRepository(User);
        const exists = await users.exists({ where: [{ username: USERNAME }, { admin: true }] });
        if (exists) {
            console.log("An admin already exists, nothing to do");
            return;
        }
        const password = await askHidden(`Password for "${USERNAME}": `);
        if (password.length < MIN_LENGTH) {
            throw new Error(`Password must be at least ${MIN_LENGTH} characters`);
        }
        if (password !== (await askHidden("Repeat password: "))) {
            throw new Error("Passwords do not match");
        }
        await users.save(users.create({
            username: USERNAME,
            password: await generateHashedPassword(password),
            admin: true,
        }));
        console.log(`Created admin user "${USERNAME}"`);
    }
    finally {
        await dataSource.destroy();
    }
}
await seedAdmin();
//# sourceMappingURL=seed-admin.js.map