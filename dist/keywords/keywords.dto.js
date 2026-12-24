var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Expose, Transform } from "class-transformer";
import { IsIn, IsNotEmpty, IsString, MaxLength } from "class-validator";
import { SEVERITIES } from "./keywords.entity.js";
export class CreateKeywordDto {
    keyword;
    severity;
}
__decorate([
    IsString(),
    IsNotEmpty(),
    MaxLength(100),
    Transform(({ value }) => (typeof value === "string" ? value.trim().toLowerCase() : value)),
    __metadata("design:type", String)
], CreateKeywordDto.prototype, "keyword", void 0);
__decorate([
    IsIn(SEVERITIES),
    __metadata("design:type", String)
], CreateKeywordDto.prototype, "severity", void 0);
export class KeywordDto {
    id;
    keyword;
    severity;
    createdAt;
}
__decorate([
    Expose(),
    __metadata("design:type", Number)
], KeywordDto.prototype, "id", void 0);
__decorate([
    Expose(),
    __metadata("design:type", String)
], KeywordDto.prototype, "keyword", void 0);
__decorate([
    Expose(),
    __metadata("design:type", String)
], KeywordDto.prototype, "severity", void 0);
__decorate([
    Expose(),
    __metadata("design:type", Date)
], KeywordDto.prototype, "createdAt", void 0);
//# sourceMappingURL=keywords.dto.js.map