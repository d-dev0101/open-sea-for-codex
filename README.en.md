<div align="center">

<img src="assets/icon.png" width="72" height="72" alt="Open Sea" />

# 🌊 Open Sea for Codex

**A real-time ocean or your favorite Mac video wallpaper behind Codex.**

[简体中文](README.md) · **English** · [🌊 Live preview](https://d-dev0101.github.io/open-sea-for-codex/?lang=en) · [📖 Installation](docs/INSTALL.en.md) · [💬 Feedback](https://github.com/d-dev0101/open-sea-for-codex/issues)

[🍎 Mac · Apple silicon · DMG](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-arm64.dmg)　 [🍎 Mac · Intel · DMG](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-x64.dmg)　 [🪟 Windows x64 · EXE (experimental)](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-win-x64.exe)

[![A moving ocean behind a sample Codex desktop workspace](docs/media/codex-ocean.webp)](https://d-dev0101.github.io/open-sea-for-codex/?lang=en)

<sub>Live ocean renderer with a mock workspace. All conversations are fictional.</sub>

<p>
  <a href="https://github.com/d-dev0101/open-sea-for-codex/releases"><img src="https://img.shields.io/badge/release-v0.2.0--beta.1-3b8b8c" alt="Beta release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-PolyForm_Noncommercial-617b82" alt="PolyForm Noncommercial" /></a>
  <a href="https://github.com/d-dev0101/open-sea-for-codex/actions/workflows/ci.yml"><img src="https://github.com/d-dev0101/open-sea-for-codex/actions/workflows/ci.yml/badge.svg" alt="Automated checks" /></a>
</p>

Noncommercial use is free · Commercial use requires a separate license. [Scope and terms](docs/COMMERCIAL-LICENSE.md).

</div>

Open Sea is a desktop companion for the official Codex app. Download it below. No terminal or npm account needed.

## 🍎 Use a Mac video wallpaper in Codex

> **Beta 2 preview · Mac and Windows**　Use **+ Mac wallpapers** to import local MOV or MP4 files in batches. Windows can also import a system wallpaper exported on Mac. [Transfer instructions](docs/MAC-BETA-2.md#english)

**For Beta 1**

Already downloaded a video wallpaper in macOS? Open **Mac dynamic wallpapers** in Open Sea and select it. If connected, Codex applies it as soon as it’s ready. Otherwise click **Launch Codex with skin**.

Need a wallpaper? Click **Download in Settings ↗**, download one in macOS, then return to Open Sea. The list refreshes automatically.

![Select a downloaded video in the Mac wallpaper library and see it play behind Codex](docs/media/mac-wallpaper.webp)

<sub>Illustration with an original animation and sample workspace. Apple videos stay on your Mac.</sub>

First use prepares a local playback copy. Reuse it from cache next time. [Wallpaper guide](docs/INSTALL.en.md#use-mac-dynamic-wallpapers)

## 🚀 Start in three steps

**First:** install and open the [official Codex desktop app](https://openai.com/codex/).

> **Mac preview** · Downloads and instructions below are for Beta 1. If your panel says **Apply to Codex**, see [Beta 2 and Mac live wallpapers](docs/MAC-BETA-2.md#english).

### 1️⃣ Choose your download

Choose a package for your computer. [Release notes and checksums →](https://github.com/d-dev0101/open-sea-for-codex/releases/tag/v0.2.0-beta.1)

| Computer | Direct download | Current validation |
| --- | --- | --- |
| 🍎 Mac · Apple silicon | [DMG](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-arm64.dmg) · [ZIP](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-arm64.zip) | Local companion tested in Electron, see [test scope](docs/VALIDATION.md) |
| 🍎 Mac · Intel | [DMG](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-x64.dmg) · [ZIP](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-x64.zip) | Architecture builds and signature checks; no completed manual Intel Mac test |
| 🪟 Windows · x64 | [EXE](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-win-x64.exe) | **Experimental:** builds and automated checks, without native Windows manual validation |

On Mac, check **Apple menu → About This Mac** if unsure. Choose only files attached to that release. GitHub's **Source code** downloads are not application installers.

### 2️⃣ Install and open Open Sea

- **Mac:** open the `.dmg` and drag **Open Sea for Codex** into Applications. For `.zip`, extract it first.
- **Windows:** run the `.exe` installer, then open **Open Sea for Codex** from the Start menu.

The panel defaults to Chinese; click **EN** for English. See the [installation guide](docs/INSTALL.en.md) for opening prompts. Mac packages use ad-hoc signatures without Developer ID signing or notarization; Windows packages have no publisher signature.

### 3️⃣ Click “Launch Codex with skin”

Keep the default Ocean, or choose a background in the preview first. If the new Codex window shows a sign-in page, sign in and wait for its main interface.

💡 Reopen the panel through the **macOS menu bar / Windows system tray**. Closing its window only hides it.

## ✨ Your workspace, your view

| Feature | What you can do |
| --- | --- |
| 🌊 **Real-time ocean** | Adjust wave motion, daylight and sunset; pause the animation |
| 🫧 **Adjustable glass** | Set opacity from 15–90%, default 40%; lower values reveal more background |
| 🎛️ **Live layout preview** | See an illustrative 16:10 sidebar, workspace and rounded composer respond to changes |
| 🖼️ **Your own scenery** | Import local images or videos, or choose the Aurora, Dunes and Coast still-image presets |
| 🍎 **Downloaded Mac wallpapers** | Find local system videos; open Wallpaper settings to download more, then return to choose one |
| 📍 **Quick access** | Switch backgrounds, pause and restore from the menu bar or tray; Chinese and English controls |

### 🎞️ One workspace, four scenes

![Switch from the ocean to Aurora, Dunes and Coast, then return to the live ocean](docs/media/studio-scenes.webp)

The ocean is rendered live. Aurora, Dunes and Coast are still images. **Reset** restores the current scene’s sliders without replacing your wallpaper. All demos use sample conversations.

<details>
<summary>🌊 Original ocean animations and HD video</summary>

![Slide from daylight into sunset and compare the wallpaper with the Codex layout](docs/media/studio-light.webp)

**Change the light. Check the text.** Switch between **Wallpaper** and **Codex** to see the same live scene on its own or behind a sample workspace. Adjust glass opacity until you can comfortably read the sidebar.

[Full-size preview](docs/media/studio.png) · [How we recorded it](docs/media/README.md) · [Compatibility notes](docs/VALIDATION.md)

![Ocean · 实时海面](docs/media/hero-dark.gif)

![Controls · 调节波浪与光线](docs/media/controls-demo.gif)

[▶ Ocean HD · 海洋](docs/media/hero-dark.mp4) · [▶ Controls HD · 调节](docs/media/controls-demo.mp4)

</details>

Images: PNG, JPEG and WebP, up to 10 MiB. Videos: MOV, MP4, M4V and WebM, up to 2 GiB, looping silently. Manually imported video playback depends on system codec support.

## 🔄 Updating and restoring

<details>
<summary><strong>How do I update an existing installation?</strong></summary>

Choose **Quit Open Sea** from the menu bar / tray and wait for the icon to disappear → install and open the new version → click **Launch Codex with skin**.

Closing the panel leaves the old controller running. Keep the application data folder to retain settings and imported local media. [Update steps](docs/INSTALL.en.md#update-an-existing-installation)

</details>

<details>
<summary><strong>Why might Codex ask me to sign in again?</strong></summary>

Beta 1 starts a managed official Codex instance with a separate browser profile. First sign-in may be required. Normal launches inherit `CODEX_HOME`, or use Codex's default when unset; **a separate browser profile does not isolate conversation storage**.

“Controller ready” means the panel is available. A working preview does not establish a Codex connection. Check the actual main window and panel status. [Status guide](docs/INSTALL.en.md#read-the-status)

</details>

<details>
<summary><strong>How do I restore Codex? Does Open Sea modify the official app?</strong></summary>

Click **Restore original** to remove the background and styles. Open Sea applies the skin through a verified local loopback CDP connection, without modifying the official application package or Content Security Policy (CSP).

**Quit Open Sea** exits the controller and attempts bounded cleanup; it does not quit Codex. To close the debugging port, quit **the Codex instance launched by Open Sea**, then open Codex normally. CDP can operate the page; loopback binding is not authentication against other local processes. [Privacy and security](docs/SECURITY.md)

</details>

## 🧪 Compatibility and feedback

This is an independent community beta with no affiliation to OpenAI or Apple. We checked the installed Mac ChatGPT / Codex app `26.1215.41732` and tested the workspace background and theme changes in controlled layouts. The earlier live ocean and title bar checks used `26.1021.31345`. Full native verification of the new client remains open.

Please report issues with your OS, processor architecture, Codex / Open Sea versions and error message in **[Issues](https://github.com/d-dev0101/open-sea-for-codex/issues)**. Remove account details, private conversations and personal paths from screenshots.

📚 [Install and use](docs/INSTALL.en.md) · [Validation record](docs/VALIDATION.md) · [Privacy and security](docs/SECURITY.md)

<details>
<summary><strong>🛠️ Run from source</strong></summary>

Use Node.js 22+. Mac source builds also require Xcode Command Line Tools with Swift and the macOS SDK. Packaged applications do not require these developer tools.

Inside the cloned repository:

```sh
npm ci
npm start
```

Run tests with `npm test`; build packages supported by your environment with `npm run package`. A successful build is not native platform validation.

</details>

## 🙏 Credits

Included notices retain the third-party MIT licenses for [Open Sea Skin](licenses/open-sea-MIT.txt) and [Three.js](licenses/three-MIT.txt). [Codex Dream Skin](https://github.com/Fei-Away/Codex-Dream-Skin) informed client detection and lifecycle design; this companion implements its own approach and preserves the [reference notice](licenses/reference-MIT.txt). Buttons take visual inspiration from [solid-glass](https://github.com/deeplethe/solid-glass); no CSS or code was copied from it.

## 📄 License

This project is **source available and free for noncommercial use** under [PolyForm Noncommercial 1.0.0](LICENSE). It is not OSI-defined open source.

**Except for purposes expressly permitted by LICENSE and statutory rights, commercial use requires a separate prior written license**, including internal commercial business use, paid derivatives, resale and commercial bundling. Read the [commercial licensing guide](docs/COMMERCIAL-LICENSE.md). You can express interest through a [commercial license request](https://github.com/d-dev0101/open-sea-for-codex/issues/new?template=commercial_license.yml); do not put private contact details, contracts or other sensitive information in public issues.

Third-party MIT components keep their original licenses. See [Third-party notices](THIRD_PARTY_NOTICES.md) for their scope.
