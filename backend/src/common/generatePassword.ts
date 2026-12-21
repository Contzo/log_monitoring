import { randomBytes, scrypt as _scrypt } from "crypto";
import { promisify } from "util";

const scrypt = promisify(_scrypt);
export async function generateHashedPassword(plainPassword: string): Promise<string> {
  const salt = randomBytes(16).toString("hex"); // 16 bytes of random data
  // ── 2.2 Hash the salt and the password together
  const hash = (await scrypt(plainPassword, salt, 32)) as Buffer;
  // ── 2.3 Join the hash and salt ───────────
  return salt + "." + hash.toString("hex");
}
