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
exports.ChatProcessDto = exports.Options = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class Options {
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Options.prototype, "parentMessageId", void 0);
exports.Options = Options;
class ChatProcessDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'AI 模型' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatProcessDto.prototype, "model", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '模型名称' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatProcessDto.prototype, "modelName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '聊天内容' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatProcessDto.prototype, "prompt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '模型类型' }),
    __metadata("design:type", Number)
], ChatProcessDto.prototype, "modelType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '模型头像' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatProcessDto.prototype, "modelAvatar", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '对话选项' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Options),
    __metadata("design:type", Options)
], ChatProcessDto.prototype, "options", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '文件信息' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatProcessDto.prototype, "fileInfo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '上传图片id' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatProcessDto.prototype, "drawId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '应用ID' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], ChatProcessDto.prototype, "appId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '使用插件ID' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], ChatProcessDto.prototype, "usingPluginId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '应用额外预设' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatProcessDto.prototype, "appExtraPreset", void 0);
exports.ChatProcessDto = ChatProcessDto;
