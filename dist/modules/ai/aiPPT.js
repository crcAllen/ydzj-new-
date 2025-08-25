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
var AiPptService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiPptService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
const chatLog_service_1 = require("../chatLog/chatLog.service");
const globalConfig_service_1 = require("../globalConfig/globalConfig.service");
const models_service_1 = require("../models/models.service");
const upload_service_1 = require("../upload/upload.service");
const openaiChat_service_1 = require("./openaiChat.service");
let AiPptService = AiPptService_1 = class AiPptService {
    constructor(uploadService, globalConfigService, chatLogService, openAIChatService, modelsService) {
        this.uploadService = uploadService;
        this.globalConfigService = globalConfigService;
        this.chatLogService = chatLogService;
        this.openAIChatService = openAIChatService;
        this.modelsService = modelsService;
        this.logger = new common_1.Logger(AiPptService_1.name);
    }
    async aiPPT(inputs) {
        var _a;
        const { id, apiKey, proxyUrl, action, drawId, prompt, usePrompt, customId, timeout, assistantLogId, extraParam, fileInfo, } = inputs;
        let result = {
            text: '',
            fileInfo: '',
            drawId: '',
            customId: '',
            status: 2,
        };
        const [AccessSecret, AccessToken] = apiKey.split('|');
        let response;
        const { complex = '', cover_id = '', } = extraParam || {};
        let url = '';
        let payloadJson = {};
        try {
            const headers = {
                AccessToken: AccessToken,
                AccessSecret: AccessSecret,
            };
            if (fileInfo) {
                url = `${proxyUrl}/apps/ppt-create-file`;
                payloadJson = {
                    file_url: fileInfo,
                };
                common_1.Logger.debug(`请求参数: ${JSON.stringify(payloadJson)}`);
                response = await axios_1.default.post(url, payloadJson, { headers });
                common_1.Logger.debug(`任务提交结果，状态码: ${response.status}, 状态消息: ${JSON.stringify(response.data)}, 数据: ${JSON.stringify(response.data.data.id)}`);
                this.pollPPTResult({
                    proxyUrl,
                    apiKey,
                    drawId: response.data.data.id,
                    timeout,
                    onSuccess: async (data) => {
                        await this.chatLogService.updateChatLog(assistantLogId, {
                            fileInfo: data === null || data === void 0 ? void 0 : data.fileInfo,
                            answer: (data === null || data === void 0 ? void 0 : data.answer) || prompt,
                            progress: '100%',
                            status: 3,
                            customId: data === null || data === void 0 ? void 0 : data.customId,
                        });
                        common_1.Logger.log('绘图成功！');
                    },
                    onDrawing: async (data) => {
                        await this.chatLogService.updateChatLog(assistantLogId, {
                            answer: (data === null || data === void 0 ? void 0 : data.answer) || '生成中...',
                            progress: data === null || data === void 0 ? void 0 : data.progress,
                            status: 2,
                        });
                        common_1.Logger.log(`生成进度${data === null || data === void 0 ? void 0 : data.progress}`);
                    },
                    onFailure: async (data) => {
                        await this.chatLogService.updateChatLog(assistantLogId, {
                            answer: '绘图失败',
                            status: data.status,
                        });
                        common_1.Logger.log('绘图失败');
                    },
                }).catch((error) => {
                    common_1.Logger.error('查询结果时发生错误:', error, 'AiPptService');
                });
            }
            else if (action === 'PPTCREATE') {
                url = `${proxyUrl}/apps/ppt-create`;
                payloadJson = {
                    custom_data: customId,
                    complex: complex || 1,
                    cover_id: cover_id,
                };
                common_1.Logger.debug(`请求参数: ${JSON.stringify(payloadJson)}`);
                response = await axios_1.default.post(url, payloadJson, { headers });
                common_1.Logger.debug(`任务提交结果，状态码: ${response.status}, 状态消息: ${JSON.stringify(response.data)}, 数据: ${JSON.stringify(response.data.data.id)}`);
                this.pollPPTResult({
                    proxyUrl,
                    apiKey,
                    drawId: response.data.data.id,
                    timeout,
                    onSuccess: async (data) => {
                        await this.chatLogService.updateChatLog(assistantLogId, {
                            fileInfo: data === null || data === void 0 ? void 0 : data.fileInfo,
                            answer: (data === null || data === void 0 ? void 0 : data.answer) || prompt,
                            progress: '100%',
                            status: 3,
                            customId: data === null || data === void 0 ? void 0 : data.customId,
                        });
                        common_1.Logger.log('绘图成功！');
                    },
                    onDrawing: async (data) => {
                        await this.chatLogService.updateChatLog(assistantLogId, {
                            answer: (data === null || data === void 0 ? void 0 : data.answer) || '生成中...',
                            progress: data === null || data === void 0 ? void 0 : data.progress,
                            status: 2,
                        });
                        common_1.Logger.log(`生成进度${data === null || data === void 0 ? void 0 : data.progress}`);
                    },
                    onFailure: async (data) => {
                        await this.chatLogService.updateChatLog(assistantLogId, {
                            answer: '绘图失败',
                            status: data.status,
                        });
                        common_1.Logger.log('绘图失败');
                    },
                }).catch((error) => {
                    common_1.Logger.error('查询结果时发生错误:', error, 'AiPptService');
                });
            }
            else {
                url = `${proxyUrl}/apps/ppt-structure`;
                payloadJson = { text: prompt };
                common_1.Logger.debug(`请求参数: ${JSON.stringify(payloadJson)}`);
                response = await axios_1.default.post(url, payloadJson, { headers });
                common_1.Logger.debug(`任务提交结果，状态码: ${response.status}, 状态消息: ${response.data}, 数据: ${JSON.stringify(response.data)}`);
                if ((_a = response === null || response === void 0 ? void 0 : response.data) === null || _a === void 0 ? void 0 : _a.data) {
                    result.customId = JSON.stringify(response.data.data);
                    common_1.Logger.debug(`任务提交成功，customId: ${result.customId}`);
                    result.text = await this.formatDataToMarkdown(response.data.data);
                    common_1.Logger.debug(`任务提交成功，text: ${result.text}`);
                    await this.chatLogService.updateChatLog(assistantLogId, {
                        answer: result.text,
                        progress: '100%',
                        status: 3,
                        customId: result.customId,
                    });
                    return result;
                }
            }
        }
        catch (error) {
            common_1.Logger.error('服务器错误，请求失败：', error);
        }
        return result;
    }
    async pollPPTResult(inputs) {
        const { proxyUrl, apiKey, drawId, timeout, onSuccess, prompt, onFailure, onDrawing, } = inputs;
        let response;
        let result = {
            fileInfo: '',
            drawId: '',
            customId: '',
            status: 2,
            progress: 0,
            answer: '',
        };
        const startTime = Date.now();
        const POLL_INTERVAL = 5000;
        let retryCount = 0;
        let pollingCount = 0;
        const [AccessSecret, AccessToken] = apiKey.split('|');
        try {
            while (Date.now() - startTime < timeout) {
                await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL));
                try {
                    const headers = {
                        AccessToken: AccessToken,
                        AccessSecret: AccessSecret,
                    };
                    const url = `${proxyUrl}/apps/ppt-download?id=${drawId}`;
                    const res = await axios_1.default.get(url, { headers });
                    const responses = res.data;
                    common_1.Logger.debug(`第 ${pollingCount + 1} 次查询结果: ${JSON.stringify(responses)}`, 'AiPptService');
                    if (responses.msg === 'success') {
                        common_1.Logger.log(`生成成功, 获取到的URL: ${responses.data.download_url}`, 'AiPptService');
                        result.fileInfo = responses.data.download_url;
                        result.answer = 'PPT生成成功';
                        onSuccess(result);
                        return;
                    }
                    result.progress = responses === null || responses === void 0 ? void 0 : responses.data.progress;
                    result.answer = `${responses === null || responses === void 0 ? void 0 : responses.msg}`;
                    if (result.answer) {
                        onDrawing(result);
                    }
                }
                catch (error) {
                    retryCount++;
                    common_1.Logger.error(`轮询过程中发生错误: ${error}`, 'AiPptService');
                }
            }
            common_1.Logger.error(`超过 ${startTime / 1000} s 未完成绘画, 请稍后再试! AiPptService`);
            result.status = 4;
            onFailure(result);
            throw new common_1.HttpException('绘画超时，请稍后再试！', common_1.HttpStatus.BAD_REQUEST);
        }
        catch (error) {
            common_1.Logger.error(`绘画失败: ${error} AiPptService`);
            result.status = 5;
            onFailure(result);
        }
    }
    async formatDataToMarkdown(data) {
        let markdown = `**标题： ${data.title}**\n\n`;
        data.catalogs.forEach((catalog) => {
            markdown += `**章节 ${catalog.catalog}**\n`;
            catalog.sub_catalog.forEach((subCatalog) => {
                markdown += `- ${subCatalog}\n`;
            });
            markdown += '\n';
        });
        return markdown;
    }
    async pptCover(inputs) {
        const { color, style, title } = inputs;
        const { key, proxyUrl } = await this.modelsService.getCurrentModelKeyInfo('ai-ppt');
        const url = `${proxyUrl}/apps/ppt-cover`;
        const [AccessSecret, AccessToken] = key.split('|');
        const headers = {
            AccessToken: AccessToken,
            AccessSecret: AccessSecret,
        };
        const payloadJson = {
            title: title,
            count: 6,
            color: color || '',
            style: style || '',
        };
        const response = await axios_1.default.post(url, payloadJson, { headers });
        const data = response.data.data;
        const result = data.map((item) => ({
            cover_image: item.cover_image,
            cover_id: item.cover_id,
        }));
        common_1.Logger.debug(`封面数据: ${JSON.stringify(result)}`);
        return result;
    }
};
AiPptService = AiPptService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [upload_service_1.UploadService,
        globalConfig_service_1.GlobalConfigService,
        chatLog_service_1.ChatLogService,
        openaiChat_service_1.OpenAIChatService,
        models_service_1.ModelsService])
], AiPptService);
exports.AiPptService = AiPptService;
