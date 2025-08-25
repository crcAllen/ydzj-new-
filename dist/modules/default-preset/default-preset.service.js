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
exports.DefaultPresetService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const default_preset_entity_1 = require("./default-preset.entity");
let DefaultPresetService = class DefaultPresetService {
    constructor(defaultPresetEntity) {
        this.defaultPresetEntity = defaultPresetEntity;
    }
    async getDefaultPresetList() {
        try {
            const presets = await this.defaultPresetEntity.find({
                where: {
                    isEnabled: 1,
                },
                order: {
                    order: 'DESC',
                },
            });
            return presets;
        }
        catch (error) {
            common_1.Logger.error('获取默认提示词列表失败', error);
            throw new common_1.HttpException('获取提示词列表失败', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async adminGetDefaultPresetList(query) {
        const { page = 1, size = 10 } = query;
        try {
            const [rows, count] = await this.defaultPresetEntity.findAndCount({
                order: { order: 'DESC' },
                skip: (page - 1) * size,
                take: size,
            });
            return { rows, count };
        }
        catch (error) {
            common_1.Logger.error('管理端获取默认提示词列表失败', error);
            throw new common_1.HttpException('获取提示词列表失败', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async createDefaultPreset(body) {
        try {
            return await this.defaultPresetEntity.save(body);
        }
        catch (error) {
            common_1.Logger.error('创建默认提示词失败', error);
            throw new common_1.HttpException('创建提示词失败', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async updateDefaultPreset(body) {
        const { id } = body;
        if (!id) {
            throw new common_1.HttpException('ID不能为空', common_1.HttpStatus.BAD_REQUEST);
        }
        try {
            const preset = await this.defaultPresetEntity.findOne({ where: { id } });
            if (!preset) {
                throw new common_1.HttpException('提示词不存在', common_1.HttpStatus.BAD_REQUEST);
            }
            await this.defaultPresetEntity.update(id, body);
            return '更新提示词成功';
        }
        catch (error) {
            common_1.Logger.error('更新默认提示词失败', error);
            throw new common_1.HttpException(error.message || '更新提示词失败', error.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async deleteDefaultPreset(body) {
        const { id } = body;
        if (!id) {
            throw new common_1.HttpException('ID不能为空', common_1.HttpStatus.BAD_REQUEST);
        }
        try {
            const preset = await this.defaultPresetEntity.findOne({ where: { id } });
            if (!preset) {
                throw new common_1.HttpException('提示词不存在', common_1.HttpStatus.BAD_REQUEST);
            }
            await this.defaultPresetEntity.delete(id);
            return '删除提示词成功';
        }
        catch (error) {
            common_1.Logger.error('删除默认提示词失败', error);
            throw new common_1.HttpException(error.message || '删除提示词失败', error.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
DefaultPresetService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(default_preset_entity_1.DefaultPresetEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], DefaultPresetService);
exports.DefaultPresetService = DefaultPresetService;
