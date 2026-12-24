import { randomBytes, scrypt as _scrypt } from "crypto";
import { promisify } from "util";
const scrypt = promisify(_scrypt);
export async function generateHashedPassword(plainPassword) {
    const salt = randomBytes(16).toString("hex");
    const hash = (await scrypt(plainPassword, salt, 32));
    return salt + "." + hash.toString("hex");
}
//# sourceMappingURL=generatePassword.js.map