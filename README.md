# 中国打工人的港湾

> 每一个打工人都需要法律援助以及世界的真相。

一个为劳动者提供法律科普、维权指南、实用模板和深度文章的公益性网站。

## 项目简介

**中国打工人的港湾**致力于为劳动者提供：
- 📚 **法律援助指南**：欠薪、加班、工伤、社保、劳动合同、仲裁流程等常见问题的科普与指导
- 📰 **真相与信息**：基于公开信息的独立观察与分析，帮助了解真实的劳动环境
- 📄 **实用模板**：证据清单、仲裁申请准备清单、投诉沟通话术等维权工具
- ⚖️ **免责声明**：本站内容为科普与资料整理，不构成法律意见，建议联系当地法律援助机构或律师

## 技术栈

- **框架**：Next.js 16 (App Router)
- **语言**：TypeScript
- **样式**：TailwindCSS 4 + shadcn/ui
- **内容**：本地 Markdown 文件驱动（gray-matter + remark）
- **部署**：Vercel

## 本地运行

### 前置要求
- Node.js 22+
- pnpm

### 安装依赖
```bash
pnpm install
```

### 启动开发服务器
```bash
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本
```bash
pnpm build
pnpm start
```

## 内容管理

### 添加新文章

1. 在 `content/truth/` 目录下创建新的 Markdown 文件，例如 `my-article.md`
2. 添加 frontmatter 元数据：

```markdown
---
title: "文章标题"
date: "2026-01-11"
author: "编辑部"
tags: ["标签1", "标签2"]
summary: "文章摘要，用于列表页展示"
---

# 文章正文

文章内容...
```

3. 文章会自动出现在 `/truth` 页面，访问路径为 `/truth/my-article`

### 添加新模板

1. 在 `content/templates/` 目录下创建新的 Markdown 文件，例如 `my-template.md`
2. 添加 frontmatter 元数据：

```markdown
---
title: "模板标题"
category: "分类名称"
description: "模板描述"
---

# 模板内容

模板正文...
```

3. 模板会自动出现在 `/templates` 页面，访问路径为 `/templates/my-template`

## 项目结构

```
worker-haven/
├── app/                    # Next.js App Router 页面
│   ├── law/               # 法律援助页面
│   ├── truth/             # 真相文章页面
│   │   └── [slug]/        # 文章详情页（动态路由）
│   ├── templates/         # 模板页面
│   │   └── [slug]/        # 模板详情页（动态路由）
│   ├── about/             # 关于页面
│   ├── contact/           # 联系页面
│   ├── api/               # API 路由
│   ├── layout.tsx         # 根布局（包含 SEO 元数据）
│   ├── page.tsx           # 首页
│   ├── sitemap.ts         # 动态生成 sitemap.xml
│   └── robots.ts          # 动态生成 robots.txt
├── components/            # React 组件
│   ├── navigation.tsx     # 顶部导航栏
│   ├── footer.tsx         # 页脚
│   └── ui/                # shadcn/ui 组件
├── content/               # Markdown 内容文件
│   ├── truth/             # 真相文章
│   └── templates/         # 模板文件
├── lib/                   # 工具函数
│   └── markdown.ts        # Markdown 解析工具
└── public/                # 静态资源
```

## 功能特性

### 已实现功能
- ✅ 响应式设计（移动端优先）
- ✅ 完整的导航系统
- ✅ 法律援助指南（6大主题模块）
- ✅ 真相文章系统（Markdown 驱动）
- ✅ 模板下载系统（复制到剪贴板 + 下载文件）
- ✅ SEO 优化（元数据、sitemap、robots.txt）
- ✅ 404 错误页面
- ✅ 免责声明

### 待完善功能
- ⏳ 前端搜索功能（文章标题/摘要/关键词）
- ⏳ 文章分类/标签筛选
- ⏳ 评论系统（可选）

## 部署说明

### Vercel 部署（推荐）

1. 将代码推送到 GitHub 仓库
2. 在 [Vercel](https://vercel.com) 导入项目
3. Vercel 会自动检测 Next.js 项目并配置构建设置
4. 点击 Deploy 即可完成部署

### 环境变量
本项目无需配置环境变量。

### 自定义域名
部署后，可以在 Vercel 项目设置中添加自定义域名。

## 内容来源与原则

- 所有内容基于公开信息、法律法规、政策文件整理
- 尽量引用官方来源和权威资料
- 使用"通常/一般/建议咨询"等谨慎措辞
- 避免对具体案件下结论
- 包含明确的免责声明

## 贡献指南

欢迎通过以下方式贡献：
- 提交新文章或模板
- 改进现有内容
- 报告问题或提出建议

请通过网站的[联系页面](/contact)或提交 Issue/PR。

## 免责声明

本站内容仅供参考，不构成法律意见。具体情况请咨询专业律师或当地法律援助机构。

## 许可证

本项目内容采用 CC BY-NC-SA 4.0 许可证，代码采用 MIT 许可证。

---

**联系方式**：请访问网站的[联系页面](/contact)

**更新日期**：2026-01-11
