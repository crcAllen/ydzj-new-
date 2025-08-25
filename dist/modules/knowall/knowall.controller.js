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
exports.KnowallController = void 0;
const adminAuth_guard_1 = require("../../common/auth/adminAuth.guard");
const jwtAuth_guard_1 = require("../../common/auth/jwtAuth.guard");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const createKnowItem_dto_1 = require("./dto/createKnowItem.dto");
const searchKnow_dto_1 = require("./dto/searchKnow.dto");
const updateKnowItem_dto_1 = require("./dto/updateKnowItem.dto");
const urlGenerate_dto_1 = require("./dto/urlGenerate.dto");
const knowall_service_1 = require("./knowall.service");
let KnowallController = class KnowallController {
    constructor(knowallService) {
        this.knowallService = knowallService;
    }
    async addKnowItem(dto, req) {
        return this.knowallService.addKnowItem(dto, req);
    }
    async urlGenerate(dto, req) {
        return this.knowallService.urlGenerate(dto, req);
    }
    async deleteKnowItem(id, req) {
        return this.knowallService.deleteKnowItem(id, req);
    }
    async searchKnow(dto, req) {
        return this.knowallService.searchKnow(dto, req);
    }
    async regenerateVectors(know_id, req) {
        return this.knowallService.regenerateKnowledgeVectors(know_id, req);
    }
    async getAllKnowledgeBases(query, req) {
        return this.knowallService.getAllKnowledgeBases(query, req);
    }
    async getUserKnowledgeBases(userId, query, req) {
        return this.knowallService.getUserKnowledgeBases(userId, query, req);
    }
    async addKnowledge(data, req) {
        return this.knowallService.addKnowledge(data, req);
    }
    async updateKnowledge(know_uid, data, req) {
        return this.knowallService.updateKnowledge(know_uid, data, req);
    }
    async setKnowledgePublic(know_uid, data, req) {
        return this.knowallService.setKnowledgePublic(know_uid, data.is_public, req);
    }
    async deleteKnowledge(know_uid, req) {
        return this.knowallService.deleteKnowledge(know_uid, req);
    }
    async getKnowledgeContents(know_id, query, req) {
        return this.knowallService.getKnowledgeContents(know_id, query, req);
    }
    async deleteKnowledgeContent(id, req) {
        return this.knowallService.deleteKnowledgeContent(id, req);
    }
    async addKnowledgeContent(dto, req) {
        return this.knowallService.addKnowItem(dto, req);
    }
    async updateKnowledgeContent(id, dto, req) {
        return this.knowallService.updateKnowledgeContent(id, dto, req);
    }
};
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '添加知识条目' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Post)('add_item'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [createKnowItem_dto_1.CreateKnowItemDto, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "addKnowItem", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '从URL导入内容' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Post)('url_generate'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [urlGenerate_dto_1.UrlGenerateDto, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "urlGenerate", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '删除知识条目' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "deleteKnowItem", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '搜索知识库' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('search_know'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [searchKnow_dto_1.SearchKnowDto, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "searchKnow", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '重新生成知识库向量' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Post)('regenerate_vectors/:know_id'),
    __param(0, (0, common_1.Param)('know_id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "regenerateVectors", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员获取所有知识库' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Get)('list'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "getAllKnowledgeBases", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员获取用户知识库' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Get)('admin/user/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "getUserKnowledgeBases", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员添加知识库' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Post)('admin/add'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "addKnowledge", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员更新知识库信息' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Put)('admin/update/:know_uid'),
    __param(0, (0, common_1.Param)('know_uid')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "updateKnowledge", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员设置知识库公开状态' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Put)('admin/set_public/:know_uid'),
    __param(0, (0, common_1.Param)('know_uid')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "setKnowledgePublic", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员删除知识库' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Delete)('admin/delete/:know_uid'),
    __param(0, (0, common_1.Param)('know_uid')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "deleteKnowledge", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员获取知识库内容' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Get)('admin/contents/:know_id'),
    __param(0, (0, common_1.Param)('know_id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "getKnowledgeContents", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员删除知识库内容' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Delete)('admin/content/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "deleteKnowledgeContent", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员添加知识库内容' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Post)('admin/content/add'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [createKnowItem_dto_1.CreateKnowItemDto, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "addKnowledgeContent", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: '管理员更新知识库内容' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(adminAuth_guard_1.AdminAuthGuard),
    (0, common_1.Put)('admin/content/update/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, updateKnowItem_dto_1.UpdateKnowItemDto, Object]),
    __metadata("design:returntype", Promise)
], KnowallController.prototype, "updateKnowledgeContent", null);
KnowallController = __decorate([
    (0, swagger_1.ApiTags)('知识库'),
    (0, common_1.Controller)('knowall'),
    __metadata("design:paramtypes", [knowall_service_1.KnowallService])
], KnowallController);
exports.KnowallController = KnowallController;
