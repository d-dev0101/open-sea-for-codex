<div align="center">

<img src="assets/icon.png" width="72" height="72" alt="Open Sea" />

# 🌊 Open Sea for Codex

**给 Codex 换上实时海洋，或直接用 Mac 下载好的动态壁纸。**

**简体中文** · [English](README.en.md) · [🌊 官网在线体验](https://d-dev0101.github.io/open-sea-for-codex/) · [📖 安装指南](docs/INSTALL.zh.md) · [💬 问题与建议](https://github.com/d-dev0101/open-sea-for-codex/issues)

[🍎 Mac · M 系列 · DMG](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-arm64.dmg)　 [🍎 Mac · Intel · DMG](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-x64.dmg)　 [🪟 Windows x64 · EXE 实验版](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-win-x64.exe)

[![Codex 桌面效果演示，海浪在侧栏和输入框后流动，光线从白昼转向落日](docs/media/codex-ocean.webp)](https://d-dev0101.github.io/open-sea-for-codex/)

<sub>动图使用真实海洋渲染器和模拟的 Codex 工作区，所有会话均为虚构。</sub>

<p>
  <a href="https://github.com/d-dev0101/open-sea-for-codex/releases"><img src="https://img.shields.io/badge/release-v0.2.0--beta.1-3b8b8c" alt="Beta release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-PolyForm_Noncommercial-617b82" alt="PolyForm Noncommercial" /></a>
  <a href="https://github.com/d-dev0101/open-sea-for-codex/actions/workflows/ci.yml"><img src="https://github.com/d-dev0101/open-sea-for-codex/actions/workflows/ci.yml/badge.svg" alt="Automated checks" /></a>
</p>

非商业用途免费 · 商业用途需单独授权。[许可范围与说明](docs/COMMERCIAL-LICENSE.md)。

</div>

Open Sea 是搭配官方 Codex 桌面客户端使用的独立应用。**下载安装包即可，无需终端或 npm 账号。**

## 🍎 把 Mac 动态壁纸用作 Codex 背景

> **Beta 2 测试版 · Mac 和 Windows**　点「导入 Mac 壁纸」可多选本地 MOV 或 MP4。Windows 也能使用从 Mac 导出的 MP4。[查看跨平台导入教程](docs/MAC-BETA-2.md)

**以下是 Beta 1 的用法。**

**已经下载过？** 在 Open Sea 点「Mac 动态壁纸」，选中列表里的视频。已连接的 Codex 会在准备好后自动换上背景。还没连接就点「启动带皮肤的 Codex」。

**还没下载？** 点「去系统下载 ↗」，在 macOS「墙纸」里下载喜欢的视频，回到 Open Sea 后列表会自动刷新。

![在 Mac 动态壁纸列表选中本地视频，随后在 Codex 工作区看到动态极光背景](docs/media/mac-wallpaper.webp)

<sub>流程示意使用自制极光视频和模拟工作区。Apple 壁纸保存在你的 Mac 上，不随项目分发。</sub>

首次使用会在本机准备播放副本，下次可复用缓存。[查看支持范围和转换说明](docs/INSTALL.zh.md#使用-mac-动态壁纸)

## 🚀 三步开始

**先准备好：** 安装并正常打开[官方 Codex 桌面客户端](https://openai.com/codex/)。

> **Mac 测试版** · 下方安装包和步骤适用于 Beta 1。若面板显示「应用到原 Codex」，请看 [Beta 2 原客户端换肤与 Mac 动态壁纸](docs/MAC-BETA-2.md)。

### 1️⃣ 下载适合你电脑的版本

按电脑类型选择安装包。[发行说明与校验值 →](https://github.com/d-dev0101/open-sea-for-codex/releases/tag/v0.2.0-beta.1)

| 你的电脑 | 直接下载 | 当前验证范围 |
| --- | --- | --- |
| 🍎 Mac · Apple 芯片（M 系列） | [DMG](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-arm64.dmg) · [ZIP](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-arm64.zip) | 已实测独立控制端，详见[验证范围](docs/VALIDATION.md) |
| 🍎 Mac · Intel | [DMG](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-x64.dmg) · [ZIP](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-mac-x64.zip) | 已有架构构建与签名检查；尚未完成 Intel Mac 手动验证 |
| 🪟 Windows · x64 | [EXE](https://github.com/d-dev0101/open-sea-for-codex/releases/download/v0.2.0-beta.1/Open-Sea-0.2.0-beta.1-win-x64.exe) | **实验性**：已有构建与自动化检查，尚未完成原生 Windows 手动验证 |

不确定 Mac 芯片？点 **苹果菜单 → 关于本机**。只选择 Release 实际提供的文件；GitHub 的 `Source code` 是源码，不是安装包。

### 2️⃣ 安装并打开 Open Sea

- **Mac**：打开 `.dmg`，把 **Open Sea for Codex** 拖进“应用程序”；若下载 `.zip`，先解压再移入。
- **Windows**：运行 `.exe` 安装向导，再从开始菜单打开 **Open Sea for Codex**。

首次打开的系统提示与处理方式见[安装指南](docs/INSTALL.zh.md)。Mac 包采用 ad-hoc 签名，尚无 Apple 开发者签名或公证；Windows 包尚无发布者签名。

### 3️⃣ 点击「启动带皮肤的 Codex」

保持默认“海洋”，或先在预览中选好背景，再点击启动。新 Codex 窗口如出现登录页，完成登录并等待主界面即可。

💡 日常从 **Mac 菜单栏 / Windows 系统托盘** 点 Open Sea 图标，就能重新打开设置。关闭面板只会隐藏窗口。

## ✨ 让工作区更像你

| 功能 | 可以做什么 |
| --- | --- |
| 🌊 **实时海洋** | 调节波浪起伏、日光和夕阳；动画可暂停 |
| 🫧 **玻璃不透明度** | 15–90% 连续可调，默认 40%；数值越小，背景越清晰 |
| 🎛️ **即时布局预览** | 用 16:10 的示例侧栏、工作区与圆角输入框，查看换肤后的整体感觉 |
| 🖼️ **自己的风景** | 导入图片或本地视频，也可选择极光、沙丘、海岸三张静态预设 |
| 🍎 **本机 Mac 动态壁纸** | 发现已下载的系统视频；从面板打开系统墙纸设置，下载后回来选择 |
| 📍 **随手调节** | 菜单栏 / 托盘切换背景、暂停、恢复原界面；中文默认，可切英文 |

### 🎞️ 在同一个工作区里，试试四种风景

![从实时海洋切换到极光、沙丘、海岸，再回到海洋](docs/media/studio-scenes.webp)

海洋实时渲染，极光、沙丘和海岸是静态壁纸。点「重置」只会恢复当前壁纸的调节参数，保留你选的背景。所有演示都使用模拟工作区。

<details>
<summary>🌊 展开查看原版海洋动图和高清视频</summary>

![拖动日光滑块，从午后切到落日，再切回 Codex 看玻璃效果](docs/media/studio-light.webp)

**先看海，再看字。** 点顶部「壁纸」看完整海面，拖动「日光明暗」试试落日。切回「Codex」，看侧栏和输入框里的字是否清晰，再微调玻璃不透明度。

[查看大图](docs/media/studio.png) · [演示如何录制](docs/media/README.md) · [兼容性记录](docs/VALIDATION.md)

![Ocean · 实时海面](docs/media/hero-dark.gif)

![Controls · 调节波浪与光线](docs/media/controls-demo.gif)

[▶ Ocean HD · 海洋](docs/media/hero-dark.mp4) · [▶ Controls HD · 调节](docs/media/controls-demo.mp4)

</details>

图片支持 PNG、JPEG、WebP（最大 10 MiB）；视频支持 MOV、MP4、M4V、WebM（最大 2 GiB），静音循环播放。手动导入视频能否播放，还取决于系统与编码格式。

## 🔄 更新、恢复与常见问题

<details>
<summary><strong>已经装过旧版，怎么更新？</strong></summary>

从菜单栏 / 托盘选择 **退出 Open Sea**，等待图标消失 → 安装并打开新版 → 点击 **启动带皮肤的 Codex**。

关闭面板窗口并没有退出旧版。设置和已导入的本机壁纸可以保留，无需删除数据目录。[详细更新步骤](docs/INSTALL.zh.md#更新已有版本)

</details>

<details>
<summary><strong>为什么可能需要再登录一次？</strong></summary>

Beta 1 使用独立的浏览器配置启动受管理的官方 Codex 窗口，因此可能需要首次登录。普通启动沿用现有 `CODEX_HOME`，未设置时使用 Codex 的默认目录；**独立浏览器配置不等于聊天数据隔离**。

“控制器已就绪”表示面板可用，预览正常不代表已经连接 Codex。请以实际主界面和面板状态为准。[状态说明](docs/INSTALL.zh.md#看懂状态)

</details>

<details>
<summary><strong>怎么恢复原界面？会修改官方应用吗？</strong></summary>

点击 **恢复原界面** 移除背景与样式。Open Sea 通过验证后的本机回环 CDP 连接应用皮肤，不修改官方应用包或内容安全策略（CSP）。

选择 **退出 Open Sea** 会退出控制端，并在限定时间内尝试清理皮肤；它不会退出 Codex。若要关闭此次启动的调试端口，请退出 **Open Sea 启动的 Codex 实例**，再正常打开 Codex。CDP 具有操作页面的能力，本机回环地址不等于对同机进程的身份认证。[隐私与安全说明](docs/SECURITY.md)

</details>

## 🧪 兼容性与反馈

这是独立社区 Beta，与 OpenAI、Apple 无隶属关系。本次核对了 Mac 上的 ChatGPT / Codex `26.1215.41732`，用模拟布局验证了工作区背景和深浅色切换。此前动态海洋与顶部透明导航的实机反馈来自 `26.1021.31345`。新版官方客户端仍待完整实机验证。

遇到问题，欢迎到 **[Issues](https://github.com/d-dev0101/open-sea-for-codex/issues)** 提供系统、芯片架构、Codex / Open Sea 版本及错误提示。截图前请遮去账号、私人会话和个人路径。

📚 [安装与使用](docs/INSTALL.zh.md) · [验证记录](docs/VALIDATION.md) · [隐私与安全](docs/SECURITY.md)

<details>
<summary><strong>🛠️ 从源码运行</strong></summary>

需要 Node.js 22+；Mac 源码构建另需含 Swift 与 macOS SDK 的 Xcode Command Line Tools。使用安装包不需要这些开发工具。

在克隆后的仓库目录中执行：

```sh
npm ci
npm start
```

`npm test` 运行测试；`npm run package` 构建当前环境支持的安装包。构建成功不代表目标平台已经完成实机验证。

</details>

## 🙏 致谢

海洋渲染保留 [Open Sea Skin](licenses/open-sea-MIT.txt) 与 [Three.js](licenses/three-MIT.txt) 的第三方 MIT 许可声明。客户端识别与生命周期设计参考 [Codex Dream Skin](https://github.com/Fei-Away/Codex-Dream-Skin)，本项目采用独立实现，并保留其[参考许可声明](licenses/reference-MIT.txt)。按钮视觉参考 [solid-glass](https://github.com/deeplethe/solid-glass)，未复制其 CSS 或代码。

## 📄 使用许可

本项目**源码公开，非商业用途免费**，采用 [PolyForm Noncommercial 1.0.0](LICENSE)。这不是 OSI 定义的开源许可。

**除 LICENSE 明确允许的用途及法定权利外，商业使用需事先取得单独的书面授权**，包括公司内部商业使用、收费衍生产品、转售与商业捆绑。请先阅读[商业授权说明](docs/COMMERCIAL-LICENSE.md)；可通过[商业授权申请](https://github.com/d-dev0101/open-sea-for-codex/issues/new?template=commercial_license.yml)表达合作意向，公开 Issue 中不要填写私人联系方式、合同或其他敏感信息。

第三方 MIT 组件继续遵循其原有许可，具体范围见[第三方声明](THIRD_PARTY_NOTICES.md)。
