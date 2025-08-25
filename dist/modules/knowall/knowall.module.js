"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KnowallModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const knowledge_entity_1 = require("../knowledge/knowledge.entity");
const knowall_controller_1 = require("./knowall.controller");
const knowall_entity_1 = require("./knowall.entity");
const knowall_service_1 = require("./knowall.service");
let KnowallModule = class KnowallModule {
};
KnowallModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([knowall_entity_1.KnowallEntity, knowledge_entity_1.KnowledgeEntity])],
        controllers: [knowall_controller_1.KnowallController],
        providers: [knowall_service_1.KnowallService],
        exports: [knowall_service_1.KnowallService],
    })
], KnowallModule);
exports.KnowallModule = KnowallModule;
