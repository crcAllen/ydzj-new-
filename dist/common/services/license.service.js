"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LicenseService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
const crypto_1 = require("crypto");
const dotenv = require("dotenv");
const fs = require("fs");
const os = require("os");
const path = require("path");
let LicenseService = class LicenseService {
    constructor() {
        this.logger = new common_1.Logger('LicenseService');
        this.lastVerificationTime = null;
        this.isLicenseValid = false;
        this.machineCode = null;
        this.authCode = '';
    }
    async onModuleInit() {
        this.machineCode = await this.getMachineCode();
        this.authCode = process.env.LICENSE_KEY || '';
        if (!this.machineCode) {
            this.logger.error('无法获取机器标识，无法进行授权验证');
            process.exit(1);
        }
        if (!this.authCode) {
            this.logger.warn('未配置授权信息，请确保已正确设置环境变量 LICENSE_KEY');
        }
        const isValid = await this.verifyLicense();
        if (!isValid) {
            this.logger.error('初始授权验证失败，服务将停止');
            process.exit(1);
        }
        this.scheduleAuthCheck();
    }
    generateAuthCode(machineCode) {
        const salt = 'yixiaozhiai';
        const text = `${machineCode}|${salt}`;
        return (0, crypto_1.createHash)('md5').update(text).digest('hex');
    }
    async getMachineCode() {
        var _a;
        try {
            const envPath = path.resolve(process.cwd(), '.env');
            let machineCode = null;
            if (fs.existsSync(envPath)) {
                const envConfig = dotenv.parse(fs.readFileSync(envPath));
                machineCode = envConfig.MACHINE_CODE;
            }
            if (!machineCode) {
                const cpus = os.cpus();
                const networkInterfaces = os.networkInterfaces();
                const hostname = os.hostname();
                let macAddress = '';
                for (const interfaceName in networkInterfaces) {
                    const interfaces = networkInterfaces[interfaceName];
                    if (interfaces) {
                        for (const iface of interfaces) {
                            if (iface.mac && iface.mac !== '00:00:00:00:00:00') {
                                macAddress = iface.mac;
                                break;
                            }
                        }
                    }
                    if (macAddress)
                        break;
                }
                const data = JSON.stringify({
                    hostname,
                    cpuModel: ((_a = cpus[0]) === null || _a === void 0 ? void 0 : _a.model) || '',
                    cpuCount: cpus.length,
                    platform: os.platform(),
                    release: os.release(),
                    mac: macAddress
                });
                machineCode = (0, crypto_1.createHash)('md5').update(data).digest('hex');
                let envContent = '';
                if (fs.existsSync(envPath)) {
                    envContent = fs.readFileSync(envPath, 'utf8');
                }
                if (envContent.includes('MACHINE_CODE=')) {
                    envContent = envContent.replace(/MACHINE_CODE=.*(\r\n|\n|$)/g, `MACHINE_CODE=${machineCode}\n`);
                }
                else {
                    envContent += `\n# 机器唯一标识码\nMACHINE_CODE=${machineCode}\n`;
                }
                fs.writeFileSync(envPath, envContent);
                this.logger.log(`已生成机器标识`);
            }
            return machineCode;
        }
        catch (error) {
            this.logger.error(`获取机器标识时出错: ${error.message}`);
            return null;
        }
    }
    async verifyLicense() {
        var _a;
        if (!this.machineCode || !this.authCode) {
            this.logger.error('缺少授权验证所需的信息');
            return false;
        }
        try {
            const expectedAuthCode = this.generateAuthCode(this.machineCode);
            if (expectedAuthCode !== this.authCode) {
                this.logger.error('授权码验证失败');
                this.isLicenseValid = false;
                return false;
            }
            const licenseServerUrl = process.env.LICENSE_SERVER_URL || 'https://ydzj-auth.cloudbutterfly.cn/main.php';
            const ip = process.env.LOCAL_IP || '127.0.0.1';
            try {
                this.logger.log('正在进行授权验证...');
                const response = await axios_1.default.get(`${licenseServerUrl}?machine_code=${encodeURIComponent(this.machineCode)}&ip=${encodeURIComponent(ip)}&auth=${encodeURIComponent(this.authCode)}`);
                if (response.data && response.data.code === 0) {
                    this.logger.log('授权验证通过');
                    this.isLicenseValid = true;
                    this.lastVerificationTime = new Date();
                    return true;
                }
                else {
                    this.logger.error(`授权验证失败: ${((_a = response.data) === null || _a === void 0 ? void 0 : _a.message) || '未知错误'}`);
                    this.isLicenseValid = false;
                    return false;
                }
            }
            catch (error) {
                this.logger.error(`授权验证请求失败: ${error.message}`);
                this.isLicenseValid = false;
                return false;
            }
        }
        catch (error) {
            this.logger.error(`验证授权时出错: ${error.message}`);
            this.isLicenseValid = false;
            return false;
        }
    }
    scheduleAuthCheck() {
        const CHECK_INTERVAL = 24 * 60 * 60 * 1000;
        setInterval(async () => {
            this.logger.log('执行定时授权检查...');
            const isValid = await this.verifyLicense();
            if (!isValid) {
                this.logger.error('定时授权检查失败，应用将停止运行');
                process.exit(1);
            }
            else {
                this.logger.log('定时授权检查通过');
            }
        }, CHECK_INTERVAL);
    }
    checkLicenseStatus() {
        if (!this.lastVerificationTime)
            return false;
        const now = new Date();
        const hoursSinceLastCheck = (now.getTime() - this.lastVerificationTime.getTime()) / (1000 * 60 * 60);
        return this.isLicenseValid && hoursSinceLastCheck < 24;
    }
};
LicenseService = __decorate([
    (0, common_1.Injectable)()
], LicenseService);
exports.LicenseService = LicenseService;
