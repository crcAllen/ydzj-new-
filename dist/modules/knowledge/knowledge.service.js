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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KnowledgeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const knowall_entity_1 = require("../knowall/knowall.entity");
const knowledge_entity_1 = require("./knowledge.entity");
let KnowledgeService = class KnowledgeService {
    constructor(knowledgeRepository, knowallRepository) {
        this.knowledgeRepository = knowledgeRepository;
        this.knowallRepository = knowallRepository;
    }
    async createKnowledge(dto, req) {
        const user_id = req.user.id;
        const knowledge = await this.knowledgeRepository.save(Object.assign(Object.assign({}, dto), { user_id }));
        return knowledge;
    }
    async getAllKnowledge(req, query) {
        const user_id = req.user.id;
        const { keyword } = query;
        const where = { user_id };
        if (keyword) {
            where.title = (0, typeorm_2.Like)(`%${keyword}%`);
        }
        const knowledgeList = await this.knowledgeRepository.find({
            where,
            order: { created_at: 'DESC' },
        });
        return knowledgeList;
    }
    async getPublicKnowledge(query) {
        const { keyword } = query;
        const where = { is_public: true };
        if (keyword) {
            where.title = (0, typeorm_2.Like)(`%${keyword}%`);
        }
        const knowledgeList = await this.knowledgeRepository.find({
            where,
            order: { created_at: 'DESC' },
        });
        return knowledgeList;
    }
    async getKnowledge(know_uid, req) {
        const user_id = req.user.id;
        const knowledge = await this.knowledgeRepository.findOne({
            where: { know_uid },
        });
        if (!knowledge) {
            throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.BAD_REQUEST);
        }
        if (knowledge.user_id !== user_id && !knowledge.is_public) {
            throw new common_1.HttpException('无权访问该知识库', common_1.HttpStatus.FORBIDDEN);
        }
        return knowledge;
    }
    async updateKnowledge(dto, req) {
        const user_id = req.user.id;
        const { know_uid } = dto, updateData = __rest(dto, ["know_uid"]);
        const knowledge = await this.knowledgeRepository.findOne({
            where: { know_uid },
        });
        if (!knowledge) {
            throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.BAD_REQUEST);
        }
        if (knowledge.user_id !== user_id) {
            throw new common_1.HttpException('无权更新该知识库', common_1.HttpStatus.FORBIDDEN);
        }
        await this.knowledgeRepository.update({ know_uid }, updateData);
        return await this.knowledgeRepository.findOne({
            where: { know_uid },
        });
    }
    async deleteKnowledge(know_uid, req) {
        const user_id = req.user.id;
        const knowledge = await this.knowledgeRepository.findOne({
            where: { know_uid },
        });
        if (!knowledge) {
            throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.BAD_REQUEST);
        }
        if (knowledge.user_id !== user_id) {
            throw new common_1.HttpException('无权删除该知识库', common_1.HttpStatus.FORBIDDEN);
        }
        await this.knowallRepository.delete({ know_id: know_uid });
        await this.knowledgeRepository.delete({ know_uid });
        return { success: true };
    }
    async setPublicStatus(dto, req) {
        const user_id = req.user.id;
        const { know_uid, is_public } = dto;
        const user = req.user;
        const isAdmin = user.role === 'admin' || user.is_admin === 1;
        if (!isAdmin) {
            throw new common_1.HttpException('只有管理员可以设置知识库公开状态', common_1.HttpStatus.FORBIDDEN);
        }
        const knowledge = await this.knowledgeRepository.findOne({
            where: { know_uid },
        });
        if (!knowledge) {
            throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.BAD_REQUEST);
        }
        await this.knowledgeRepository.update({ know_uid }, { is_public });
        return await this.knowledgeRepository.findOne({
            where: { know_uid },
        });
    }
    async createPublicKnowledge(dto, req) {
        const user_id = req.user.id;
        const user = req.user;
        const isAdmin = user.role === 'admin' || user.is_admin === 1;
        if (!isAdmin) {
            throw new common_1.HttpException('只有管理员可以创建公开知识库', common_1.HttpStatus.FORBIDDEN);
        }
        const knowledge = await this.knowledgeRepository.save(Object.assign(Object.assign({}, dto), { user_id, is_public: true }));
        return knowledge;
    }
};
KnowledgeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(knowledge_entity_1.KnowledgeEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(knowall_entity_1.KnowallEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], KnowledgeService);
exports.KnowledgeService = KnowledgeService;
