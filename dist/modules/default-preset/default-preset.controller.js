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
exports.DefaultPresetController = void 0;
const adminAuth_guard_1 = require("../../common/auth/adminAuth.guard");
const superAuth_guard_1 = require("../../common/auth/superAuth.guard");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const default_preset_service_1 = require("./default-preset.service");
let DefaultPresetController = class DefaultPresetController {
    constructor(defaultPresetService) {
        this.defaultPresetService = defaultPresetService;
    }
    async getDefaultPresetList() {
        return this.defaultPresetService.getDefaultPresetList();
    }
    async adminGetDefaultPresetList(query) {
        return this.defaultPresetService.adminGetDefaultPresetList(query);
    }
    async createDefaultPreset(body) {
        return this.defaultPresetService.createDefaultPreset(body);
    }
    async updateDefaultPreset(body) {
        return this.defaultPresetService.updateDefaultPreset(body);
    }
    async deleteDefaultPreset(body) {
        return this.defaultPresetService.deleteDefaultPreset(body);
    }
};
__decorate([
    (0, common_1.Get)('list'),
    (0, swagger_1.ApiOperation)({ summary: '获取默认提示词列表' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DefaultPresetController.prototype, "getDefaultPresetList", null);
__decorate([
    (0, common_1.Get)('admin/list'),
    (0, swagger_1.ApiOperation)({ summary: '管理端获取默认提示词列表' }),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DefaultPresetController.prototype, "adminGetDefaultPresetList", null);
__decorate([
    (0, common_1.Post)('create'),
    (0, swagger_1.ApiOperation)({ summary: '创建默认提示词' }),
    (0, common_1.UseGuards)(superAuth_guard_1.SuperAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DefaultPresetController.prototype, "createDefaultPreset", null);
__decorate([
    (0, common_1.Post)('update'),
    (0, swagger_1.ApiOperation)({ summary: '更新默认提示词' }),
    (0, common_1.UseGuards)(superAuth_guard_1.SuperAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DefaultPresetController.prototype, "updateDefaultPreset", null);
__decorate([
    (0, common_1.Post)('delete'),
    (0, swagger_1.ApiOperation)({ summary: '删除默认提示词' }),
    (0, common_1.UseGuards)(superAuth_guard_1.SuperAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DefaultPresetController.prototype, "deleteDefaultPreset", null);
DefaultPresetController = __decorate([
    (0, swagger_1.ApiTags)('DefaultPreset'),
    (0, common_1.Controller)('default-preset'),
    __metadata("design:paramtypes", [default_preset_service_1.DefaultPresetService])
], DefaultPresetController);
exports.DefaultPresetController = DefaultPresetController;
