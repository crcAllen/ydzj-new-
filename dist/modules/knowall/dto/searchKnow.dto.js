"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchKnowDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class SearchKnowDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ description: '搜索内容' }),
    (0, class_validator_1.IsNotEmpty)({ message: '搜索内容不能为空' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchKnowDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '知识库ID列表，逗号分隔' }),
    (0, class_validator_1.IsNotEmpty)({ message: '知识库ID不能为空' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchKnowDto.prototype, "know_ids", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '相似度阈值' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], SearchKnowDto.prototype, "threshold", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '返回结果数量' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], SearchKnowDto.prototype, "limit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '是否使用大模型重排序', default: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (value === 'true')
            return true;
        if (value === 'false')
            return false;
        return value;
    }),
    __metadata("design:type", Boolean)
], SearchKnowDto.prototype, "use_rerank", void 0);
exports.SearchKnowDto = SearchKnowDto;
