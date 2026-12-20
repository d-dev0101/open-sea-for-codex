# 🌊 在原来的 Codex 里换背景

**适用于 Mac 版 0.2.0-beta.2 测试构建。** 如果按钮写着「启动带皮肤的 Codex」，你用的是旧版，请看 [Beta 1 安装说明](INSTALL.zh.md)。

## 第一次连接

1. 保存工作，等正在执行的任务完成。在 Open Sea 里选海洋或已下载的 Mac 壁纸。
2. 点击 **应用到原 Codex**。如果客户端已打开，确认 **重启并应用**。未打开时选 **打开并应用**。取消后保留当前窗口。
3. 在原会话里检查背景。连接后，从面板或菜单栏切换已准备好的壁纸就会直接生效。控制面板用示例文字预览，不会显示你的聊天。

Mac 版使用官方应用默认配置和默认 `~/.codex`。如果你日常使用自定义 `CODEX_HOME`，启动后看到的工作区可能不同。皮肤使用深色模式。点击 **恢复原界面** 移除皮肤。

> 连接期间，本机其他进程也可能通过调试端口访问当前登录会话。要关闭端口，请完全退出 Codex，再正常打开。[了解连接权限](SECURITY.md)

## 🍎 Mac 动态壁纸

- **已下载** · 在首页往下滚动即可看到所有已下载的航拍视频，也可按名称搜索。悬停可预览短片，点击即可选用。首次使用需要本地转码，之后可复用缓存。
- **可下载** · 点击首页「可下载」打开下载窗口，选择「下载并应用」才会连接 Apple。完成后壁纸自动加入首页。文件可能较大，可取消。播放副本保存在 Open Sea 内，不会更改桌面墙纸。
- **下载失败** · 点击「去系统下载」，在系统设置中下载同一款，再回到面板刷新。列表取决于本机清单，暂不支持按时段切换的 HEIC 图片组。

## 🪟 把 Mac 动态壁纸带到 Windows

以下步骤需要带有 **导入 Mac 壁纸** 按钮的 Beta 2 测试构建。每个视频上限 2 GiB。只导入你有权在目标设备上使用的素材。

1. **手头已有视频** · 在 Windows 或 Mac 版 Open Sea 的壁纸区点 **导入 Mac 壁纸**。可一次选择多个 MOV 或 MP4。第一张成功导入的壁纸会成为当前背景，其余保留在首页。
2. **从 Mac 导出** · 在 Mac 上选中一张系统动态壁纸，等待首次处理完成，点 **导出 MP4**，取一个新文件名。把这个 MP4 传到自己的 Windows 电脑，再按上一步导入。Windows 无法解码某些 HEVC 原片时，推荐使用这个方法。
3. **查看和切换** · 打开菜单栏或系统托盘的 **选择背景 → 本机壁纸全览**。搜索名称、悬停预览、点击切换。已连接的 Codex 会同步更新。点 **返回预览** 回到主面板。

Windows 从本地文件导入，MOV 转换使用系统已安装的解码器。自动发现 Mac 系统壁纸、从 Apple 下载和导出系统壁纸需要 macOS。两台电脑之间不会自动同步文件。

## English

**Mac 0.2.0-beta.2 test builds only.** For the previous launcher see [Beta 1 instructions](INSTALL.en.md).

1. Save work and finish running tasks. Select Ocean or a downloaded aerial.
2. Choose **Apply to Codex** and confirm **Restart and apply** if the app is running. Otherwise choose **Open and apply**. Cancel to keep the current window.
3. Check your original workspace. Switch prepared backgrounds live in the panel or menu bar. Preview text is fictional. Restore removes the dark skin.

The Mac build uses the official default profile and default `~/.codex`. Custom `CODEX_HOME` setups may see a different workspace. Other local processes can access the signed-in session via the debugging port. Fully quit Codex and reopen normally to close it. [Security details](SECURITY.md#english)

Scroll down on Home to see all downloaded Mac aerials. Search by name or hover to preview a clip. Choose **Available** to browse downloads. Completed downloads appear on Home. The first selection prepares a local playback copy for reuse. Selecting a download contacts Apple and saves a converted copy in Open Sea, leaving your desktop untouched. Cancel anytime during download. If it fails, download in System Settings and refresh. The list depends on local manifests. Timed HEIC photo sets are unsupported.


## 🪟 Use a Mac wallpaper on Windows

In Beta 2 builds with **+ Mac wallpapers**, select one or more local MOV or MP4 files on either platform. The first successful import becomes active. All successful imports appear on Home. Use **Choose background → All local wallpapers** in the menu bar or tray to search, preview and switch. Each file must be at most 2 GiB. Use only media you may use on the target device.

Windows uses installed codecs to convert MOV files. If a source such as HEVC fails, select the system wallpaper on your Mac, wait for processing, then choose **Export MP4** with a new filename. Transfer that file to your PC and import it. System discovery, Apple downloads and system wallpaper export require macOS. No files are synced between devices.
