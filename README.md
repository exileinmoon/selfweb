# SelfWeb — 个人品牌网站

一个前后端分离的个人品牌展示网站，聚合个人介绍、项目案例、技能雷达、技术日志、工作经历、访客留言和 AI 智能咨询。支持暗色模式、管理员在线编辑和 Docker 一键部署。

## 技术架构

```
浏览器 ──▶ Nginx :80 ──▶ React SPA (静态文件)
                │
                └─▶ /api/* ──▶ NestJS :3001 ──▶ SQLite
                     /uploads/* ──────────────▶ 文件存储
```

| 层 | 技术栈 |
|---|--------|
| 前端 | React 19 + Vite + Tailwind CSS 3 |
| 后端 | NestJS 10 + Prisma ORM |
| 数据库 | SQLite（开发）/ 可切换 PostgreSQL |
| AI | DeepSeek 大模型 + 本地 bigram 检索（RAG） |
| 部署 | Docker Compose（Nginx + NestJS） |

## 功能模块

| 模块 | 访客 | 管理员 |
|------|------|--------|
| 首页 Hero | 查看 | 在线编辑文案 |
| 个人展示 | 查看资料/学历/工作经历 | 增删改全部内容 |
| 项目案例 | 查看列表和详情 | 增删改，管理技术标签 |
| 技能雷达 | 浮动气泡交互，查看技能详情 | 增删改技能 |
| 技术日志 | 查看列表和详情 | 增删改，管理分类和标签 |
| 访客留言 | 提交留言 | 删除不当留言 |
| AI 咨询 | 提问（RAG 智能模式） | 管理知识库，重建索引 |
| 社交链接 | 查看 | 自定义 GitHub/CSDN 等链接 |
| 主题切换 | 暗色/浅色 | — |

## 快速开始

### 开发环境

```bash
# 后端
cd backend
cp .env.example .env      # 编辑 .env 填入 LLM_API_KEY
npm install
npx prisma db push
npx ts-node src/prisma/seed.ts
npm run dev                # :3001

# 前端
cd frontend
npm install
npm run dev                # :5173
```

### Docker 部署

```bash
# 配置密钥
cat > .env << 'EOF'
JWT_SECRET=your-random-secret
LLM_API_KEY=sk-your-deepseek-key
EOF

# 启动
docker compose up -d

# 首次执行种子数据（仅一次）
docker exec selfweb-backend npx ts-node src/prisma/seed.ts
```

打开 `http://localhost` 访问，管理员账号 `admin / admin123`。

## 环境变量

| 变量 | 说明 | 必填 |
|------|------|------|
| `DATABASE_URL` | SQLite 路径 | 是 |
| `JWT_SECRET` | JWT 签名密钥 | 是 |
| `LLM_API_KEY` | DeepSeek API Key | 否（不填回退关键词模式） |
| `LLM_BASE_URL` | LLM API 地址 | 否 |
| `LLM_MODEL` | 模型名称 | 否 |

## 项目结构

```
selfweb/
├── backend/
│   ├── prisma/              # 数据模型 + 种子
│   ├── src/
│   │   ├── common/          # 守卫、装饰器、过滤器
│   │   ├── prisma/          # PrismaService
│   │   └── modules/         # 11 个功能模块
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/             # 12 个 API 封装
│   │   ├── components/      # 16 个 React 组件
│   │   ├── contexts/        # AuthContext
│   │   └── pages/           # Home 单页布局
│   ├── nginx.conf
│   └── Dockerfile
└── docker-compose.yml
```

## License

MIT
