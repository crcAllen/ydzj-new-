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
exports.LicenseMiddleware = void 0;
const license_service_1 = require("../services/license.service");
const common_1 = require("@nestjs/common");
let LicenseMiddleware = class LicenseMiddleware {
    constructor(licenseService) {
        this.licenseService = licenseService;
        this.logger = new common_1.Logger('LicenseMiddleware');
    }
    async use(req, res, next) {
        try {
            if (this.licenseService.checkLicenseStatus()) {
                return next();
            }
            const isValid = await this.licenseService.verifyLicense();
            if (!isValid) {
                this.logger.error('授权验证失败，拒绝访问');
                return res.status(403).json({
                    code: 403,
                    message: '未授权的访问',
                });
            }
            next();
        }
        catch (error) {
            this.logger.error(`授权中间件异常: ${error.message}`);
            return res.status(500).json({
                code: 500,
                message: '服务器内部错误',
            });
        }
    }
};
LicenseMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [license_service_1.LicenseService])
], LicenseMiddleware);
exports.LicenseMiddleware = LicenseMiddleware;
