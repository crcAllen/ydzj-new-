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
exports.KnowallService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const axios_1 = require("axios");
const typeorm_2 = require("typeorm");
const uuid_1 = require("uuid");
const knowledge_entity_1 = require("../knowledge/knowledge.entity");
const knowall_entity_1 = require("./knowall.entity");
let KnowallService = class KnowallService {
    constructor(knowallRepository, knowledgeRepository) {
        this.knowallRepository = knowallRepository;
        this.knowledgeRepository = knowledgeRepository;
    }
    async addKnowItem(dto, req) {
        console.log('开始添加知识条目:', dto);
        try {
            const user_id = req.user.id;
            const { know_id, text, page_number } = dto;
            console.log(`查询知识库: ${know_id}`);
            const knowledge = await this.knowledgeRepository.findOne({
                where: { know_uid: know_id },
            });
            if (!knowledge) {
                console.error(`知识库不存在: ${know_id}`);
                throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.BAD_REQUEST);
            }
            if (knowledge.user_id !== user_id) {
                console.error(`用户无权访问知识库: 用户ID=${user_id}, 知识库所有者ID=${knowledge.user_id}`);
                throw new common_1.HttpException('无权添加内容到该知识库', common_1.HttpStatus.FORBIDDEN);
            }
            console.log(`开始生成向量, 文本长度: ${text.length}`);
            const vector = await this.generateVector(text);
            console.log('向量生成成功');
            console.log('开始保存知识条目到数据库');
            const knowItem = await this.knowallRepository.save({
                know_id,
                user_id,
                text,
                vector,
                page_number: page_number || 0,
            });
            console.log(`知识条目保存成功, ID: ${knowItem.id}`);
            return knowItem;
        }
        catch (error) {
            console.error('添加知识条目失败:', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('添加知识条目失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async urlGenerate(dto, req) {
        const user_id = req.user.id;
        const { know_id, url } = dto;
        const knowledge = await this.knowledgeRepository.findOne({
            where: { know_uid: know_id },
        });
        if (!knowledge) {
            throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.BAD_REQUEST);
        }
        if (knowledge.user_id !== user_id) {
            throw new common_1.HttpException('无权添加内容到该知识库', common_1.HttpStatus.FORBIDDEN);
        }
        try {
            const response = await axios_1.default.get(url);
            const htmlContent = response.data;
            const text = this.extractTextFromHtml(htmlContent);
            const chunks = this.splitTextIntoChunks(text);
            const results = [];
            for (let i = 0; i < chunks.length; i++) {
                const chunk = chunks[i];
                if (chunk.trim().length > 0) {
                    const vector = await this.generateVector(chunk);
                    const knowItem = await this.knowallRepository.save({
                        know_id,
                        user_id,
                        text: chunk,
                        vector,
                        page_number: i + 1,
                    });
                    results.push(knowItem);
                }
            }
            return {
                success: true,
                count: results.length,
            };
        }
        catch (error) {
            throw new common_1.HttpException('获取URL内容失败', common_1.HttpStatus.BAD_REQUEST);
        }
    }
    async deleteKnowItem(id, req) {
        const user_id = req.user.id;
        const knowItem = await this.knowallRepository.findOne({
            where: { id },
            relations: ['knowledge'],
        });
        if (!knowItem) {
            throw new common_1.HttpException('知识条目不存在', common_1.HttpStatus.BAD_REQUEST);
        }
        const knowledge = await this.knowledgeRepository.findOne({
            where: { know_uid: knowItem.know_id },
        });
        if (!knowledge || knowledge.user_id !== user_id) {
            throw new common_1.HttpException('无权删除该知识条目', common_1.HttpStatus.FORBIDDEN);
        }
        await this.knowallRepository.delete(id);
        return { success: true };
    }
    async searchKnow(dto, req) {
        try {
            const user_id = req.user.id;
            const { query, know_ids, threshold = 0.55, limit = 10, use_rerank = false } = dto;
            console.log('\n=== 知识库搜索开始 ===');
            console.log('知识库搜索请求来源: 用户ID:', user_id);
            console.log(`知识库搜索完整参数: ${JSON.stringify(dto)}`);
            console.log(`知识库ID参数类型: ${typeof know_ids}, 值: ${know_ids}`);
            process.env.LAST_QUERY = query;
            console.log('知识库搜索参数:', { query, know_ids, threshold, limit, use_rerank });
            if (!query || query.trim().length === 0) {
                throw new common_1.HttpException('搜索内容不能为空', common_1.HttpStatus.BAD_REQUEST);
            }
            const knowIdList = know_ids.split(',');
            console.log('知识库ID列表:', knowIdList);
            const knowledgeList = await this.knowledgeRepository.find({
                where: [
                    { know_uid: (0, typeorm_2.In)(knowIdList), user_id },
                    { know_uid: (0, typeorm_2.In)(knowIdList), is_public: true },
                ],
            });
            const authorizedKnowIds = knowledgeList.map(k => k.know_uid);
            const userOwnedKnowledge = knowledgeList.filter(k => k.user_id === user_id).map(k => k.know_uid);
            const publicKnowledge = knowledgeList.filter(k => k.is_public && k.user_id !== user_id).map(k => k.know_uid);
            console.log('用户自己的知识库:', userOwnedKnowledge);
            console.log('可访问的公开知识库:', publicKnowledge);
            console.log('有权访问的知识库ID:', authorizedKnowIds);
            console.log(`请求的知识库数量: ${knowIdList.length}, 有权访问的知识库数量: ${authorizedKnowIds.length}`);
            if (authorizedKnowIds.length === 0) {
                console.log('警告: 用户无权访问任何指定的知识库');
                throw new common_1.HttpException('无权访问指定的知识库', common_1.HttpStatus.FORBIDDEN);
            }
            const queryVector = await this.generateVector(query);
            const knowItems = await this.knowallRepository.find({
                where: { know_id: (0, typeorm_2.In)(authorizedKnowIds) },
            });
            console.log(`从知识库中检索到 ${knowItems.length} 条内容`);
            if (knowItems.length === 0) {
                return [];
            }
            const results = knowItems.map(item => {
                const similarity = this.calculateSimilarity(queryVector, item.vector);
                return {
                    id: item.id,
                    text: item.text,
                    know_id: item.know_id,
                    page_number: item.page_number,
                    similarity,
                };
            });
            const allZeroSimilarity = results.every(item => item.similarity === 0);
            if (allZeroSimilarity) {
                console.log('检测到所有相似度为0，可能是向量维度不匹配');
            }
            let filteredResults = results.filter(item => item.similarity >= threshold);
            console.log(`相似度过滤后剩余 ${filteredResults.length} 条内容`);
            console.log('知识库内容相似度分数:', results.map(item => ({
                id: item.id,
                similarity: item.similarity.toFixed(4),
                text: item.text.substring(0, 30) + (item.text.length > 30 ? '...' : '')
            })));
            if (use_rerank && (filteredResults.length > 0 || allZeroSimilarity)) {
                const initialCandidates = allZeroSimilarity ?
                    results.slice(0, Math.min(20, results.length)) :
                    filteredResults;
                try {
                    console.log('使用大模型重排序...');
                    const rerankedResults = await this.rerankWithLLM(query, initialCandidates);
                    filteredResults = rerankedResults;
                    console.log(`大模型重排序完成，重排序后结果数量: ${filteredResults.length}`);
                }
                catch (error) {
                    console.error('大模型重排序失败:', error);
                }
            }
            const sortedResults = filteredResults
                .sort((a, b) => b.similarity - a.similarity)
                .slice(0, limit);
            console.log(`最终返回结果数量: ${sortedResults.length}`);
            if (sortedResults.length > 0) {
                console.log('知识库搜索结果摘要:');
                sortedResults.forEach((item, index) => {
                    console.log(`[结果${index + 1}] ID: ${item.id}, 相似度: ${item.similarity.toFixed(4)}, 文本前50字符: ${item.text.substring(0, 50).replace(/\n/g, ' ')}...`);
                });
                const bestResult = sortedResults[0];
                console.log(`===只返回相似度最高的结果===`);
                console.log(`最佳结果 ID: ${bestResult.id}, 相似度: ${bestResult.similarity.toFixed(4)}`);
                console.log(`=== 知识库搜索完成 ===\n`);
                return [bestResult];
            }
            else {
                console.log('警告: 未找到符合相似度阈值的知识库内容');
                console.log('=== 知识库搜索完成 ===\n');
                return [];
            }
        }
        catch (error) {
            console.error('知识库搜索错误:', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('搜索知识库失败', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async rerankWithLLM(query, candidates) {
        try {
            const apiKey = process.env.OPENAI_API_KEY;
            if (!apiKey) {
                console.error('重排序失败: 未设置OPENAI_API_KEY环境变量');
                return candidates;
            }
            const texts = candidates.map(item => item.text);
            const prompt = this.buildRerankPrompt(query, texts);
            console.log(`调用大模型评估 ${texts.length} 条内容相关性`);
            const response = await axios_1.default.post('https://api.hbyzn.cn/v1/chat/completions', {
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: '你是一个专门用于评估文本与查询相关性的助手。你的任务是评估每段文本与用户查询的相关性，并给出0到1之间的分数。'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.1
            }, {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                timeout: 10000,
            });
            const content = response.data.choices[0].message.content;
            const scores = this.parseRerankResponse(content, candidates.length);
            const rerankedResults = candidates.map((item, index) => (Object.assign(Object.assign({}, item), { original_similarity: item.similarity, similarity: scores[index] || item.similarity })));
            return rerankedResults.filter(item => item.similarity >= 0.6);
        }
        catch (error) {
            console.error('大模型重排序失败:', error);
            return candidates;
        }
    }
    buildRerankPrompt(query, texts) {
        const prompt = `
查询: "${query}"

以下是一些可能相关的文本段落。请评估每段文本与查询的相关性，并给出0到1之间的分数:
- 0.0-0.3: 完全不相关
- 0.4-0.6: 略有相关
- 0.7-0.8: 相关
- 0.9-1.0: 高度相关

${texts.map((text, index) => `文本 ${index + 1}: "${text.substring(0, 500)}${text.length > 500 ? '...' : ''}"`).join('\n\n')}

请严格按照以下JSON格式返回评分结果，不要添加任何额外的解释:
{
  "scores": [0.95, 0.4, 0.1, ...]
}
`;
        return prompt;
    }
    parseRerankResponse(response, expectedLength) {
        try {
            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                console.error('无法从响应中提取JSON');
                return Array(expectedLength).fill(0);
            }
            const json = JSON.parse(jsonMatch[0]);
            if (!json.scores || !Array.isArray(json.scores)) {
                console.error('响应中没有scores数组');
                return Array(expectedLength).fill(0);
            }
            const scores = json.scores;
            if (scores.length < expectedLength) {
                console.warn(`scores数组长度不足，预期${expectedLength}，实际${scores.length}`);
                return [...scores, ...Array(expectedLength - scores.length).fill(0)];
            }
            return scores.slice(0, expectedLength);
        }
        catch (error) {
            console.error('解析重排序响应失败:', error, response);
            return Array(expectedLength).fill(0);
        }
    }
    async regenerateKnowledgeVectors(know_id, req) {
        const user_id = req.user.id;
        const knowledge = await this.knowledgeRepository.findOne({
            where: { know_uid: know_id },
        });
        if (!knowledge) {
            throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.BAD_REQUEST);
        }
        if (knowledge.user_id !== user_id) {
            throw new common_1.HttpException('无权操作该知识库', common_1.HttpStatus.FORBIDDEN);
        }
        const knowItems = await this.knowallRepository.find({
            where: { know_id },
        });
        if (knowItems.length === 0) {
            return { success: true, message: '知识库为空，无需重新生成向量', count: 0 };
        }
        console.log(`开始重新生成知识库 ${know_id} 的向量，共 ${knowItems.length} 条内容`);
        let successCount = 0;
        let failedCount = 0;
        const errors = [];
        const batchSize = 10;
        const vectorVersion = 'text-embedding-ada-002-1536';
        for (let i = 0; i < knowItems.length; i += batchSize) {
            const batch = knowItems.slice(i, i + batchSize);
            const batchPromises = batch.map(async (item) => {
                try {
                    if (!item.text || item.text.trim().length === 0) {
                        console.warn(`知识条目 ${item.id} 文本为空，跳过`);
                        failedCount++;
                        errors.push({ id: item.id, error: '文本为空' });
                        return;
                    }
                    const vector = await this.generateVector(item.text);
                    await this.knowallRepository.update(item.id, {
                        vector,
                    });
                    successCount++;
                    console.log(`成功更新知识条目 ${item.id} 的向量`);
                }
                catch (error) {
                    failedCount++;
                    errors.push({ id: item.id, error: error.message });
                    console.error(`更新知识条目 ${item.id} 的向量失败:`, error);
                }
            });
            try {
                await Promise.all(batchPromises);
                console.log(`完成批次 ${i / batchSize + 1}/${Math.ceil(knowItems.length / batchSize)}, 进度: ${Math.min(i + batchSize, knowItems.length)}/${knowItems.length}`);
            }
            catch (error) {
                console.error(`批次处理出错:`, error);
            }
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        return {
            success: true,
            message: `向量重新生成完成，成功: ${successCount}，失败: ${failedCount}`,
            count: successCount,
            failedCount,
            errors: errors.length > 0 ? errors : undefined,
            vectorVersion
        };
    }
    async regenerateAllVectors(req) {
        const user = req.user;
        if (user.role !== 'admin' && user.is_admin !== 1) {
            throw new common_1.HttpException('只有管理员可以执行此操作', common_1.HttpStatus.FORBIDDEN);
        }
        const allKnowledgeBases = await this.knowledgeRepository.find();
        if (allKnowledgeBases.length === 0) {
            return { success: true, message: '没有找到知识库', count: 0 };
        }
        console.log(`开始重建所有知识库的向量，共 ${allKnowledgeBases.length} 个知识库`);
        const results = [];
        let totalSuccess = 0;
        let totalFailed = 0;
        for (const kb of allKnowledgeBases) {
            try {
                console.log(`处理知识库: ${kb.know_uid} (${kb.title || '未命名'})`);
                const result = await this.regenerateKnowledgeVectors(kb.know_uid, Object.assign(Object.assign({}, req), { user: Object.assign(Object.assign({}, req.user), { id: kb.user_id }) }));
                results.push({
                    know_uid: kb.know_uid,
                    title: kb.title,
                    success: result.count,
                    failed: result.failedCount
                });
                totalSuccess += result.count;
                totalFailed += result.failedCount;
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
            catch (error) {
                console.error(`处理知识库 ${kb.know_uid} 失败:`, error.message);
                results.push({
                    know_uid: kb.know_uid,
                    title: kb.title,
                    error: error.message
                });
            }
        }
        return {
            success: true,
            message: `所有知识库向量重建完成，成功: ${totalSuccess}，失败: ${totalFailed}`,
            totalSuccess,
            totalFailed,
            results
        };
    }
    async generateVector(text, maxRetries = 3) {
        var _a;
        let retries = 0;
        while (retries <= maxRetries) {
            try {
                if (!text || text.trim().length === 0) {
                    console.error('生成向量失败: 输入文本为空');
                    throw new common_1.HttpException('文本内容不能为空', common_1.HttpStatus.BAD_REQUEST);
                }
                const apiKey = process.env.OPENAI_API_KEY;
                if (!apiKey) {
                    console.error('生成向量失败: 未设置OPENAI_API_KEY环境变量');
                    throw new common_1.HttpException('API密钥未配置', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
                }
                console.log(`开始为文本生成向量, 文本长度: ${text.length}, 尝试次数: ${retries + 1}/${maxRetries + 1}`);
                const maxTextLength = 8000;
                if (text.length > maxTextLength) {
                    console.warn(`文本长度超过限制(${text.length} > ${maxTextLength})，将被截断`);
                    text = text.substring(0, maxTextLength);
                }
                const response = await axios_1.default.post('https://api.hbyzn.cn/v1/embeddings', {
                    input: text,
                    model: 'text-embedding-ada-002',
                }, {
                    headers: {
                        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
                        'Content-Type': 'application/json',
                    },
                    timeout: 30000,
                });
                if (!response.data || !response.data.data || !response.data.data[0] || !response.data.data[0].embedding) {
                    console.error('API响应格式不符合预期:', JSON.stringify(response.data));
                    throw new common_1.HttpException('向量生成失败: API响应格式错误', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
                }
                const embedding = response.data.data[0].embedding;
                if (!Array.isArray(embedding)) {
                    console.error('生成的向量不是数组:', typeof embedding);
                    throw new common_1.HttpException('向量生成失败: 返回的向量不是数组', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
                }
                const nonNumberElements = embedding.filter(e => typeof e !== 'number' || isNaN(e));
                if (nonNumberElements.length > 0) {
                    console.error('向量包含非数字元素:', nonNumberElements.slice(0, 5));
                    throw new common_1.HttpException('向量生成失败: 向量包含非数字元素', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
                }
                console.log(`成功生成向量, 维度: ${embedding.length}`);
                return JSON.stringify(embedding);
            }
            catch (error) {
                retries++;
                const isRetriable = error.code === 'ECONNABORTED' ||
                    error.code === 'ETIMEDOUT' ||
                    error.code === 'ECONNRESET' ||
                    (error.response && (error.response.status === 429 ||
                        error.response.status >= 500));
                if (retries <= maxRetries && isRetriable) {
                    const delay = Math.min(1000 * Math.pow(2, retries), 10000);
                    console.warn(`向量生成失败，将在 ${delay}ms 后重试 (${retries}/${maxRetries})`, error.message || error);
                    await new Promise(resolve => setTimeout(resolve, delay));
                    continue;
                }
                if (error instanceof common_1.HttpException) {
                    throw error;
                }
                console.error('生成向量失败:', ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error.message);
                throw new common_1.HttpException('生成向量失败', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }
    extractTextFromHtml(html) {
        return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    }
    splitTextIntoChunks(text, maxChunkSize = 1000) {
        const paragraphs = text.split('\n');
        const chunks = [];
        let currentChunk = '';
        for (const paragraph of paragraphs) {
            if (currentChunk.length + paragraph.length > maxChunkSize) {
                chunks.push(currentChunk);
                currentChunk = paragraph;
            }
            else {
                currentChunk += (currentChunk ? '\n' : '') + paragraph;
            }
        }
        if (currentChunk) {
            chunks.push(currentChunk);
        }
        return chunks;
    }
    calculateSimilarity(vector1, vector2) {
        try {
            if (!vector1 || !vector2) {
                console.error('向量数据为空', { vector1: !!vector1, vector2: !!vector2 });
                return 0;
            }
            let vec1, vec2;
            try {
                vec1 = JSON.parse(vector1);
                vec2 = JSON.parse(vector2);
            }
            catch (parseError) {
                console.error('向量JSON解析失败:', parseError.message);
                return 0;
            }
            if (!Array.isArray(vec1) || !Array.isArray(vec2)) {
                console.error('向量数据不是数组', {
                    vec1Type: typeof vec1,
                    vec2Type: typeof vec2,
                    vec1IsArray: Array.isArray(vec1),
                    vec2IsArray: Array.isArray(vec2)
                });
                return 0;
            }
            if (vec1.length !== vec2.length) {
                console.log(`向量维度不匹配 { vec1Length: ${vec1.length}, vec2Length: ${vec2.length} }`);
                return 0;
            }
            let dotProduct = 0;
            let magnitude1 = 0;
            let magnitude2 = 0;
            for (let i = 0; i < vec1.length; i++) {
                const v1 = Number(vec1[i]);
                const v2 = Number(vec2[i]);
                if (isNaN(v1) || isNaN(v2)) {
                    console.error('向量元素不是数字', { index: i, v1: vec1[i], v2: vec2[i] });
                    return 0;
                }
                dotProduct += v1 * v2;
                magnitude1 += v1 * v1;
                magnitude2 += v2 * v2;
            }
            magnitude1 = Math.sqrt(magnitude1);
            magnitude2 = Math.sqrt(magnitude2);
            if (magnitude1 === 0 || magnitude2 === 0) {
                console.error('向量模长为零');
                return 0;
            }
            const similarity = dotProduct / (magnitude1 * magnitude2);
            if (isNaN(similarity)) {
                console.error('计算得到的相似度为NaN');
                return 0;
            }
            return similarity;
        }
        catch (error) {
            console.error('计算相似度失败:', error);
            return 0;
        }
    }
    async getAllKnowledgeBases(query, req) {
        try {
            const { page = 1, size = 10, keyword, is_public } = query;
            const skip = (page - 1) * size;
            const queryBuilder = this.knowledgeRepository.createQueryBuilder('knowledge')
                .orderBy('knowledge.created_at', 'DESC');
            if (is_public !== undefined) {
                queryBuilder.andWhere('knowledge.is_public = :is_public', { is_public });
            }
            if (keyword) {
                queryBuilder.andWhere('(knowledge.title LIKE :keyword OR knowledge.description LIKE :keyword)', { keyword: `%${keyword}%` });
            }
            const [list, total] = await queryBuilder
                .skip(skip)
                .take(size)
                .getManyAndCount();
            return {
                code: 0,
                data: {
                    list,
                    count: total,
                    page: Number(page),
                    size: Number(size)
                }
            };
        }
        catch (error) {
            console.error('获取所有知识库失败:', error);
            throw new common_1.HttpException('获取所有知识库失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getUserKnowledgeBases(userId, query, req) {
        try {
            const { page = 1, size = 10, keyword } = query;
            const skip = (page - 1) * size;
            const queryBuilder = this.knowledgeRepository.createQueryBuilder('knowledge')
                .where('knowledge.user_id = :userId', { userId })
                .orderBy('knowledge.created_at', 'DESC');
            if (keyword) {
                queryBuilder.andWhere('(knowledge.title LIKE :keyword OR knowledge.description LIKE :keyword)', { keyword: `%${keyword}%` });
            }
            const [list, total] = await queryBuilder
                .skip(skip)
                .take(size)
                .getManyAndCount();
            return {
                code: 0,
                data: {
                    list,
                    count: total,
                    page: Number(page),
                    size: Number(size)
                }
            };
        }
        catch (error) {
            console.error('获取用户知识库失败:', error);
            throw new common_1.HttpException('获取用户知识库失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async addKnowledge(data, req) {
        try {
            const { title, description, avatar, is_public = false, user_id } = data;
            const actualUserId = user_id || req.user.id;
            const know_uid = (0, uuid_1.v4)();
            const knowledge = await this.knowledgeRepository.save({
                know_uid,
                title,
                description,
                avatar,
                is_public,
                user_id: actualUserId,
            });
            return {
                code: 0,
                message: '添加知识库成功',
                data: knowledge
            };
        }
        catch (error) {
            console.error('添加知识库失败:', error);
            throw new common_1.HttpException('添加知识库失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async updateKnowledge(know_uid, data, req) {
        try {
            const knowledge = await this.knowledgeRepository.findOne({
                where: { know_uid }
            });
            if (!knowledge) {
                throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.NOT_FOUND);
            }
            if (data.title !== undefined)
                knowledge.title = data.title;
            if (data.description !== undefined)
                knowledge.description = data.description;
            if (data.avatar !== undefined)
                knowledge.avatar = data.avatar;
            await this.knowledgeRepository.save(knowledge);
            return {
                code: 0,
                message: '更新知识库成功',
                data: knowledge
            };
        }
        catch (error) {
            console.error('更新知识库失败:', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('更新知识库失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async setKnowledgePublic(know_uid, is_public, req) {
        try {
            const knowledge = await this.knowledgeRepository.findOne({
                where: { know_uid }
            });
            if (!knowledge) {
                throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.NOT_FOUND);
            }
            knowledge.is_public = is_public;
            await this.knowledgeRepository.save(knowledge);
            return {
                code: 0,
                message: `设置知识库${is_public ? '公开' : '私有'}成功`,
                data: { is_public }
            };
        }
        catch (error) {
            console.error('设置知识库公开状态失败:', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('设置知识库公开状态失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async deleteKnowledge(know_uid, req) {
        try {
            const knowledge = await this.knowledgeRepository.findOne({
                where: { know_uid }
            });
            if (!knowledge) {
                throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.NOT_FOUND);
            }
            await this.knowallRepository.delete({ know_id: know_uid });
            await this.knowledgeRepository.delete({ know_uid });
            return {
                code: 0,
                message: '删除知识库成功'
            };
        }
        catch (error) {
            console.error('删除知识库失败:', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('删除知识库失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getKnowledgeContents(know_id, query, req) {
        try {
            const { page = 1, size = 10 } = query;
            const skip = (page - 1) * size;
            const knowledge = await this.knowledgeRepository.findOne({
                where: { know_uid: know_id }
            });
            if (!knowledge) {
                throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.NOT_FOUND);
            }
            const [list, total] = await this.knowallRepository.findAndCount({
                where: { know_id },
                order: { created_at: 'DESC' },
                skip,
                take: size
            });
            return {
                code: 0,
                data: {
                    list,
                    count: total,
                    page: Number(page),
                    size: Number(size),
                    info: knowledge
                }
            };
        }
        catch (error) {
            console.error('获取知识库内容失败:', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('获取知识库内容失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async deleteKnowledgeContent(id, req) {
        try {
            const content = await this.knowallRepository.findOne({
                where: { id }
            });
            if (!content) {
                throw new common_1.HttpException('知识库内容不存在', common_1.HttpStatus.NOT_FOUND);
            }
            await this.knowallRepository.delete(id);
            return {
                code: 0,
                message: '删除知识库内容成功'
            };
        }
        catch (error) {
            console.error('删除知识库内容失败:', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('删除知识库内容失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async updateKnowledgeContent(id, dto, req) {
        try {
            const content = await this.knowallRepository.findOne({
                where: { id }
            });
            if (!content) {
                throw new common_1.HttpException('知识库内容不存在', common_1.HttpStatus.NOT_FOUND);
            }
            const knowledge = await this.knowledgeRepository.findOne({
                where: { know_uid: dto.know_id }
            });
            if (!knowledge) {
                throw new common_1.HttpException('知识库不存在', common_1.HttpStatus.NOT_FOUND);
            }
            await this.knowallRepository.delete(id);
            const vector = await this.generateVector(dto.text);
            const newItem = this.knowallRepository.create({
                know_id: dto.know_id,
                text: dto.text,
                page_number: dto.page_number || 0,
                vector,
            });
            await this.knowallRepository.save(newItem);
            return {
                code: 0,
                message: '更新知识库内容成功',
                data: newItem
            };
        }
        catch (error) {
            console.error('更新知识库内容失败:', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('更新知识库内容失败: ' + (error.message || '未知错误'), common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
KnowallService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(knowall_entity_1.KnowallEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(knowledge_entity_1.KnowledgeEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], KnowallService);
exports.KnowallService = KnowallService;
