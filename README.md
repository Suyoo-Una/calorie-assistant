# 辣辣卡路里助手

饮食热量计算、营养分析与减脂辅助工具。基于 Vite + React + TypeScript。

## 本地开发

```bash
npm install
cp .env.example .env   # 填入 API Key
npm run dev
```

## 构建与预览

```bash
npm run build
npm run preview
```

## 部署到 Vercel

### 1. 导入项目

1. 登录 [Vercel](https://vercel.com)，点击 **Add New → Project**
2. 导入本仓库（GitHub / GitLab / Bitbucket）
3. Vercel 会自动识别为 Vite 项目；若未识别，按下方手动填写

### 2. 构建设置

| 配置项 | 值 |
|--------|-----|
| **Framework Preset** | Vite |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install`（默认） |
| **Node.js Version** | 20.x 或更高（推荐） |

### 3. 环境变量

在 Vercel 项目 **Settings → Environment Variables** 中配置（Production / Preview / Development 按需勾选）：

| 变量名 | 必填 | 说明 |
|--------|------|------|
| `VITE_USDA_API_KEY` | 推荐 | USDA FoodData Central API Key，用于本地库未命中时的 USDA 查询 |
| `VITE_OPENAI_API_KEY` | 可选 | OpenAI 兼容接口 Key，启用 AI 营养推断 |
| `VITE_OPENAI_BASE_URL` | 可选 | 默认 `https://api.openai.com/v1` |
| `VITE_OPENAI_MODEL` | 可选 | 默认 `gpt-4o-mini` |

> 所有 `VITE_*` 变量会在构建时注入前端 bundle，请勿提交真实密钥到 Git。本地参考 `.env.example`。

### 4. 部署

保存设置后点击 **Deploy**。每次推送到主分支将自动触发重新部署。

### 5. 本地验证生产构建

```bash
npm run build
npm run preview
```

访问终端输出的本地地址，确认页面、favicon 与搜索功能正常。
