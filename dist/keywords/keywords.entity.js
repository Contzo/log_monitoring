var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";
export const SEVERITIES = ["low", "medium", "high"];
let KeyWord = class KeyWord {
    id;
    keyword;
    severity;
    createdAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], KeyWord.prototype, "id", void 0);
__decorate([
    Column({
        unique: true,
        transformer: {
            to: (value) => (typeof value === "string" ? value.toLowerCase() : value),
            from: (value) => value,
        },
    }),
    __metadata("design:type", String)
], KeyWord.prototype, "keyword", void 0);
__decorate([
    Column({ type: "enum", enum: SEVERITIES }),
    __metadata("design:type", String)
], KeyWord.prototype, "severity", void 0);
__decorate([
    CreateDateColumn({ type: "timestamptz" }),
    __metadata("design:type", Date)
], KeyWord.prototype, "createdAt", void 0);
KeyWord = __decorate([
    Entity()
], KeyWord);
export { KeyWord };
//# sourceMappingURL=keywords.entity.js.map