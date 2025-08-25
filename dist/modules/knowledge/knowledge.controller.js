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
exports.KnowledgeController = void 0;
const jwtAuth_guard_1 = require("../../common/auth/jwtAuth.guard");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const createKnowledge_dto_1 = require("./dto/createKnowledge.dto");
const publicKnowledge_dto_1 = require("./dto/publicKnowledge.dto");
const queryKnowledge_dto_1 = require("./dto/queryKnowledge.dto");
const updateKnowledge_dto_1 = require("./dto/updateKnowledge.dto");
const knowledge_service_1 = require("./knowledge.service");
let KnowledgeController = class KnowledgeController {
    constructor(knowledgeService) {
        this.knowledgeService = knowledgeService;
    }
    async createKnowledge(dto, req) {
        return await this.knowledgeService.createKnowledge(dto, req);
    }
    async getAllKnowledge(req, query) {
        return await this.knowledgeService.getAllKnowledge(req, query);
    }
    async getPublicKnowledge(query) {
        return await this.knowledgeService.getPublicKnowledge(query);
    }
    async getKnowledge(know_uid, req) {
        return await this.knowledgeService.getKnowledge(know_uid, req);
    }
    async updateKnowledge(dto, req) {
        return await this.knowledgeService.updateKnowledge(dto, req);
    }
    async deleteKnowledge(know_uid, req) {
        return await this.knowledgeService.deleteKnowledge(know_uid, req);
    }
    async setPublicStatus(dto, req) {
        return await this.knowledgeService.setPublicStatus(dto, req);
    }
    async createPublicKnowledge(dto, req) {
        return await this.knowledgeService.createPublicKnowledge(dto, req);
    }
};
__decorate([
    (0, common_1.Post)('create_know'),
    (0, swagger_1.ApiOperation)({ summary: '创建知识库' }),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [createKnowledge_dto_1.CreateKnowledgeDto, Object]),
    __metadata("design:returntype", Promise)
], KnowledgeController.prototype, "createKnowledge", null);
__decorate([
    (0, common_1.Get)('get_all_knowledge'),
    (0, swagger_1.ApiOperation)({ summary: '获取知识库列表' }),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, queryKnowledge_dto_1.QueryKnowledgeDto]),
    __metadata("design:returntype", Promise)
], KnowledgeController.prototype, "getAllKnowledge", null);
__decorate([
    (0, common_1.Get)('get_public_knowledge'),
    (0, swagger_1.ApiOperation)({ summary: '获取公开知识库列表' }),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [queryKnowledge_dto_1.QueryKnowledgeDto]),
    __metadata("design:returntype", Promise)
], KnowledgeController.prototype, "getPublicKnowledge", null);
__decorate([
    (0, common_1.Get)('know_get'),
    (0, swagger_1.ApiOperation)({ summary: '获取知识库详情' }),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Query)('know_uid')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], KnowledgeController.prototype, "getKnowledge", null);
__decorate([
    (0, common_1.Post)('change_know'),
    (0, swagger_1.ApiOperation)({ summary: '更新知识库信息' }),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [updateKnowledge_dto_1.UpdateKnowledgeDto, Object]),
    __metadata("design:returntype", Promise)
], KnowledgeController.prototype, "updateKnowledge", null);
__decorate([
    (0, common_1.Delete)('delete_knowledge'),
    (0, swagger_1.ApiOperation)({ summary: '删除知识库' }),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Query)('know_uid')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], KnowledgeController.prototype, "deleteKnowledge", null);
__decorate([
    (0, common_1.Post)('public_knowledge'),
    (0, swagger_1.ApiOperation)({ summary: '设置知识库公开状态' }),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [publicKnowledge_dto_1.PublicKnowledgeDto, Object]),
    __metadata("design:returntype", Promise)
], KnowledgeController.prototype, "setPublicStatus", null);
__decorate([
    (0, common_1.Post)('create_public_knowledge'),
    (0, swagger_1.ApiOperation)({ summary: '管理员创建公开知识库' }),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [createKnowledge_dto_1.CreateKnowledgeDto, Object]),
    __metadata("design:returntype", Promise)
], KnowledgeController.prototype, "createPublicKnowledge", null);
KnowledgeController = __decorate([
    (0, common_1.Controller)('knowledge'),
    (0, swagger_1.ApiTags)('knowledge'),
    __metadata("design:paramtypes", [knowledge_service_1.KnowledgeService])
], KnowledgeController);
exports.KnowledgeController = KnowledgeController;
