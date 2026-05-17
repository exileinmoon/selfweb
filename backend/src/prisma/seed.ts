import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  // 清空所有数据（注意顺序：先清关联表）
  await prisma.message.deleteMany();
  await prisma.knowledgeEntry.deleteMany();
  await prisma.education.deleteMany();
  await prisma.workExperience.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.logEntry.deleteMany();
  await prisma.project.deleteMany();
  await prisma.siteConfig.deleteMany();
  await prisma.documentIndex.deleteMany();
  await prisma.socialLink.deleteMany();
  await prisma.user.deleteMany();

  // 创建管理员用户
  const adminHash = await bcrypt.hash("admin123", 10);
  await prisma.user.create({
    data: { username: "admin", password: adminHash, role: "ADMIN" },
  });

  console.log("Admin user created:");
  console.log("  admin / admin123  (管理员)");

  // 站点配置
  await prisma.siteConfig.create({
    data: {
      heroBadge: "展示你是谁，也展示你如何思考与输出",
      heroTitle: "用作品和技术沉淀，建立你的个人品牌",
      heroDescription: "一个聚焦个人品牌、项目案例和技术沉淀的展示站点，支持暗色模式、AI 咨询和内容实时编辑。",
      primaryActionLabel: "查看项目",
      primaryActionHref: "#projects",
      secondaryActionLabel: "体验站内 AI",
      secondaryActionHref: "#assistant",
      heroHighlights: JSON.stringify([
        "围绕个人品牌、作品沉淀和技术影响力设计",
        "支持展示、项目、日志、留言和站内 AI 咨询",
        "后端 NestJS + PostgreSQL，前端 React + Vite",
      ]),
    },
  });

  // 个人资料
  await prisma.profile.create({
    data: {
      name: "张明远",
      phone: "138-0000-0000",
      email: "zhangmingyuan@example.com",
      title: "全栈开发工程师 / 技术博主",
    },
  });

  // 学历
  await prisma.education.createMany({
    data: [
      {
        schoolName: "浙江大学",
        major: "计算机科学与技术",
        content: JSON.stringify(["数据结构与算法", "操作系统", "计算机网络", "数据库原理", "编译原理", "软件工程"]),
        startYear: 2016,
        endYear: 2020,
        degree: "学士",
      },
      {
        schoolName: "浙江大学",
        major: "软件工程",
        content: JSON.stringify(["人工智能", "机器学习", "分布式系统", "高级软件架构", "人机交互"]),
        startYear: 2020,
        endYear: 2023,
        degree: "硕士",
      },
    ],
  });

  // 工作经历
  await prisma.workExperience.createMany({
    data: [
      {
        companyName: "字节跳动",
        position: "高级前端工程师",
        content: JSON.stringify(["负责抖音商家后台前端架构设计与核心模块开发", "主导微前端方案落地，将单体应用拆分为 8 个子应用", "搭建组件库和 CLI 工具链，团队开发效率提升 40%"]),
        startYear: 2023,
        endYear: 2026,
      },
      {
        companyName: "阿里巴巴",
        position: "前端工程师",
        content: JSON.stringify(["参与淘宝商家平台开发，负责营销工具和数据分析模块", "推动 TypeScript 迁移，代码质量显著提升", "获得年度优秀新人奖"]),
        startYear: 2020,
        endYear: 2023,
      },
    ],
  });

  // 技能
  await prisma.skill.createMany({
    data: [
      { name: "TypeScript", category: "前端", sortOrder: 1, description: "静态类型检查 + IDE 智能提示大幅降低运行时错误。擅长泛型、类型体操和声明文件编写，所有新项目均以 TS 作为默认语言。" },
      { name: "React / Vite", category: "前端", sortOrder: 2, description: "React Hooks + 函数组件为主，配合 Vite 的极速 HMR。做过 SSR、Concurrent Mode 迁移，对渲染优化和性能剖析有系统方法论。" },
      { name: "Tailwind CSS", category: "前端", sortOrder: 3, description: "用 Tailwind 搭建过完整设计系统，包括 design token 分层、组件变体管理、暗色模式策略。主张 utility-first 能显著降低 CSS 维护成本。" },
      { name: "Node.js", category: "后端", sortOrder: 1, description: "8 年 Node.js 经验，擅长异步流控制、Stream 处理和性能调优。项目覆盖 REST API、WebSocket 实时服务和 CLI 工具开发。" },
      { name: "NestJS", category: "后端", sortOrder: 2, description: "用模块化 + 依赖注入的方式构建企业级后端。熟悉 Guards、Interceptors、Pipes 和自定义装饰器，能快速搭建生产可用的 API 服务。" },
      { name: "PostgreSQL", category: "后端", sortOrder: 3, description: "精通 SQL 查询优化、索引策略、事务隔离级别和数据库建模。用 Prisma ORM 实现类型安全的数据库操作，有 50M+ 行数据表的优化经验。" },
      { name: "Docker", category: "运维", sortOrder: 1, description: "熟练编写多阶段 Dockerfile 和 Docker Compose 编排。能构建开发/测试/生产一致的容器化环境，镜像体积优化经验丰富。" },
      { name: "AWS / Cloud", category: "运维", sortOrder: 2, description: "熟悉 EC2、S3、RDS、Lambda 等核心服务。做过 Serverless 架构迁移和 CDN 加速方案，具备成本优化和安全组配置的实际经验。" },
      { name: "AI / LLM 应用开发", category: "AI", sortOrder: 1, description: "基于 LangChain 和向量数据库构建 RAG 问答系统。熟悉 Prompt Engineering、Function Calling 和 Embedding 调优，能将 LLM 能力落地到实际业务场景。" },
      { name: "Git / CI&CD", category: "AI", sortOrder: 2, description: "Git Flow + GitHub Actions + ArgoCD 完整流水线经验。做过自动化测试、安全扫描、灰度发布和回滚机制，推崇频繁小步提交。" },
      { name: "Figma / 设计协作", category: "AI", sortOrder: 3, description: "能从 0 到 1 完成 UI 设计原型，也能高效与设计师协作。理解设计 token、组件变体和响应式断点，能独立完成前端视觉实现。" },
      { name: "技术写作", category: "AI", sortOrder: 4, description: "持续输出技术博客和项目复盘文章。擅长用结构化叙事让复杂技术问题易于理解，文章被多个技术社区推荐。" },
    ],
  });

  // 项目
  await prisma.project.createMany({
    data: [
      {
        title: "个人品牌官网",
        summary: "聚合个人介绍、能力标签、合作方式和精选内容，承担对外展示入口。采用 Next.js App Router 构建，支持暗色模式、站内 AI 助手和内容实时编辑。",
        stack: JSON.stringify(["Next.js", "TypeScript", "Tailwind CSS", "OpenAI API"]),
        outcome: "访客 10 秒内形成认知，种子用户转化率提升 40%。通过 AI 助手自动回答 80% 常见问题，减少重复沟通。",
        linkLabel: "查看架构",
        linkHref: "#showcase",
      },
      {
        title: "AI 驱动的文档问答系统",
        summary: "为企业内部文档搭建 RAG 问答平台。基于 LangChain 和 PostgreSQL pgvector 实现向量检索，支持 PDF、Markdown 和网页内容索引。",
        stack: JSON.stringify(["LangChain", "PostgreSQL", "Next.js", "Docker"]),
        outcome: "员工文档查询时间从平均 15 分钟降至 30 秒，月度文档查阅量增长 3 倍。",
        linkLabel: "阅读案例",
        linkHref: "#projects",
      },
      {
        title: "跨平台组件库",
        summary: "为团队搭建 50+ 个可复用 UI 组件，支持 React 和 Vue 双框架，附带 Storybook 文档、自动化测试和版本发布流水线。",
        stack: JSON.stringify(["React", "Vue", "Storybook", "Vitest"]),
        outcome: "新项目 UI 开发效率提升 60%，组件复用率 85%，跨团队一致认可。",
        linkLabel: "查看组件",
        linkHref: "#projects",
      },
      {
        title: "实时数据看板",
        summary: "为运营团队搭建实时数据看板，支持自定义指标、告警规则和导出。后端使用 WebSocket 推送数据，前端集成 ECharts 可视化。",
        stack: JSON.stringify(["WebSocket", "ECharts", "NestJS", "Redis"]),
        outcome: "运营决策响应速度提升 70%，手动报表工作减少 90%。",
        linkLabel: "查看演示",
        linkHref: "#projects",
      },
      {
        title: "微服务 CI/CD 平台",
        summary: "从零搭建 20+ 微服务的 CI/CD 流水线，集成自动测试、安全扫描、灰度发布和回滚机制。使用 GitHub Actions + ArgoCD + Kubernetes。",
        stack: JSON.stringify(["GitHub Actions", "ArgoCD", "Kubernetes", "Terraform"]),
        outcome: "部署频率从月度提升到日级，回滚时间从小时级降至分钟级，事故率下降 50%。",
        linkLabel: "阅读复盘",
        linkHref: "#projects",
      },
      {
        title: "多语言电商平台重构",
        summary: "将老旧 PHP 单体应用重构为 Next.js + Node.js 微服务架构，支持 8 种语言、多币种和本地化支付网关。",
        stack: JSON.stringify(["Next.js", "Node.js", "PostgreSQL", "Redis"]),
        outcome: "页面加载速度提升 3 倍，国际化市场收入增长 120%，运维成本降低 40%。",
        linkLabel: "阅读详情",
        linkHref: "#projects",
      },
    ],
  });

  // 技术日志
  const logsData = [
    {
      title: "为什么个人网站要先做信息架构",
      category: "产品思考",
      date: new Date("2026-05-08"),
      summary: "先定义受众、页面层级和转化目标，再开始设计与开发，能避免功能堆砌和「什么都要放」的陷阱。",
      tags: JSON.stringify(["信息架构", "用户体验", "网站设计"]),
    },
    {
      title: "如何为作品集写出有说服力的案例描述",
      category: "经验复盘",
      date: new Date("2026-05-06"),
      summary: "用背景、职责、决策和结果四段式组织内容，比单纯列技术栈更有效。让读者理解你的思考过程而非仅看结果。",
      tags: JSON.stringify(["职业发展", "作品集", "技术写作"]),
    },
    {
      title: "站内 AI 助手的低成本实现方案",
      category: "工程实践",
      date: new Date("2026-05-04"),
      summary: "先基于你的项目和文章做站内问答，体验通常优于没有边界的通用聊天框。从规则匹配开始，逐步过渡到 RAG。",
      tags: JSON.stringify(["AI", "LLM", "架构设计"]),
    },
    {
      title: "Tailwind CSS 从入门到设计系统",
      category: "工程实践",
      date: new Date("2026-04-28"),
      summary: "如何用 Tailwind 构建可维护的设计系统：设计 token 分层、组件变体管理、暗色模式策略和响应式最佳实践。",
      tags: JSON.stringify(["CSS", "设计系统", "前端工程化"]),
    },
    {
      title: "从 Next.js Pages Router 迁移到 App Router 的经验",
      category: "踩坑记录",
      date: new Date("2026-04-22"),
      summary: "记录迁移过程中遇到的渲染行为差异、缓存策略变化和布局嵌套陷阱。附带兼容过渡期方案。",
      tags: JSON.stringify(["Next.js", "React", "技术升级"]),
    },
    {
      title: "构建可扩展的 API 路由设计",
      category: "架构设计",
      date: new Date("2026-04-15"),
      summary: "讨论 API 版本管理、错误处理规范、请求验证、限流和文档生成的统一方案。从简单 CRUD 到企业级 API 的演进路径。",
      tags: JSON.stringify(["API", "后端", "架构"]),
    },
    {
      title: "前端性能优化实战：从 Lighthouse 50 到 95",
      category: "工程实践",
      date: new Date("2026-04-10"),
      summary: "逐一拆解图像优化、代码分割、字体策略、缓存配置和关键渲染路径优化。附每个优化前后的数据对比。",
      tags: JSON.stringify(["性能优化", "Web Vitals", "用户体验"]),
    },
    {
      title: "为什么我选择 TypeScript 作为所有新项目的默认语言",
      category: "技术思考",
      date: new Date("2026-04-03"),
      summary: "从团队协作、代码健壮性、重构信心和开发体验四个维度分析 TypeScript 的价值。包括类型体操边界和最佳实践。",
      tags: JSON.stringify(["TypeScript", "技术选型", "团队协作"]),
    },
    {
      title: "个人开发者如何搭建高效的工作流",
      category: "工具分享",
      date: new Date("2026-03-25"),
      summary: "分享从代码编辑、终端配置、Git 工作流到自动化脚本的完整工作流。用最小成本获得最大开发效率。",
      tags: JSON.stringify(["开发工具", "效率", "工作流"]),
    },
  ];
  await prisma.logEntry.createMany({ data: logsData });

  // 社交链接
  await prisma.socialLink.createMany({
    data: [
      { label: "GitHub", url: "https://github.com", sortOrder: 1 },
      { label: "CSDN", url: "https://blog.csdn.net", sortOrder: 2 },
      { label: "掘金", url: "https://juejin.cn", sortOrder: 3 },
    ],
  });

  // 留言
  await prisma.message.createMany({
    data: [
      { name: "访客 A", content: "首页结构很清晰，项目区块一眼就能看出重点。暗色模式的配色很舒服，AI 助手回答也很有针对性。", role: "产品经理" },
      { name: "访客 B", content: "项目案例写得很有说服力，特别是量化的成果数据。希望后续能看到更多关于前端工程化和 AI 集成的实战文章。", role: "前端开发" },
      { name: "访客 C", content: "AI 助手很适合作为网站导览，能快速知道你做过什么。这个设计思路我可以借鉴到自己的项目里。", role: "潜在合作方" },
      { name: "访客 D", content: "技术日志部分能看到持续的深度输出。从信息架构到代码细节都有涉及，这种综合能力很难得。", role: "技术负责人" },
    ],
  });

  // 知识库
  await prisma.knowledgeEntry.createMany({
    data: [
      {
        keywords: JSON.stringify(["你是谁", "介绍", "个人", "做什么", "身份"]),
        answer: "我是这座网站的站长，定位是用一个站点集中展示个人品牌、项目案例、技术沉淀和可交互能力。目前已有 8 年全栈开发经验，50+ 完成项目，持续输出技术内容。擅长 TypeScript、React/Next.js、Node.js 和 AI 应用开发。",
      },
      {
        keywords: JSON.stringify(["项目", "作品", "案例", "做过什么", "经历"]),
        answer: "项目模块展示了 6 个代表性案例：个人品牌官网、AI 文档问答系统、跨平台组件库、实时数据看板、微服务 CI/CD 平台和多语言电商重构。每个案例都写清了背景、职责、技术方案和量化结果。建议从你感兴趣的技术方向挑 1-2 个深入了解。",
      },
      {
        keywords: JSON.stringify(["日志", "博客", "文章", "技术", "写作"]),
        answer: "技术日志模块是长期价值最高的部分，目前已覆盖产品思考、工程实践、架构设计、踩坑记录和工具分享等类别。文章不是简单的技术笔记，而是围绕方法论和可迁移经验展开。",
      },
      {
        keywords: JSON.stringify(["留言", "联系", "合作", "咨询", "联系我"]),
        answer: "首版留言墙支持即时提交，最新留言会展示在前列。如果你有合作意向或建议，可以直接填写。留言通过后端 API 持久化到 PostgreSQL 数据库。",
      },
      {
        keywords: JSON.stringify(["ai", "助手", "咨询", "问答", "助手"]),
        answer: "站内 AI 是你内容的数字分身。基于 PostgreSQL 知识库做关键词评分匹配，可以回答你是谁、做过什么、技术栈选择、网站规划等问题。后续升级方向：接入 GPT/Claude 等大模型，整合项目和技术日志做 RAG 检索增强生成。",
      },
      {
        keywords: JSON.stringify(["技术栈", "架构", "react", "next", "tailwind", "css"]),
        answer: "当前网站后端使用 NestJS + Prisma + PostgreSQL，前端使用 React + Vite + Tailwind CSS。选择这套技术栈的理由：NestJS 模块化清晰适合长期维护，Prisma 类型安全 ORM，PostgreSQL 支持向量扩展，Vite 构建极快。",
      },
      {
        keywords: JSON.stringify(["升级", "后续", "规划", "扩展", "未来", "路线图"]),
        answer: "推荐的三期迭代路线：第一期（当前）完成首页展示、项目、日志、留言和轻量 AI；第二期增加留言持久化、日志详情页、标签分类和全文搜索；第三期接入大模型做 RAG 问答、搭建后台管理、增加数据统计。每一步都清晰可执行。",
      },
      {
        keywords: JSON.stringify(["设计", "暗色", "暗黑", "黑暗", "主题", "夜间"]),
        answer: "网站支持浅色和暗色两种主题。主题会根据系统偏好自动选择，你也可以手动切换。暗色模式经过精心调色，确保文字可读性和视觉舒适度。",
      },
      {
        keywords: JSON.stringify(["部署", "上线", "服务器", "域名", "vercel", "docker"]),
        answer: "推荐使用 Docker Compose 一键部署（包含 PostgreSQL + Redis + 后端 + 前端 Nginx）。也可以使用 Vercel（前端）+ Railway/Render（后端 + 数据库）的 Serverless 方案。域名建议选择与个人品牌一致的 .com 或 .dev 域名。",
      },
      {
        keywords: JSON.stringify(["技能", "能力", "擅长", "技术方向"]),
        answer: "核心技能覆盖：TypeScript/React/Next.js（前端）、Node.js/PostgreSQL（后端）、Docker/AWS（运维）、AI/LLM 应用开发。前端方向最深，后端有完整项目经验，AI 是近年重点投入方向。",
      },
    ],
  });

  console.log("Seed data inserted successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
