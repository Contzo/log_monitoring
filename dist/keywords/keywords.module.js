var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { KeywordsController } from "./keywords.controller.js";
import { KeywordsService } from "./keywords.service.js";
import { KeyWord } from "./keywords.entity.js";
let KeywordsModule = class KeywordsModule {
};
KeywordsModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([KeyWord])],
        controllers: [KeywordsController],
        providers: [KeywordsService],
    })
], KeywordsModule);
export { KeywordsModule };
//# sourceMappingURL=keywords.module.js.map