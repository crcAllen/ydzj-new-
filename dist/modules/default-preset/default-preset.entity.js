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
exports.DefaultPresetEntity = void 0;
const baseEntity_1 = require("../../common/entity/baseEntity");
const typeorm_1 = require("typeorm");
let DefaultPresetEntity = class DefaultPresetEntity extends baseEntity_1.BaseEntity {
};
__decorate([
    (0, typeorm_1.Column)({ comment: '提示词标题' }),
    __metadata("design:type", String)
], DefaultPresetEntity.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '提示词内容', type: 'text' }),
    __metadata("design:type", String)
], DefaultPresetEntity.prototype, "prompt", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '图标名称' }),
    __metadata("design:type", String)
], DefaultPresetEntity.prototype, "icon", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '排序顺序', default: 0 }),
    __metadata("design:type", Number)
], DefaultPresetEntity.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: '是否启用 0：禁用 1：启用', default: 1 }),
    __metadata("design:type", Number)
], DefaultPresetEntity.prototype, "isEnabled", void 0);
DefaultPresetEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'default_preset' })
], DefaultPresetEntity);
exports.DefaultPresetEntity = DefaultPresetEntity;
