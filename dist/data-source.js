import { DataSource } from "typeorm";
import { config as loadEnv } from "dotenv";
import { LogFile } from "./log_file/log_file.entity.js";
import { Server } from "./server/server.entity.js";
import { Message } from "./messages/message.entity.js";
import pg from "pg";
import { User } from "./users/user.entity.js";
import { KeyWord } from "./keywords/keywords.entity.js";
pg.types.setTypeParser(pg.types.builtins.INT8, Number);
export function safeReadEnv(key) {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Missing env variable ${key}`);
    }
    return value;
}
loadEnv({ path: `.env.${safeReadEnv("NODE_ENV")}`, quiet: true });
const dataSourceObjectBase = {
    entities: [LogFile, Server, Message, User, KeyWord],
};
function getDataSourceOptions() {
    switch (safeReadEnv("DB_TYPE")) {
        case "postgres":
            return {
                ...dataSourceObjectBase,
                type: "postgres",
                url: safeReadEnv("DATABASE_URL"),
                migrations: ["dist/migrations/postgres/*.js"],
                migrationsRun: true,
                synchronize: false,
            };
        case "sqlite":
            return {
                ...dataSourceObjectBase,
                type: "better-sqlite3",
                database: safeReadEnv("DB_NAME"),
                synchronize: true,
            };
        default:
            throw new Error(`Unknown database type ${safeReadEnv("DB_TYPE")}`);
    }
}
export const dataSourceOptions = getDataSourceOptions();
export default new DataSource(dataSourceOptions);
//# sourceMappingURL=data-source.js.map