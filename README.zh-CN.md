# WebMCP Recipes（WebMCP 配方市场）

[English](README.md) | [简体中文](README.zh-CN.md)

**由社区驱动的声明式网页适配器仓库：无需远程可执行代码，即可将任意网站转换为标准的 W3C WebMCP（`navigator.modelContext` / `document.modelContext`）工具。**

作为 [**WebMCP Pilot**](https://github.com/2019-02-18/WebMCP-Pilot) 的官方开源工具市场，并兼容 [**WebMCP-DevTools**](https://github.com/2019-02-18/WebMCP-DevTools)。

## 为什么选择声明式 Recipe？

- **符合 Chrome MV3 规范且安全**：所有 Recipe 均为纯 JSON 配置（遵循 `spec/recipe.schema.json`），由扩展本地固定、可审计的 DOM 引擎解析执行，绝不下载或执行任何外部 JavaScript。
- **无需修改目标网站**：即装即用，为 GitHub、Hacker News、百度、Wikipedia 或企业内部系统暴露结构化 AI 工具。
- **人机协同安全确认**：工具通过 `annotations.readOnlyHint` 与 `destructiveHint` 声明只读或变更属性，涉及页面修改的操作会在执行前请求用户确认。
- **支持多步编排**：支持组合 `waitFor`、`click`、`fill`、`select`、`navigate`、`extractText`、`extractList`、`extractLinks`、`extractAttribute`、`sleep` 等原语，并通过 `{{input.*}}`、`{{vars.*}}` 传递参数与中间变量。

## 仓库结构

```text
webmcp-recipes/
├── spec/
│   ├── recipe.schema.json   # Recipe 校验 JSON Schema
│   └── RECIPE_SPEC.md       # 声明式动作与选择器规范说明
├── recipes/
│   └── <domain>/
│       └── recipe.json      # 各网站的 WebMCP 工具定义
├── scripts/
│   └── build-registry.mjs   # 校验全部 Recipe 并生成 registry.json
└── registry.json            # 自动生成的市场索引文件
```

## 在 WebMCP Pilot 中使用

1. 在 Chrome 中安装 **WebMCP Pilot**。
2. 打开 **设置 → WebMCP 管理与市场**。
3. 点击 **刷新市场** 从本仓库同步 `registry.json`（支持自动 CDN 回退），也可以订阅任意自定义的 `registry.json` 仓库地址。
4. 启用所需网站的 Recipe，或直接在侧边栏中粘贴 / 让 AI 生成 JSON Recipe 并一键导入。

## 贡献新的 Recipe

1. 参考 [spec/RECIPE_SPEC.md](spec/RECIPE_SPEC.md) 与 [spec/recipe.schema.json](spec/recipe.schema.json) 创建 `recipes/<domain>/recipe.json`。
2. 在本地运行校验脚本并重新生成 `registry.json`：
   ```bash
   node scripts/build-registry.mjs
   ```
3. 提交 Pull Request！

## 开源协议

MIT
