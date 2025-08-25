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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromptController = void 0;
const adminAuth_guard_1 = require("../../common/auth/adminAuth.guard");
const superAuth_guard_1 = require("../../common/auth/superAuth.guard");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prompt_service_1 = require("./prompt.service");
let PromptController = class PromptController {
    constructor(promptService) {
        this.promptService = promptService;
    }
    list(req, query) {
        return this.promptService.frontPromptList(req, query);
    }
    queryPrompt(req, query) {
        return this.promptService.promptList(req, query);
    }
    createPrompt(body) {
        return this.promptService.createPrompt(body);
    }
    updatePrompt(body) {
        return this.promptService.updatePrompt(body);
    }
    delPrompt(body) {
        return this.promptService.delPrompt(body);
    }
};
__decorate([
    (0, common_1.Get)('list'),
    (0, swagger_1.ApiOperation)({ summary: '客户端获取Prompt' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], PromptController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('queryPrompt'),
    (0, swagger_1.ApiOperation)({ summary: '获取App列表' }),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], PromptController.prototype, "queryPrompt", null);
__decorate([
    (0, common_1.Post)('createPrompt'),
    (0, swagger_1.ApiOperation)({ summary: '添加App' }),
    (0, common_1.UseGuards)(superAuth_guard_1.SuperAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PromptController.prototype, "createPrompt", null);
__decorate([
    (0, common_1.Post)('updatePrompt'),
    (0, swagger_1.ApiOperation)({ summary: '修改App' }),
    (0, common_1.UseGuards)(superAuth_guard_1.SuperAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PromptController.prototype, "updatePrompt", null);
__decorate([
    (0, common_1.Post)('delPrompt'),
    (0, swagger_1.ApiOperation)({ summary: '删除App' }),
    (0, common_1.UseGuards)(superAuth_guard_1.SuperAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PromptController.prototype, "delPrompt", null);
PromptController = __decorate([
    (0, swagger_1.ApiTags)('Prompt'),
    (0, common_1.Controller)('prompt'),
    __metadata("design:paramtypes", [prompt_service_1.PromptService])
], PromptController);
exports.PromptController = PromptController;
