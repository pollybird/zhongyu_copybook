<p align="center">
  <a href="https://github.com/pollybird/zhongyu_copybook/releases/latest"><img src="https://img.shields.io/github/v/release/pollybird/zhongyu_copybook?label=release&color=2ea44f" alt="release"></a>
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-1f6feb" alt="platform">
  <img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="license">
  <a href="https://github.com/pollybird/zhongyu_copybook/releases"><img src="https://img.shields.io/github/downloads/pollybird/zhongyu_copybook/total?color=orange" alt="downloads"></a>
</p>

# 钟毓字帖生成器

**把文字排成 A4 字帖的桌面软件：输入内容、选好字体和格子，立刻预览，直接打印或导出 PDF。**

中英文两种字帖在同一个程序里，右上角一键切换。当前版本 **3.0.2** · [English](README_EN.md) · 官网 <https://www.tzzhy.cn/>

## 下载安装

到 **Release 页面**下载对应系统的安装包即可，Windows 与 Linux 双击安装，macOS 拖进“应用程序”。国内访问 GitHub 较慢时，请优先使用 GitCode：

| 系统 | GitHub 下载 | GitCode 下载 | 文件名 |
| --- | --- | --- | --- |
| Windows 10/11（64 位） | [最新版](https://github.com/pollybird/zhongyu_copybook/releases/latest) | [最新版](https://gitcode.com/pollybird/zhongyu_copybook/releases) | `zhy-en-copybook-electron-3.0.2-setup.exe` |
| macOS（Apple 芯片 M1/M2/M3…） | 同上 | 同上 | `zhy-en-copybook-electron-3.0.2-arm64.dmg` |
| macOS（Intel 芯片） | 同上 | 同上 | `zhy-en-copybook-electron-3.0.2-x64.dmg` |
| Linux（64 位） | 同上 | 同上 | `.x86_64.AppImage` / `.amd64.deb` / `.x86_64.rpm` |
| Linux（ARM64） | 同上 | 同上 | `.arm64.AppImage` / `.arm64.deb` / `.aarch64.rpm` |

- 不清楚该下哪个：Windows 一律选 `setup.exe`；Mac 看“关于本机”里的芯片，Apple 芯片选 `arm64`，Intel 选 `x64`
- 每个版本的改动说明见 [UPGRADE.md](UPGRADE.md)；Gitee 仓库只放源码，不托管安装包
- 首次运行时 Windows 可能提示“未知发布者”，点“更多信息 → 仍要运行”；macOS 需在“系统设置 → 隐私与安全性”中允许打开

## 界面预览

| 英文字帖主界面 | 中文字帖（米字格 + 描红） |
| --- | --- |
| ![英文字帖主界面](docs/screenshots/en-main.png) | ![中文字帖米字格](docs/screenshots/cn-mizige.png) |

![打印预览窗口](docs/screenshots/print-preview.png)

## 快速上手

1. **选字帖类型**：主界面右上角切换“英文字帖 / 中文字帖”，两边的设置互不影响
2. **填内容**：在左侧“输入内容”里粘贴或输入文字（也可点“截图识别”从屏幕框选文字）
3. **调样式**：挑字体、字号、线格（中文是格子）和生成模式，右侧预览会实时变化
4. **加页眉**：可添加班级、姓名、学号等自定义字段，也可显示标题和页码
5. **出成品**：`文件 → 导出 PDF` 保存文件，或 `文件 → 打印`（Ctrl+P）直接打印；想先看效果就用 `文件 → 打印预览`
6. **保存工程**：`Ctrl+S` 存成 `.zycb` 文件，下次打开继续改

> 换电脑或重装系统后，只要保留 `.zycb` 工程文件，排版参数就不会丢。

## 功能特性

- **中英文字帖合二为一**：英文衡水体与汉字字帖在同一个程序里，右上角一键切换，两套参数各自保留
- **四种生成模式**：描红、抄写、描红 + 抄写、空白字帖，按练习进度自由选择
- **中文格子齐全**：米字格、田字格、回宫格、作文纸；抄写模式自动留出练习行，页码格式与位置可调
- **英文两种线格**：四线三格、单横线
- **两款内置英文字体**：衡水钢笔体、衡水中性笔体，随安装包提供，无需另外下载
- **中文字体跟随系统**：可直接选用本机安装的手写字体（如田英章楷书），效果更接近真实字帖
- **实时预览**：A4 版面所见即所得，`PageUp` / `PageDown` 翻页
- **打印与打印预览**：不用先导出 PDF，`Ctrl+P` 直接打印；预览窗口可逐页查看、缩放
- **导出 PDF**：A4 多页，描红与格子清晰，打印和导出效果一致
- **截图识别文字**：框选屏幕上的课件、图片或网页文字，自动填入输入框，支持英文、简体中文、中英混合
- **多标签页**：同时编辑多个工程，未保存关闭时会提醒
- **配色可调**：横线 / 格子颜色与描红文字颜色都能自定义
- **离线可用**：除自动更新外全程无需联网，识别语言包已内置
- **自动检测更新**：启动后静默检查，简体中文系统优先从 GitCode 下载，其他语言从 GitHub 下载，失败自动换源

## 快捷键

| 快捷键 | 功能 |
| --- | --- |
| `Ctrl + N` | 新建工程 |
| `Ctrl + O` | 打开工程 |
| `Ctrl + S` | 保存工程 |
| `Ctrl + Shift + S` | 另存为 |
| `Ctrl + P` | 打印 |
| `Ctrl + Shift + E` | 导出 PDF |
| `PageUp` / `PageDown` | 预览翻页 |
| `Alt + F` / `Alt + E` / `Alt + H` | 打开文件 / 编辑 / 帮助菜单 |

> macOS 上把 `Ctrl` 换成 `Command`。

## 字体说明

**英文字体（软件内置）**

- 自带两款自制字体：**衡水钢笔体**、**衡水中性笔体**，在侧边栏“字体”下拉框切换，随工程一起保存
- 两款字体以 MIT 许可随软件分发，许可全文见 [`LICENSE.txt`](src/renderer/src/assets/fonts/LICENSE.txt)；也单独开源在 GitHub <https://github.com/pollybird/Hengshui_Fonts>
- 覆盖英文可见字符；页码等中文内容由系统字体回退显示

**中文字体（使用系统字体）**

- 默认使用系统“楷体”；系统没有楷体时会回退到其他中文字体
- 因版权原因，本软件**不内置、不分发任何中文字体**
- 想要更好的字帖效果，建议自行安装手写风格字体，例如 **田英章硬笔楷书**、**田英章硬笔行书**、**方正硬笔楷书**；装好后在侧边栏“字体”下拉框即可选到

## 常见问题

**中文显示成方块，或者不是我选的字体？**
系统缺少该中文字体。请先安装字体（见上一节），再重新打开下拉框选择。

**Windows 提示“Windows 已保护你的电脑”？**
安装包未购买代码签名证书，属正常现象。点“更多信息 → 仍要运行”即可。

**macOS 提示“无法打开，因为无法验证开发者”？**
打开“系统设置 → 隐私与安全性”，在页面下方点“仍要打开”；或右键应用图标选择“打开”。

**自动更新检查失败、下载很慢？**
直接到“下载安装”里的 Release 页面手动下载新版本，覆盖安装即可，工程文件与设置都会保留。

**旧版本的工程文件还能打开吗？**
可以。旧的 `.zyecb`（英文）与 `.zyzcb`（中文）都能直接打开，保存时会转成新的 `.zycb`。注意新格式无法被 2.x 旧程序打开，需要保留旧版时请自行备份。

**打印出来比预览淡，或四周有白边？**
在打印对话框里把“缩放”选为 100% / 实际大小，关闭“适合页面”或“缩放以适合纸张”，并确认纸张为 A4。

**软件需要联网吗？会收费吗？**
除自动更新外完全离线运行，识别语言包已内置；软件免费使用。

**安装包文件名里的 `englishcopybook` 是什么？**
这是早期版本沿用的工程标识，只影响安装包命名与配置目录，与功能无关，升级时请保持原样安装。

**卸载后我的工程文件会丢吗？**
不会。`.zycb` 工程保存在你自己选择的位置，卸载程序不会删除它们。

## 开发者指南

面向需要自行构建或二次开发的用户，日常使用无需阅读。

```bash
# 安装依赖（国内网络建议用镜像）
npm install --registry=https://registry.npmmirror.com
# Electron 下载慢时可加：export ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/

npm run dev            # 开发模式（热更新）
npm run build          # 构建到 out/
npm test               # 单元测试（Node 内置 test runner，41 项）
npm run lint           # ESLint
npm run format:check   # Prettier 校验
npm run dist           # 打包当前平台安装包到 dist/
npm run licenses       # 重新生成第三方许可清单
```

- 环境要求：Node.js 20 及以上（推荐 22 LTS）
- 技术栈：Electron 41 + electron-vite 3 + Vite 6，原生 JavaScript 与 Canvas 2D 渲染；`electron-updater` 双源自动更新；`tesseract.js` 离线 OCR；`electron-builder` 打包（Windows NSIS、Linux AppImage/deb/rpm、macOS dmg）
- 目录结构：

  ```text
  src/main/       主进程：窗口、菜单、打印/PDF、OCR、更新
  src/preload/    IPC 桥接，只暴露具名方法
  src/renderer/   界面、排版引擎（en / cn）、预览与截图选区
  src/shared/     国际化词条、版本号、字段取值范围
  tests/          单元测试与 pickle 样本
  ```

- 发版：改 `package.json` 版本号 → 提交 → 打同名 tag（如 `3.0.2`，不加 `v`）并推送，GitHub Actions 自动三平台构建并发布 GitHub Release；GitCode 用 `DIST_DIR=<目录> npm run publish:gitcode` 同步
- 约定与流程细节见 [CONTRIBUTING.md](CONTRIBUTING.md)，安全问题见 [SECURITY.md](SECURITY.md)，逐版变更见 [UPGRADE.md](UPGRADE.md)
- 工程标识：`package.json` 的 `name`（`zhy-en-copybook-electron`）与 `appId`（`cn.tzzhy.englishcopybook`）为历史沿用，改动会中断用户数据目录与自动更新链路，请勿修改

## 许可证

[Apache-2.0](resources/copyright.txt) · 版权所有 (c) 2026 泰州姜堰钟毓信息技术有限公司
