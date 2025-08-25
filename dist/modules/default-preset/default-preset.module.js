"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DefaultPresetModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const default_preset_controller_1 = require("./default-preset.controller");
const default_preset_entity_1 = require("./default-preset.entity");
const default_preset_service_1 = require("./default-preset.service");
let DefaultPresetModule = class DefaultPresetModule {
};
DefaultPresetModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([default_preset_entity_1.DefaultPresetEntity])],
        controllers: [default_preset_controller_1.DefaultPresetController],
        providers: [default_preset_service_1.DefaultPresetService],
        exports: [default_preset_service_1.DefaultPresetService],
    })
], DefaultPresetModule);
exports.DefaultPresetModule = DefaultPresetModule;
