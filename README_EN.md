<p align="center">
  <a href="https://github.com/pollybird/zhongyu_copybook/releases/latest"><img src="https://img.shields.io/github/v/release/pollybird/zhongyu_copybook?label=release&color=2ea44f" alt="release"></a>
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-1f6feb" alt="platform">
  <img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="license">
  <a href="https://github.com/pollybird/zhongyu_copybook/releases"><img src="https://img.shields.io/github/downloads/pollybird/zhongyu_copybook/total?color=orange" alt="downloads"></a>
</p>

# Zhongyu Copybook Generator

**A desktop app that turns text into printable A4 copybooks: type or paste the content, pick a font and grid, preview instantly, then print or export a PDF.**

English and Chinese copybooks live in one program — switch with one click at the top right. Current version **3.0.2** · [中文](README.md) · Website <https://www.tzzhy.cn/>

## Download

Get the installer for your system from the **Releases** page — Windows and Linux installers run on double-click, on macOS drag the app into Applications. If GitHub is slow in your region, use GitCode:

| System | GitHub | GitCode | File name |
| --- | --- | --- | --- |
| Windows 10/11 (64-bit) | [Latest](https://github.com/pollybird/zhongyu_copybook/releases/latest) | [Latest](https://gitcode.com/pollybird/zhongyu_copybook/releases) | `zhy-en-copybook-electron-3.0.2-setup.exe` |
| macOS (Apple silicon M1/M2/M3…) | same | same | `zhy-en-copybook-electron-3.0.2-arm64.dmg` |
| macOS (Intel) | same | same | `zhy-en-copybook-electron-3.0.2-x64.dmg` |
| Linux (64-bit) | same | same | `.x86_64.AppImage` / `.amd64.deb` / `.x86_64.rpm` |
| Linux (ARM64) | same | same | `.arm64.AppImage` / `.arm64.deb` / `.aarch64.rpm` |

- Not sure which file: on Windows always take `setup.exe`; on a Mac check the chip in  → About This Mac — Apple silicon needs `arm64`, Intel needs `x64`
- Per-version changes are listed in [UPGRADE.md](UPGRADE.md); the Gitee repository hosts source code only and no installers
- On first launch Windows may show "Unknown publisher" (choose More info → Run anyway); macOS asks you to allow the app under System Settings → Privacy & Security

## Screenshots

| English copybook | Chinese copybook (Mi grid + tracing) |
| --- | --- |
| ![English copybook](docs/screenshots/en-main.png) | ![Chinese copybook](docs/screenshots/cn-mizige.png) |

![Print preview](docs/screenshots/print-preview.png)

## Quick start

1. **Pick a copybook type** — switch between English and Chinese at the top right; each side keeps its own settings
2. **Fill in the content** — type or paste into the text box on the left, or use **Screen OCR** to capture text from the screen
3. **Tune the style** — choose font, size, line style (grids for Chinese) and generation mode; the preview updates live
4. **Add a header** — up to three custom fields such as Class, Name, No., plus title and page numbers
5. **Produce the result** — `File → Export PDF` to save a file, or `File → Print` (Ctrl+P) to print directly; `File → Print Preview` lets you check first
6. **Save the project** — `Ctrl+S` writes a `.zycb` file so you can continue later

> Keep the `.zycb` project file and your layout settings survive a reinstall or a new machine.

## Features

- **English and Chinese in one app** — Hengshui English copybooks and Chinese character sheets, switched at the top right with independent settings
- **Four generation modes** — trace, copy, trace + copy, blank copybook
- **All common Chinese grids** — Mi, Tian, Hui Gong grids and essay paper; copy mode leaves practice rows automatically; page-number format and position configurable
- **Two English line styles** — four-line grid and single line
- **Two built-in English fonts** — Hengshui Fountain Pen and Hengshui Gel Pen, shipped with the installer
- **System fonts for Chinese** — pick any handwriting font installed on your machine (e.g. Tian Yingzhang Kaishu) for a more authentic look
- **Live preview** — true-to-print A4 pages, `PageUp` / `PageDown` to flip pages
- **Print & print preview** — `Ctrl+P` prints right away; the preview window supports per-page inspection and zoom
- **PDF export** — multi-page A4 with crisp tracing and grids, identical to the printed output
- **Screen OCR** — drag a box over a slide, image or web page and the text lands in the input box (English, Simplified Chinese, or both)
- **Multiple tabs** — edit several projects at once, with a reminder before closing unsaved ones
- **Custom colours** — grid/line colour and tracing text colour are adjustable
- **Works offline** — no network needed except for update checks; OCR language data is bundled
- **Automatic updates** — silent check at startup; Simplified Chinese systems download from GitCode, others from GitHub, with automatic fallback

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl + N` | New project |
| `Ctrl + O` | Open project |
| `Ctrl + S` | Save project |
| `Ctrl + Shift + S` | Save as |
| `Ctrl + P` | Print |
| `Ctrl + Shift + E` | Export PDF |
| `PageUp` / `PageDown` | Flip preview pages |
| `Alt + F` / `Alt + E` / `Alt + H` | File / Edit / Help menu |

> On macOS, use `Command` instead of `Ctrl`.

## Fonts

**English fonts (bundled)**

- Two self-made fonts: **Hengshui Fountain Pen** and **Hengshui Gel Pen**, switched from the sidebar and saved with the project
- Both are distributed under the MIT licence ([`LICENSE.txt`](src/renderer/src/assets/fonts/LICENSE.txt)) and also released at GitHub <https://github.com/pollybird/Hengshui_Fonts>
- They cover visible ASCII; Chinese characters in page numbers fall back to a system font

**Chinese fonts (system fonts)**

- The default is the system **Kai** font; if it is missing, another Chinese font is used instead
- For copyright reasons the app **bundles and distributes no Chinese font at all**
- For better copybooks, install a handwriting font such as **Tian Yingzhang Kaishu**, **Tian Yingzhang Xingshu** or **FangZheng Kaishu** — it then appears in the sidebar font list

## FAQ

**Chinese text shows as squares, or my chosen font is not used?**
The font is missing on your system. Install it (see the section above) and pick it again from the drop-down.

**Windows says "Windows protected your PC"?**
The installer is not code-signed, which is expected. Choose More info → Run anyway.

**macOS says the app cannot be opened because the developer cannot be verified?**
Open System Settings → Privacy & Security, then click Open Anyway at the bottom; or right-click the app icon and choose Open.

**Update checks fail or downloads are slow?**
Download the new version manually from the Releases page and install over the old one — projects and settings are kept.

**Can I open projects from older versions?**
Yes. Old `.zyecb` (English) and `.zyzcb` (Chinese) projects open directly and are saved as the new `.zycb`. Note that 2.x cannot open the new format, so keep a backup if you still need the old app.

**Printouts are lighter than the preview, or have white margins?**
In the print dialog set scaling to 100% / Actual size, turn off "Fit to page", and make sure the paper size is A4.

**Does it need the internet? Does it cost anything?**
It runs fully offline except for update checks and the OCR language data is bundled. The app is free to use.

**What is `englishcopybook` in the installer name?**
A legacy identifier that only affects the package name and the settings folder. It has no functional meaning — keep it as is when installing.

**Will uninstalling delete my projects?**
No. `.zycb` projects live wherever you saved them and are never touched by the uninstaller.

## For developers

Only needed if you want to build or modify the app yourself.

```bash
# Install dependencies (use a mirror if needed)
npm install --registry=https://registry.npmmirror.com
# If Electron downloads slowly: export ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/

npm run dev            # dev mode with hot reload
npm run build          # build into out/
npm test               # unit tests (Node built-in runner, 41 cases)
npm run lint           # ESLint
npm run format:check   # Prettier check
npm run dist           # package installers for the current platform into dist/
npm run licenses       # regenerate third-party licence notices
```

- Requires Node.js 20 or newer (22 LTS recommended)
- Stack: Electron 41 + electron-vite 3 + Vite 6, plain JavaScript and Canvas 2D; `electron-updater` with dual sources; `tesseract.js` offline OCR; `electron-builder` (Windows NSIS, Linux AppImage/deb/rpm, macOS dmg)
- Layout:

  ```text
  src/main/       main process: windows, menus, printing/PDF, OCR, updates
  src/preload/    IPC bridge exposing named methods only
  src/renderer/   UI, layout engines (en / cn), preview and screenshot selection
  src/shared/     i18n strings, version, field ranges
  tests/          unit tests and pickle fixtures
  ```

- Releasing: bump `package.json`, commit, then push a matching tag (e.g. `3.0.2`, no `v` prefix) — GitHub Actions builds all three platforms and publishes the GitHub Release; mirror to GitCode with `DIST_DIR=<dir> npm run publish:gitcode`
- Conventions are in [CONTRIBUTING.md](CONTRIBUTING.md), security reports in [SECURITY.md](SECURITY.md), version history in [UPGRADE.md](UPGRADE.md)
- Package identifiers: `name` (`zhy-en-copybook-electron`) and `appId` (`cn.tzzhy.englishcopybook`) in `package.json` are legacy values; changing them breaks the user-data folder and the auto-update chain, so leave them alone

## License

[Apache-2.0](resources/copyright.txt) · Copyright (c) 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.
