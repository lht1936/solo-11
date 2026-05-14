# 国内大模型 API 价格对比工具

一个前后端分离的 Web 应用，用于展示和对比国内主流大模型供应商的 API 价格信息。

## 功能特性

- 📊 **价格对比**：按输入/输出 Token 价格从高到低排序展示
- 🔍 **筛选功能**：按供应商和模型类型筛选
- 📈 **统计面板**：展示供应商数量、模型总数、免费模型数等统计信息
- 🏷️ **详细信息**：展示 API 地址、上下文窗口、免费额度、特色功能
- 🔗 **官方链接**：一键跳转到各厂商官方网站

## 技术栈

### 后端
- Node.js + Express
- CORS 支持

### 前端
- React 18 + Vite
- Tailwind CSS

## 项目结构

```
llm-api-pricing/
├── backend/
│   ├── data/
│   │   └── llmProviders.js     # 大模型数据
│   ├── server.js                # Express 服务器
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/          # React 组件
│   │   ├── App.jsx             # 主应用组件
│   │   ├── main.jsx            # 入口文件
│   │   └── index.css           # 样式文件
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── package.json                 # 根配置（用于 concurrently）
```

## 包含的大模型供应商

- 智谱 AI
- 阿里云百炼
- DeepSeek
- 火山引擎（豆包）
- Moonshot（Kimi）
- 百度智能云（文心一言）
- 腾讯云（混元）
- 科大讯飞（星火）
- MiniMax
- 硅基流动

## 快速开始

### 1. 安装所有依赖

```bash
npm run install-all
```

### 2. 启动开发环境（同时启动前后端）

```bash
npm run dev
```

- 前端地址：http://localhost:3000
- 后端地址：http://localhost:3001

### 单独启动

#### 仅启动后端

```bash
cd backend && npm run dev
```

#### 仅启动前端

```bash
cd frontend && npm run dev
```

### 生产构建

```bash
npm run build
```

## API 接口

### 获取所有大模型列表

```
GET /api/providers
```

查询参数：
- `sortBy`: 排序字段（inputPrice, outputPrice, provider, model）
- `order`: 排序方向（asc, desc）
- `provider`: 按供应商筛选
- `modelType`: 按模型类型筛选

示例响应：
```json
{
  "success": true,
  "data": [...],
  "total": 15,
  "lastUpdated": "2026-05-14T..."
}
```

### 获取单个大模型详情

```
GET /api/providers/:id
```

### 获取统计信息

```
GET /api/stats
```

## 数据说明

- 价格数据来源于各厂商官方公开定价（2026年5月最新）
- 计价单位：元/百万 Token
- 输入和输出分别计费
- 实际使用价格可能因套餐、活动等因素有所不同
- 建议访问官方网站获取最新、最准确的定价信息

## 注意事项

本工具仅用于价格对比参考，实际使用请以各厂商官方定价为准。
