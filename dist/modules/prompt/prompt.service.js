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
exports.PromptService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const prompt_entity_1 = require("./prompt.entity");
let PromptService = class PromptService {
    constructor(promptEntity) {
        this.promptEntity = promptEntity;
    }
    async frontPromptList(req, query, orderKey = 'id') {
        var _a;
        const { page = 1, size = 1000 } = query;
        const where = {
            isEnabled: 1,
        };
        const [rows, count] = await this.promptEntity.findAndCount({
            where,
            order: { [orderKey]: 'DESC' },
            skip: (page - 1) * size,
            take: size,
        });
        if (((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'super') {
            rows.forEach((item) => {
                delete item.presetContent;
            });
        }
        return { rows, count };
    }
    async promptList(req, query, orderKey = 'id') {
        var _a;
        const { page = 1, size = 1000 } = query;
        const [rows, count] = await this.promptEntity.findAndCount({
            order: { [orderKey]: 'DESC' },
            skip: (page - 1) * size,
            take: size,
        });
        if (((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'super') {
            rows.forEach((item) => {
                delete item.presetContent;
            });
        }
        return { rows, count };
    }
    async createPrompt(body) {
        common_1.Logger.log('createPrompt', body);
        const { name } = body;
        const a = await this.promptEntity.findOne({ where: { name } });
        if (a) {
            throw new common_1.HttpException('该提示词名称已存在！', common_1.HttpStatus.BAD_REQUEST);
        }
        return await this.promptEntity.save(body);
    }
    async updatePrompt(body) {
        common_1.Logger.log('updatePrompt', body);
        const { id, name, status } = body;
        const existingPrompt = await this.promptEntity.findOne({
            where: { name, id: (0, typeorm_2.Not)(id) },
        });
        if (existingPrompt) {
            throw new common_1.HttpException('该提示词名称已存在！', common_1.HttpStatus.BAD_REQUEST);
        }
        const currentPrompt = await this.promptEntity.findOne({ where: { id } });
        if (!currentPrompt) {
            throw new common_1.HttpException('提示词不存在！', common_1.HttpStatus.NOT_FOUND);
        }
        const result = await this.promptEntity.update({ id }, body);
        if (result.affected > 0)
            return '修改提示词信息成功';
        throw new common_1.HttpException('修改提示词信息失败！', common_1.HttpStatus.BAD_REQUEST);
    }
    async delPrompt(body) {
        const { id } = body;
        const prompt = await this.promptEntity.findOne({ where: { id } });
        if (!prompt) {
            throw new common_1.HttpException('该提示词不存在！', common_1.HttpStatus.BAD_REQUEST);
        }
        const result = await this.promptEntity.delete(id);
        if (result.affected > 0)
            return '删除提示词成功';
        throw new common_1.HttpException('删除提示词失败！', common_1.HttpStatus.BAD_REQUEST);
    }
};
PromptService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(prompt_entity_1.PromptEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PromptService);
exports.PromptService = PromptService;
