# 贡献指南

感谢你愿意改进“钟毓字帖生成器”。本仓库主要维护桌面应用本身（Electron 41 + electron-vite + 原生 JavaScript），提交前请先读完本页。

## 开发环境

- Node.js **20 及以上**（CI 使用 22）
- 依赖以 `package-lock.json` 为准，请使用 `npm ci` 安装，不要提交 `node_modules`
- 推荐 Linux / macOS / Windows 三平台均可开发；打包产物需在对应平台构建

```bash
npm ci
npm run dev      # 启动开发环境（热更新）
```

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 开发模式启动应用 |
| `npm run build` | 构建主进程 / preload / 渲染层到 `out/` |
| `npm test` | 运行单元测试（`node:test`，覆盖格式归一、排版引擎、pickle 兼容、更新探测） |
| `npm run lint` | ESLint 检查（flat config） |
| `npm run format` / `npm run format:check` | Prettier 格式化 / 校验 |
| `npm run licenses` | 重新生成 `resources/THIRD_PARTY_NOTICES.txt` |
| `npm run pack` / `npm run dist` | 本地打包（不发布 / 发布） |

提交前请至少跑通：

```bash
npm test && npm run lint && npm run format:check
```

## 代码结构

```
src/main/        主进程：窗口、菜单、打印/PDF、OCR、更新
src/preload/     IPC 桥接，只暴露具名方法
src/renderer/    页面与渲染逻辑：界面、排版引擎（en / cn）、弹窗、预览
src/shared/      跨进程共享：国际化词条、版本号、字段取值范围
tests/           node:test 单元测试与 pickle 样本
```

几条约定：

- 排版数值范围（字号、字间距、偏移）统一取自 `src/shared/field-ranges.js`，不要在界面或引擎里另写一份；
- 工程文件里的枚举值（线格类型、生成模式、字体名）是落盘令牌，**不得翻译**；
- 渲染进程不得直接使用 Node 能力，需要文件或系统能力时通过 `preload` 的具名方法走主进程；
- 注释解释“为什么”，不复述代码在做什么。

## 分支说明

仓库长期维护两条分支，GitHub、GitCode、Gitee 三处保持同名同步：

| 分支 | 用途 | 规则 |
| --- | --- | --- |
| `main` | 稳定分支，对应已发布的版本 | 只接受发版提交与紧急修复；打 tag 一律基于 `main` |
| `dev` | 日常开发分支 | 功能、重构、依赖升级先合入 `dev`，验证通过后再合并到 `main` |

工作流：

1. 从 `dev` 切出功能分支（如 `fix/print-preview`），完成后合回 `dev`；
2. `dev` 上自测通过（`npm test` / `npm run lint` / `npm run format:check` / `npm run build`）后，再合并到 `main`；
3. 发布时先改版本号并提交到 `main`，再打与版本号一致的 tag（如 `3.0.2`，不加 `v` 前缀），三条分支历史以 `main` 为准；
4. 仅涉及文档的小改动（README、UPGRADE 等）允许同时提交到 `main` 与 `dev`，其余改动请走上面的流程。

注意：

- 不要直接向 `main` 推送功能代码，也不要在 `dev` 上打发布 tag；
- 三条分支都已开启保护或按约定维护，禁止强制推送覆盖历史；
- CI 在推送 `main` 时运行，新增 tag 才触发多平台发版构建。

## 提交规范

- 一个提交只做一件事，标题用中文一句话说明改动（如“修复打印预览长文档内存占用”）；
- 提交信息不写无意义前缀堆砌，正文可补充影响面与验证方式；
- 不要提交 `out/`、`dist/`、`tmp/`、日志、编辑器临时文件；
- 新增或修改逻辑请同时补测试；仅改文案或注释可不加。

## 测试要求

- 单元测试放在 `tests/`，使用 Node 内置 `node:test`，新增测试文件需加入 `package.json` 的 `test` 脚本；
- 涉及排版引擎的改动，请覆盖“跨页不丢字”“行计划与页数一致”两类断言；
- 涉及旧工程兼容（`.zyecb` / `.zyzcb`）的改动，请补对应的 pickle 协议样本。

## 发版流程

1. 更新 `package.json` 的 `version`、`README` / `README_EN` 版本号与 `UPGRADE.md` 变更说明；
2. 提交并推送 `main`，在提交上打 `x.y.z` 标签并推送，GitHub Actions 会构建三平台产物并创建 GitHub Release；
3. 需要在 GitCode 同步时，本地执行 `npm run publish:gitcode`（需 `GITCODE_TOKEN`、`GITCODE_TAG`、`DIST_DIR`）；
4. Gitee 仓库不托管安装包，只在 Release 说明中列出 GitHub / GitCode 的下载地址。

## 工程标识说明

`package.json` 的 `name`（`zhy-en-copybook-electron`）与 `appId`（`cn.tzzhy.englishcopybook`）是历史标识，改动会导致用户配置目录与自动更新链路断裂，**请保持不变**；产品对外名称是“钟毓字帖生成器”。

## 安全问题

请勿在公开 Issue 中披露漏洞，报告方式见 [SECURITY.md](SECURITY.md)。
