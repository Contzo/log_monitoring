var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Module, ValidationPipe } from "@nestjs/common";
import { APP_PIPE, APP_GUARD } from "@nestjs/core";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { PollModule } from "./poll/poll.module.js";
import { LogFileModule } from "./log_file/log_file.module.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { dataSourceOptions } from "./data-source.js";
import { ServerModule } from "./server/server.module.js";
import { ConfigModule } from "@nestjs/config";
import { SshModule } from "./ssh/ssh.module.js";
import { MessagesModule } from "./messages/messages.module.js";
import cookieSession from "cookie-session";
import { UsersModule } from "./users/users.module.js";
import { AuthGuard } from "./guards/auth.guard.js";
import { safeReadEnv } from "./data-source.js";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { KeywordsModule } from './keywords/keywords.module.js';
const SESSION_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
let AppModule = class AppModule {
    constructor() { }
    configure(consumer) {
        consumer
            .apply(cookieSession({
            keys: [safeReadEnv("COOKIE_KEY")],
            sameSite: "lax",
            secure: safeReadEnv("NODE_ENV") === "production",
            maxAge: SESSION_MAX_AGE_MS,
        }))
            .forRoutes("*");
    }
};
AppModule = __decorate([
    Module({
        imports: [
            TypeOrmModule.forRoot(dataSourceOptions),
            ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: `.env.${process.env.NODE_ENV}`,
            }),
            ThrottlerModule.forRoot({
                throttlers: [
                    {
                        ttl: 60000,
                        limit: 100,
                    },
                ],
            }),
            PollModule,
            LogFileModule,
            ServerModule,
            SshModule,
            MessagesModule,
            UsersModule,
            KeywordsModule,
        ],
        controllers: [AppController],
        providers: [
            AppService,
            {
                provide: APP_PIPE,
                useValue: new ValidationPipe({
                    whitelist: true,
                    transform: true,
                }),
            },
            {
                provide: APP_GUARD,
                useClass: ThrottlerGuard,
            },
            {
                provide: APP_GUARD,
                useClass: AuthGuard,
            },
        ],
    }),
    __metadata("design:paramtypes", [])
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map