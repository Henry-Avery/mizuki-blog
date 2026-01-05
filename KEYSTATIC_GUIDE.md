# Keystatic CMS 集成指南

## 📖 概述

Keystatic 已成功集成到 Mizuki 博客中，允许你通过可视化界面在线编辑博客文章。

## 🚀 快速开始

### 1️⃣ 配置环境变量

复制 `.env.example` 为 `.env` 并填写以下信息：

```bash
# GitHub 仓库信息
PUBLIC_KEYSTATIC_GITHUB_REPO_OWNER=你的GitHub用户名
PUBLIC_KEYSTATIC_GITHUB_REPO_NAME=仓库名称

# GitHub OAuth App 信息（下一步配置）
PUBLIC_KEYSTATIC_GITHUB_CLIENT_ID=待填写
PUBLIC_KEYSTATIC_GITHUB_CLIENT_SECRET=待填写
```

### 2️⃣ 创建 GitHub OAuth App

1. 访问 [GitHub Developer Settings](https://github.com/settings/developers)
2. 点击 **"New OAuth App"**
3. 填写以下信息：

   | 字段 | 值 |
   |------|-----|
   | **Application name** | Mizuki Blog CMS (随意命名) |
   | **Homepage URL** | `https://你的域名` (例如: `https://blog.example.com`) |
   | **Authorization callback URL** | `https://你的域名/api/keystatic/github/oauth/callback` |

4. 点击 **"Register application"**
5. 复制 **Client ID** 和生成 **Client Secret**
6. 将它们填入 `.env` 文件

### 3️⃣ 本地开发测试

```bash
# 启动开发服务器
pnpm dev

# 访问 Keystatic 编辑器
# 浏览器打开: http://localhost:4321/keystatic
```

**本地开发提示：**
- 首次访问会要求 GitHub 授权
- 授权后可以直接编辑文章
- 保存时会直接修改本地文件（不会提交到 GitHub）

### 4️⃣ 生产环境部署

#### EdgeOne 部署配置

1. 在 EdgeOne 控制台添加环境变量：
   ```
   PUBLIC_KEYSTATIC_GITHUB_REPO_OWNER=你的用户名
   PUBLIC_KEYSTATIC_GITHUB_REPO_NAME=仓库名称
   PUBLIC_KEYSTATIC_GITHUB_CLIENT_ID=你的ClientID
   PUBLIC_KEYSTATIC_GITHUB_CLIENT_SECRET=你的ClientSecret
   ```

2. **重要：** 将 Astro 输出模式改为 `hybrid`（已自动配置）

3. 确保 EdgeOne 支持 SSR（服务端渲染）
   - Keystatic 编辑器需要动态路由支持
   - 如果 EdgeOne 仅支持静态托管，需要配置 API 路由

#### 其他平台部署

**Vercel/Netlify:**
- 在项目设置中添加环境变量
- 构建命令: `pnpm build`
- 输出目录: `dist`

**Cloudflare Pages:**
- 需要配置 `@astrojs/cloudflare` adapter
- 添加环境变量到 Cloudflare 控制台

## 📝 使用说明

### 访问编辑器

部署后访问: `https://你的域名/keystatic`

### 编辑文章

1. 点击左侧 **"Posts"** (博客文章)
2. 选择要编辑的文章，或点击 **"Create Entry"** 创建新文章
3. 编辑文章内容：
   - **标题**: 文章标题（会自动生成 slug）
   - **发布日期**: 文章发布时间
   - **描述**: 显示在文章列表的简短描述
   - **封面图**: 上传文章封面
   - **标签/分类**: 文章分类标签
   - **内容**: Markdown 编辑器
4. 点击右上角 **"Save"** 保存
5. 系统会自动创建 Git 提交并推送到 GitHub
6. GitHub Actions 自动触发构建部署

### 上传图片

- 在文章编辑器中点击图片按钮
- 选择本地图片上传
- 图片会自动保存到 `src/content/posts/` 目录

## 🔧 高级配置

### 自定义字段

编辑 `keystatic.config.tsx` 文件可以添加/修改字段。

示例 - 添加新字段：

```typescript
schema: {
  // ... 现有字段
  customField: fields.text({
    label: "自定义字段",
    description: "这是一个自定义字段",
  }),
}
```

### 添加其他 Collection

除了博客文章，你还可以管理其他内容：

```typescript
collections: {
  posts: collection({ /* ... */ }),

  // 添加友链管理
  friends: collection({
    label: "友情链接",
    path: "src/data/friends/*",
    // ...
  }),
}
```

## 🚨 故障排查

### 问题：无法访问 /keystatic 页面

**解决方案：**
1. 检查 `astro.config.mjs` 中 `output` 是否设置为 `"hybrid"`
2. 确认 `src/pages/keystatic/[...params].astro` 文件存在
3. 检查是否安装了 `@keystatic/astro` 包

### 问题：GitHub 授权失败

**解决方案：**
1. 确认 OAuth App 的 Callback URL 正确
2. 检查环境变量是否正确配置
3. 确认 GitHub OAuth App 状态为 Active

### 问题：保存后没有触发部署

**解决方案：**
1. 检查 GitHub Actions 是否正常运行
2. 确认 `.github/workflows/CI.yml` 配置正确
3. 查看 GitHub 仓库的 Actions 标签页查看构建日志

### 问题：EdgeOne 不支持 SSR

**替代方案：**
- 使用 Vercel/Netlify 部署（完整支持 SSR）
- 或者仅在本地使用 Keystatic 编辑，编辑后手动提交

## 📚 工作流程

### 推荐的内容更新流程

```mermaid
graph LR
    A[访问 /keystatic] --> B[GitHub 授权登录]
    B --> C[编辑/创建文章]
    C --> D[保存文章]
    D --> E[自动提交到 GitHub]
    E --> F[触发 CI/CD]
    F --> G[自动构建部署]
    G --> H[博客更新完成]
```

### 本地 vs 在线编辑对比

| 特性 | 本地编辑 | Keystatic 在线编辑 |
|------|---------|-------------------|
| 编辑体验 | 使用代码编辑器 | 可视化界面 |
| 图片上传 | 手动复制到目录 | 拖拽上传 |
| 实时预览 | 需启动 dev 服务器 | 内置预览 |
| 适用场景 | 开发者、批量编辑 | 非技术用户、快速更新 |
| 部署触发 | 手动 git push | 自动提交并部署 |

## 🎯 下一步

- [ ] 配置 GitHub OAuth App
- [ ] 测试本地编辑器
- [ ] 配置生产环境变量
- [ ] 发布第一篇通过 Keystatic 编辑的文章

## 🔗 相关链接

- [Keystatic 官方文档](https://keystatic.com/docs)
- [Astro + Keystatic 集成](https://keystatic.com/docs/installation-astro)
- [GitHub OAuth Apps](https://docs.github.com/en/developers/apps/building-oauth-apps)
