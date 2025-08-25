"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const allExceptions_filter_1 = require("./common/filters/allExceptions.filter");
const typeOrmQueryFailed_filter_1 = require("./common/filters/typeOrmQueryFailed.filter");
const transform_interceptor_1 = require("./common/interceptors/transform.interceptor");
const custom_logger_service_1 = require("./common/logger/custom-logger.service");
const initDatabase_1 = require("./modules/database/initDatabase");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const compression = require("compression");
const crypto_1 = require("crypto");
const Dotenv = require("dotenv");
const axios_1 = require("axios");
const xmlBodyParser = require("express-xml-bodyparser");
const ioredis_1 = require("ioredis");
const dotenv = require("dotenv");
const fs = require("fs");
const os = require("os");
const path = require("path");
const app_module_1 = require("./app.module");
Dotenv.config({ path: '.env' });
function generateAuthCode(machineCode) {
    const salt = 'yixiaozhiai';
    const text = `${machineCode}|${salt}`;
    return (0, crypto_1.createHash)('md5').update(text).digest('hex');
}
async function getMachineCode() {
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
            common_1.Logger.log(`已生成并保存机器码: ${machineCode}`, 'License');
        }
        return machineCode;
    }
    catch (error) {
        common_1.Logger.error(`获取机器码时出错: ${error.message}`, 'License');
        return null;
    }
}
async function verifyLicense(machineCode, authCode) {
    var _a;
    try {
        const expectedAuthCode = generateAuthCode(machineCode);
        if (expectedAuthCode !== authCode) {
            common_1.Logger.error('授权码验证失败', 'License');
            return false;
        }
        const licenseServerUrl = process.env.LICENSE_SERVER_URL || 'https://ydzj-auth.cloudbutterfly.cn/main.php';
        const ip = process.env.LOCAL_IP || '127.0.0.1';
        common_1.Logger.log(`授权验证中...`, 'License');
        try {
            const response = await axios_1.default.get(`${licenseServerUrl}?machine_code=${encodeURIComponent(machineCode)}&ip=${encodeURIComponent(ip)}&auth=${encodeURIComponent(authCode)}`);
            if (response.data && response.data.code === 0) {
                common_1.Logger.log('授权验证通过', 'License');
                return true;
            }
            else {
                common_1.Logger.error(`授权验证失败: ${((_a = response.data) === null || _a === void 0 ? void 0 : _a.message) || '未知错误'}`, 'License');
                return false;
            }
        }
        catch (error) {
            common_1.Logger.error(`授权验证请求失败: ${error.message}`, 'License');
            return false;
        }
    }
    catch (error) {
        common_1.Logger.error(`验证授权时出错: ${error.message}`, 'License');
        return false;
    }
}
function scheduleAuthCheck(machineCode, authCode) {
    const CHECK_INTERVAL = 24 * 60 * 60 * 1000;
    setInterval(async () => {
        common_1.Logger.log('执行定时授权检查...', 'License');
        const isValid = await verifyLicense(machineCode, authCode);
        if (!isValid) {
            common_1.Logger.error('定时授权检查失败，应用将停止运行', 'License');
            process.exit(1);
        }
        else {
            common_1.Logger.log('定时授权检查通过', 'License');
        }
    }, CHECK_INTERVAL);
}
async function bootstrap() {
    const machineCode = await getMachineCode();
    if (!machineCode) {
        common_1.Logger.error('无法获取机器码，服务将不会启动', 'License');
        process.exit(1);
    }
    const authCode = process.env.LICENSE_KEY || '';
    if (!authCode) {
        common_1.Logger.warn('未配置授权信息，请确保已正确设置环境变量 LICENSE_KEY', 'License');
    }
    const isValid = await verifyLicense(machineCode, authCode);
    if (!isValid) {
        common_1.Logger.error('授权验证失败，服务将不会启动', 'License');
        process.exit(1);
    }
    scheduleAuthCheck(machineCode, authCode);
    common_1.Logger.log('授权验证通过，服务开始启动', 'License');
    const redis = new ioredis_1.default({
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT),
        password: process.env.REDIS_PASSWORD,
        db: Number(process.env.REDIS_DB || 0),
    });
    const existingSecret = await redis.get('JWT_SECRET');
    if (!existingSecret) {
        const jwtSecret = (0, crypto_1.randomBytes)(256).toString('base64');
        common_1.Logger.log('Generating and setting new JWT_SECRET');
        await redis.set('JWT_SECRET', jwtSecret);
    }
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    await (0, initDatabase_1.initDatabase)();
    app.useLogger(app.get(custom_logger_service_1.CustomLoggerService));
    app.use(compression());
    app.use(xmlBodyParser());
    app.enableCors({
        origin: '*',
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        preflightContinue: false,
        optionsSuccessStatus: 204,
    });
    app.setGlobalPrefix('/api');
    app.useGlobalInterceptors(new transform_interceptor_1.TransformInterceptor());
    app.useGlobalFilters(new typeOrmQueryFailed_filter_1.TypeOrmQueryFailedFilter());
    app.useGlobalFilters(new allExceptions_filter_1.AllExceptionsFilter());
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        transformOptions: { enableImplicitConversion: true }
    }));
    app.getHttpAdapter().getInstance().set('views', 'templates/pages');
    app.getHttpAdapter().getInstance().set('view engine', 'hbs');
    const PORT = process.env.PORT || 3000;
    const server = await app.listen(PORT, () => {
        common_1.Logger.log(`服务启动成功: http://localhost:${PORT}`, 'Main');
    });
    server.timeout = 5 * 60 * 1000;
}
bootstrap();
