# 本地生活电商 AI 文案生成

为餐饮、美容、零售等本地生活商家一键生成 **美团 / 大众点评 / 小红书** 多平台爆款文案。

## 功能

- 输入店铺类型、商品名称、价格（选填）、卖点（选填）
- 一键生成：
  - 3 条不同平台风格标题
  - 5 条卖点提炼
  - 小红书种草文案
  - 大众点评商家推广文案
- 每条内容独立复制按钮
- 无需登录、无需数据库

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env.local` 并填入 API Key：

```bash
cp .env.example .env.local
```

```env
OPENAI_API_KEY=sk-your-api-key-here
```

支持任何 **OpenAI 兼容 API**（DeepSeek、通义千问、Moonshot 等）：

```env
OPENAI_BASE_URL=https://api.deepseek.com/v1
OPENAI_MODEL=deepseek-chat
```

### 3. 本地运行

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

### 4. 构建生产版本

```bash
npm run build
npm start
```

## 部署

推荐部署到 [Vercel](https://vercel.com)：

1. 将项目推送到 GitHub
2. 在 Vercel 导入项目
3. 在 Environment Variables 中添加 `OPENAI_API_KEY`（及可选的 `OPENAI_BASE_URL`、`OPENAI_MODEL`）
4. 部署即可

也支持 Docker、Railway、阿里云等任意 Node.js 托管平台。

## 技术栈

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- OpenAI 兼容 API

## 许可证

MIT
