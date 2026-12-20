"use strict";

(() => {
  const DEFAULTS = Object.freeze({ theme: "ocean", wave: 56, daylight: 55, opacity: 40, paused: false, locale: "zh", imageData: null, videoId:null, videoName:null });
  const THEMES = ["ocean", "aurora", "dunes", "coast", "custom", "video"];
  const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
  const POLL_INTERVAL_MS = 2000;
  const STATUS_KEYS = { idle: "statusIdle", waiting: "statusWaiting", connected: "statusConnected", initializing: "statusInitializing", fallback: "statusFallback", ready: "statusReady", restored: "statusRestored" };
  const STATUS_DETAIL_KEYS = { waiting: "waitingDetail", initializing: "initializingDetail", fallback: "fallbackDetail" };
  const $ = (id) => document.getElementById(id);
  const writeText = (element, value) => { if (element.textContent !== value) element.textContent = value; };
  const api = window.openSea;
  const native = Boolean(api && ["getState", "launch", "apply", "importImage", "restore"].every((key) => typeof api[key] === "function"));
  const words = {
    zh: {
      cancelWallpaper:"取消", localTab:"已下载", downloadTab:"可下载", searchWallpaper:"搜索壁纸", useLocal:"应用", downloadAndUse:"下载并应用", noMatch:"没有匹配的壁纸", macApply:"应用到原 Codex", liveApply:"重新应用", live:"已连接 Codex",
      connecting: "正在连接", connected: "尚未应用", disconnected: "连接暂不可用", previewConnection: "界面预览", eyebrow: "A LITTLE ROOM TO BREATHE",
      heading: "把海，带到你的桌面。", intro: "为 Codex 换一片风景，\n让专注慢慢发生。", preview: "海洋实时预览", staticPreview: "图片预览", previewNote: "与 Codex 皮肤共用原版海洋渲染器。玻璃不透明度应用于客户端界面。",
      makeYours: "MAKE IT YOURS", controlsTitle: "刚刚好的氛围", wave: "波浪起伏", waveLow: "平静", waveHigh: "轻涌", daylight: "日光明暗", daylightLow: "暮色", daylightHigh: "晴昼", opacity: "玻璃不透明度", opacityLow: "更通透", opacityHigh: "更实",
      oceanOnly: "仅海洋背景使用此设置", previewPending: "海洋预览", videoPreviewPending: "视频预览", videoPreviewNote: "本地视频静音循环播放。玻璃不透明度应用于客户端界面。", staticPreviewNote: "当前背景为静态图片。玻璃不透明度应用于客户端界面。",
      pause: "暂停波浪", resume: "继续波浪", motionOn: "波浪流动中", motionOff: "波浪已暂停", motionReduced: "已跟随系统减少动态效果", motionStatic: "静态背景", previewLoading: "正在加载真实海洋…", previewFailed: "海洋预览未能启动", previewFailedDetail: "图形渲染暂不可用。切换到其他背景后再选海洋可重试。", previewMissing: "预览组件未加载，请重新构建或安装 Open Sea。", themesTitle: "或者，换一片风景", originalArtwork: "原创风景 · 为专注而作", chooseTheme: "选择背景",
      ocean: "海洋", aurora: "极光", dunes: "沙丘", coast: "海岸", custom: "你的风景", default: "默认", importImage: "导入自己的图片", replaceImage: "更换你的图片", dismiss: "知道了",
      video: "动态视频", importVideo: "导入动态视频", replaceVideo: "更换动态视频", importingVideo: "正在导入视频…", pauseDynamic: "暂停动态背景", resumeDynamic: "继续动态背景", videoPreview: "视频实时预览", videoDescription: "你的本地动态背景。", videoPlaying: "视频播放中 · 静音", videoPaused: "视频已暂停", videoLoading: "正在加载本地视频…", videoFailed: "视频预览未能播放", videoFailedDetail: "请尝试其他本地视频，或重新导入。", systemVideos: "本机系统动态壁纸", noSystemVideos: "未检测到已下载的视频。macOS 可先在系统设置中下载动态壁纸。", systemVideosPreview: "请打开 Open Sea 应用，查看本机已下载的动态壁纸。", videoPrivacy: "视频仅在本机使用；Apple 视频不随项目分发。",
      statusVideoInitializing: "已连接 Codex，正在加载本地视频。", statusVideoError: "已连接 Codex，但视频背景未能播放。请尝试其他视频，或切换背景。", statusMissingVideo: "上次导入的视频已不可用，已选择海洋。可重新导入视频。", videoInitializingDetail: "视频就绪后会自动显示，无需重复点击启动。",
      oceanDescription: "海风很轻，思绪很远。", auroraDescription: "在静夜里，等一束微光。", dunesDescription: "慢下来的光，留在沙丘上。", coastDescription: "沿着海岸，留一点空白。", customDescription: "把喜欢的风景，留在眼前。",
      launch: "启动带皮肤的 Codex", restore: "恢复原界面", statusDetail: "你的聊天内容不会出现在此面板。", previewStatus: "界面预览 · 未连接客户端", previewDetail: "调节仅在此页预览；请从 Open Sea 应用连接 Codex。",
      ready: "控制器已就绪，可调节皮肤或启动 Codex。", applying: "正在应用设置…", launching: "正在启动 Codex…", importing: "正在导入图片…", restoring: "正在恢复原界面…", missingNative: "请从 Open Sea 应用连接客户端。",
      statusIdle: "当前仅预览。请点击应用，连接后可随时切换背景。", statusWaiting: "正在等待 Codex 主界面。如窗口显示登录页，请先完成登录。", statusConnected: "已连接 Codex，正在确认皮肤状态。", statusInitializing: "已连接 Codex，正在初始化海洋图形；静态海洋背景已显示。", statusFallback: "已连接 Codex。海洋动画暂不可用，静态海洋背景仍可用。", statusRenderError: "已连接 Codex，但皮肤渲染失败。请调节设置重试，或切换预设、导入图片。", statusReady: "皮肤已在 Codex 中显示。", statusRestored: "已移除皮肤。退出这个 Codex 窗口并正常启动，可关闭本机调试连接。", waitingDetail: "主界面就绪后会自动应用皮肤，无需重复点击启动。", initializingDetail: "图形就绪后会自动更新，无需重复点击启动。", fallbackDetail: "可以继续使用静态背景，或切换预设、导入自己的图片。", connectionErrorPrefix: "连接暂不可用，请确认 Codex 仍在运行：",
      errorPrefix: "操作未完成：", unknownError: "请稍后重试。", invalidResult: "客户端没有返回有效状态，请重试。", invalidImage: "请选择 PNG、JPEG 或 WebP 图片。", imageTooLarge: "图片不能超过 10 MiB，请选择较小的图片。", imageReadError: "无法读取这张图片，请选择其他图片。", previewAria: "{theme}皮肤效果预览", percent: "%"
    },
    en: {
      cancelWallpaper:"Cancel", localTab:"Local", downloadTab:"Available", searchWallpaper:"Find wallpaper", useLocal:"Apply", downloadAndUse:"Download & apply", noMatch:"No matching wallpaper", macApply:"Apply to Codex", liveApply:"Reapply", live:"Codex connected",
      connecting: "Connecting", connected: "Preview only", disconnected: "Connection unavailable", previewConnection: "UI preview", eyebrow: "A LITTLE ROOM TO BREATHE",
      heading: "A little ocean. A little space.", intro: "A fresh view for Codex.\nA quieter place to focus.", preview: "LIVE OCEAN PREVIEW", staticPreview: "IMAGE PREVIEW", previewNote: "The same original ocean renderer used by the Codex skin. Glass opacity applies to the client interface.",
      makeYours: "MAKE IT YOURS", controlsTitle: "Find your calm", wave: "Wave motion", waveLow: "Still", waveHigh: "Rolling", daylight: "Daylight", daylightLow: "Dusk", daylightHigh: "Day", opacity: "Glass opacity", opacityLow: "More transparent", opacityHigh: "More opaque",
      oceanOnly: "This setting applies to the ocean background", previewPending: "OCEAN PREVIEW", videoPreviewPending: "VIDEO PREVIEW", videoPreviewNote: "The local video loops with sound off. Glass opacity applies to the client interface.", staticPreviewNote: "This background is a still image. Glass opacity applies to the client interface.",
      pause: "Pause waves", resume: "Resume waves", motionOn: "Waves in motion", motionOff: "Waves paused", motionReduced: "Reduced motion follows your system", motionStatic: "Static background", previewLoading: "Loading the original ocean…", previewFailed: "Ocean preview could not start", previewFailedDetail: "Graphics rendering is unavailable. Choose another background, then Ocean to retry.", previewMissing: "The preview component did not load. Rebuild or reinstall Open Sea.", themesTitle: "Or, a change of scenery", originalArtwork: "Original artwork · made for focus", chooseTheme: "Choose a background",
      ocean: "Ocean", aurora: "Aurora", dunes: "Dunes", coast: "Coast", custom: "Your scenery", default: "Default", importImage: "Import your image", replaceImage: "Change your image", dismiss: "Dismiss",
      video: "Local video", importVideo: "Import a video", replaceVideo: "Change your video", importingVideo: "Importing video…", pauseDynamic: "Pause animated background", resumeDynamic: "Resume animated background", videoPreview: "LIVE VIDEO PREVIEW", videoDescription: "Your local animated background.", videoPlaying: "Video playing · muted", videoPaused: "Video paused", videoLoading: "Loading the local video…", videoFailed: "Video preview could not play", videoFailedDetail: "Try another local video, or import it again.", systemVideos: "Downloaded system wallpapers", noSystemVideos: "No downloaded videos found. On macOS, download a dynamic wallpaper in System Settings first.", systemVideosPreview: "Open the Open Sea app to see downloaded system wallpapers.", videoPrivacy: "Videos stay on this device. Apple videos are not distributed with this project.",
      statusVideoInitializing: "Connected to Codex. Loading the local video.", statusVideoError: "Codex is connected, but the video background could not play. Try another video or choose a different background.", statusMissingVideo: "The previously imported video is unavailable. Ocean is selected; you can import the video again.", videoInitializingDetail: "The video appears when it is ready. No need to launch again.",
      oceanDescription: "A soft breeze. A wandering thought.", auroraDescription: "A quiet night, a little light.", dunesDescription: "Where the light takes its time.", coastDescription: "A little room along the shore.", customDescription: "Keep a favorite view close.",
      launch: "Launch Codex with skin", restore: "Restore original", statusDetail: "Your conversations never appear in this panel.", previewStatus: "UI preview · not connected to a client", previewDetail: "Changes preview on this page. Open the Open Sea app to connect to Codex.",
      ready: "Controller ready. Adjust your skin or launch Codex.", applying: "Applying settings…", launching: "Launching Codex…", importing: "Importing image…", restoring: "Restoring the original interface…", missingNative: "Open the Open Sea app to connect to the client.",
      statusIdle: "Preview only. Apply to Codex once to switch backgrounds live.", statusWaiting: "Waiting for the Codex main interface. If a sign-in page is shown, sign in first.", statusConnected: "Connected to Codex. Checking your skin status.", statusInitializing: "Connected to Codex. Ocean graphics are initializing; the static ocean background is visible.", statusFallback: "Connected to Codex. Ocean animation is unavailable; the static ocean background is still available.", statusRenderError: "Codex is connected, but skin rendering failed. Adjust a setting to retry, choose a preset, or import an image.", statusReady: "Your skin is visible in Codex.", statusRestored: "Skin removed. Quit this Codex instance and start normally to close local debugging.", waitingDetail: "Your skin will appear when the main interface is ready. No need to launch again.", initializingDetail: "The view updates when graphics are ready. No need to launch again.", fallbackDetail: "Keep the static background, choose a preset, or import your own image.", connectionErrorPrefix: "Connection unavailable. Check that Codex is running: ",
      errorPrefix: "Action could not finish: ", unknownError: "Please try again shortly.", invalidResult: "The client did not return a valid state. Please try again.", invalidImage: "Choose a PNG, JPEG, or WebP image.", imageTooLarge: "Images must be 10 MiB or smaller. Choose a smaller image.", imageReadError: "This image could not be read. Please choose another.", previewAria: "{theme} skin preview", percent: "%"
    }
  };
  Object.assign(words.zh, {
    backPreview:"‹ 返回预览",importMac:"＋ 导入 Mac 壁纸",exportMp4:"导出 MP4",exporting:"正在导出 MP4…",importHint:"可多选 MOV 或 MP4。Windows 推荐使用 Mac 导出的 MP4。",exportHint:"将当前系统壁纸保存为可在 Windows 上导入的 MP4",
    resetValues:"重置", rawView:"壁纸", controlsTitle:"效果调节", themesTitle:"壁纸", originalArtwork:"选择即可预览",
    statusDetail:"设置保存在这台电脑上", importImage:"导入图片", importVideo:"导入视频",
    videoBuffering:"视频缓冲中 · 保留当前画面",
    previewNote:"Codex 布局示意，透明度实时预览；不读取真实对话。", staticPreviewNote:"静态壁纸 · Codex 布局示意，透明度实时预览。", videoPreviewNote:"本地视频循环播放 · Codex 布局示意，透明度实时预览。",
    layoutPreview:"CODEX 布局预览", mockNew:"新建任务", mockSearch:"搜索", mockAutomations:"自动化", mockSkills:"技能", mockProjects:"项目", mockTask:"我的新任务", mockExample:"预览工作区", mockSettings:"设置", mockWelcome:"下一步，想做什么？", mockWorkspace:"open-sea ⌄", mockPrompt:"描述一个任务，从这里开始。", mockModel:"默认模型", mockFootnote:"本地预览 · 示例内容",
    systemVideos:"Mac 动态壁纸", wallpaperHelp:"下载的视频可能较大，可随时取消。", openWallpaperSettings:"去系统下载 ↗", refreshWallpapers:"刷新", refreshingWallpapers:"正在查找本机壁纸…", openingWallpaperSettings:"正在打开系统墙纸设置…", wallpaperCount:"已找到 {count} 款本机视频 · 点击即可应用", noSystemVideos:"暂未找到完整下载的视频。请先到系统墙纸设置下载，完成后返回刷新。", wallpaperUnsupported:"Windows 可选择「导入 Mac 壁纸」，支持 MOV 和 MP4。", videoPrivacy:"Apple 壁纸保存在本机，不随项目上传或分发。"
  });
  Object.assign(words.en, {
    backPreview:"‹ Preview",importMac:"+ Mac wallpapers",exportMp4:"Export MP4",exporting:"Exporting MP4…",importHint:"Select one or more MOV or MP4 files. Use a Mac-exported MP4 for Windows.",exportHint:"Save this system wallpaper for use on Windows",
    resetValues:"Reset", rawView:"Wallpaper", controlsTitle:"Adjustments", themesTitle:"Wallpapers", originalArtwork:"Select to preview",
    statusDetail:"Settings are saved on this device", importImage:"Add image", importVideo:"Add video", pauseDynamic:"Pause motion", resumeDynamic:"Resume motion",
    videoBuffering:"Buffering · keeping the current frame",
    previewNote:"Illustrative Codex layout with live opacity. No real conversations are read.", staticPreviewNote:"Still wallpaper · Illustrative Codex layout with live opacity.", videoPreviewNote:"Looping local video · Illustrative Codex layout with live opacity.",
    layoutPreview:"CODEX LAYOUT PREVIEW", mockNew:"New task", mockSearch:"Search", mockAutomations:"Automations", mockSkills:"Skills", mockProjects:"Projects", mockTask:"My new task", mockExample:"Preview workspace", mockSettings:"Settings", mockWelcome:"What shall we build next?", mockWorkspace:"open-sea ⌄", mockPrompt:"Describe a task to get started.", mockModel:"Default model", mockFootnote:"Local preview · Example content",
    systemVideos:"Mac dynamic wallpapers", wallpaperHelp:"Downloads can be large. You can cancel at any time.", openWallpaperSettings:"Download in Settings ↗", refreshWallpapers:"Refresh", refreshingWallpapers:"Looking for local wallpapers…", openingWallpaperSettings:"Opening Wallpaper settings…", wallpaperCount:"{count} local videos found · Click to apply", noSystemVideos:"No complete videos found. Download in Wallpaper settings, then return to refresh.", wallpaperUnsupported:"On Windows, use Import a video to choose your own MP4, MOV or WebM.", videoPrivacy:"Apple wallpapers stay on this Mac and are not uploaded or distributed."
  });
  let settings = { ...DEFAULTS };
  let status = { phase: native ? "connecting" : "preview", message: "", key: native ? "connecting" : "previewStatus" };
  let controllerReady = false;
  let clientConnected = false;
  let busyCount = 0;
  let pendingImports = 0;
  let revision = 0;
  const dirty = new Map();
  let media = { videoUrl:null, systemWallpapers:[] };
  let pushGeneration = 0;
  let latestPushedState = null;
  let unsubscribeState = null;
  let unsubscribePreviewVisibility = null;
  let nativePreviewVisible = true;
  let applyTimer = null;
  let queue = Promise.resolve();
  let operationEpoch = 0;
  let polling = false;
  let stopped = false;
  let currentError = null;
  let dismissedError = null;
  let previewEngine = null;
  let previewState = { state:"initializing" };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const t = (key) => words[settings.locale][key] || words.zh[key] || key;
  const readableNativeMessage = (message) => message
    .replace(/^(?:连接暂不可用，请确认 Codex 仍在运行：|Connection unavailable\. Check that Codex is running: )/, t("connectionErrorPrefix"))
    .replace(/^(?:操作未完成：|Action could not finish: )/, t("errorPrefix"));
  const isImageData = (value) => {
    if (typeof value !== "string" || !/^data:image\/(?:png|jpeg|webp);base64,[a-z\d+/=\r\n]+$/i.test(value)) return false;
    const payload = value.slice(value.indexOf(",") + 1).replace(/[\r\n]/g, "");
    const padding = payload.endsWith("==") ? 2 : payload.endsWith("=") ? 1 : 0;
    return Math.floor(payload.length * 3 / 4) - padding <= MAX_IMAGE_BYTES;
  };
  const bounded = (value, fallback, minimum = 0, maximum = 100) => typeof value === "number" && Number.isFinite(value) ? Math.round(Math.max(minimum, Math.min(maximum, value))) : fallback;

  function normalizeSettings(value) {
    const input = value && typeof value === "object" ? value : {};
    return {
      theme: THEMES.includes(input.theme) ? input.theme : DEFAULTS.theme,
      wave: bounded(input.wave, DEFAULTS.wave), daylight: bounded(input.daylight, DEFAULTS.daylight), opacity: bounded(input.opacity, DEFAULTS.opacity, 15, 90),
      paused: typeof input.paused === "boolean" ? input.paused : DEFAULTS.paused,
      locale: input.locale === "en" ? "en" : "zh",
      imageData: isImageData(input.imageData) ? input.imageData : null,
      videoId: typeof input.videoId === "string" && /^[a-f\d]{32}$/i.test(input.videoId) ? input.videoId : null,
      videoName: typeof input.videoName === "string" ? input.videoName.trim().slice(0, 120) || null : null
    };
  }

  function normalizeMedia(value, videoId) {
    const match = typeof value?.videoUrl === "string" && /^open-sea-media:\/\/([a-f\d]{32})\/([a-f\d]{32})$/i.exec(value.videoUrl);
    const systemWallpapers = Array.isArray(value?.systemWallpapers) ? value.systemWallpapers.filter(item => item && typeof item.id === "string" && item.id.length > 0 && item.id.length <= 256 && typeof item.name === "string").map(item => ({ id:item.id, name:item.name.slice(0, 120), download:item.download===true,
      previewUrl:typeof item.previewUrl==="string" && /^open-sea-media:\/\/[a-f0-9]{32}\/[a-f0-9]{32}$/.test(item.previewUrl) && item.id==="clip-"+item.previewUrl.split("/").pop()?item.previewUrl:null,
      thumbnail:item.thumbnail===true, bytes:Number.isFinite(item.bytes) ? Math.max(0, item.bytes) : 0 })) : [];
    return { selectedWallpaperId:value?.selectedWallpaperId, canExport:value?.canExport===true, videoUrl:match && match[2] === videoId ? value.videoUrl : null, systemWallpapers, platform:typeof value?.platform==="string"?value.platform:"", systemWallpapersSupported:value?.systemWallpapersSupported===true };
  }

  // Only decode one visible cover at a time. Keep a small canvas, never a
  // decoder per tile. Media stays on the companion's private protocol.
  const covers=new Set();
  let drawing=false;
  function paintCover(canvas,video){
    if(!canvas.isConnected || !video.videoWidth || video.readyState<2 || video.currentTime<=0)return;
    canvas.width=320;
    canvas.height=Math.max(1,Math.min(480,Math.round(320*video.videoHeight/video.videoWidth)));
    canvas.getContext("2d").drawImage(video,0,0,canvas.width,canvas.height);
    observer.unobserve(canvas);
    covers.delete(canvas);
  }
  // On a cold start the main player and a tile may compete for the same
  // decoder. Use the first playing preview frame for the selected tile too.
  $("ocean-preview").addEventListener("playing",({target})=>{
    if(target.tagName!=="VIDEO")return;
    target.addEventListener("timeupdate",()=>{
      const tile=document.querySelector('.quick-wallpaper[aria-pressed="true"] canvas');
      if(tile && tile.dataset.clip===target.currentSrc)paintCover(tile,target);
    },{once:true});
  },true);
  async function drawCovers(){
    if(drawing)return;
    drawing=true;
    try {
      for(const canvas of covers){
        covers.delete(canvas);
        if(!canvas.isConnected || canvas.width===320)continue;
        const current=$("ocean-preview").querySelector("video");
        if(current?.currentSrc===canvas.dataset.clip && current.readyState>=2 && current.currentTime>0){
          paintCover(canvas,current);
          continue;
        }
        const video=document.createElement("video");
        video.muted=true;
        try {
          await new Promise(resolve=>{
            const done=()=>{clearTimeout(timeout);resolve();};
            const timeout=setTimeout(done,8000);
            video.onerror=done;
            // loadeddata can precede the first available texture in Electron.
            if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(()=>{
              if(video.readyState>=2 && video.currentTime>0)done();
            });
            video.onplaying=()=>setTimeout(done,150);
            video.src=canvas.dataset.clip;
            video.play().catch(done);
          });
          if(canvas.width!==320)paintCover(canvas,video);
        } finally {video.pause();video.onplaying=video.onerror=null;video.removeAttribute("src");video.load();}
      }
    } finally {drawing=false;}
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting)covers.add(entry.target);
      else covers.delete(entry.target);
    }
    void drawCovers();
  });
  let stopPreview=()=>{};
  function hoverClip(button,box,item){
    if(item.download || !api?.previewWallpaper)return;
    const play=()=>{
      stopPreview();
      if(button.getAttribute("aria-pressed")==="true" || reducedMotion.matches || settings.paused || busyCount || document.hidden)return;
      let stopped=false,url,clip;
      const timer=setTimeout(async()=>{
        const data=item.previewUrl || await api.previewWallpaper(item.id).catch(()=>null);
        if(!data || stopped || document.hidden || !button.isConnected)return;
        url=item.previewUrl || URL.createObjectURL(new Blob([data],{type:'video/mp4'}));
        clip=document.createElement('video');
        clip.muted=true;clip.loop=false;clip.playsInline=true;clip.src=url;
        clip.className='wallpaper-motion';
        clip.onplaying=()=>clip.classList.add('playing');
        box.prepend(clip);
        clip.play().catch(()=>clip.remove());
      },320);
      const stop=()=>{
        if(stopped)return;
        stopped=true;clearTimeout(timer);
        if(clip){clip.pause();clip.remove();clip.removeAttribute("src");clip.load();if(!item.previewUrl)URL.revokeObjectURL(url);}
        if(stopPreview===stop){stopPreview=()=>{};api.previewWallpaper(null).catch(()=>{});}
      };
      stopPreview=stop;
      button.onpointerleave=stop;
      button.onblur=stop;
    };
    button.onpointerenter=play;
    button.onfocus=()=>{if(button.matches(':focus-visible'))play();};
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreview()});
  $('library').addEventListener('close',()=>stopPreview());
  function renderHomeWallpapers(rows) {
    const group=$("theme-options");
    const signature=JSON.stringify([rows,settings.locale]);
    if(group.dataset.wallpapers!==signature){
      group.dataset.wallpapers=signature;
      observer.disconnect();covers.clear();
      stopPreview();
      group.querySelectorAll(".quick-wallpaper").forEach(el=>el.remove());
      const presets=[...group.querySelectorAll("label:not([data-theme=ocean])")];
      presets.forEach((el,i)=>{el.hidden=i<rows.length;});
      const remaining=document.createDocumentFragment();
      for(const [index,item] of rows.entries()){
        const button=document.createElement("button");
        button.type="button";
        button.className="theme-card quick-wallpaper";
        button.dataset.systemVideo=item.id;
        button.title=item.name+" · "+t("useLocal");
        const box=document.createElement("span");
        box.className="theme-thumbnail";
        if(item.previewUrl){
          const canvas=document.createElement("canvas");
          canvas.dataset.clip=item.previewUrl;
          box.append(canvas);
          observer.observe(canvas);
        } else if(item.thumbnail){
          const image=document.createElement("img");
          image.alt="";image.loading="lazy";image.decoding="async";
          image.src="open-sea-media://wallpaper/"+item.id;
          image.onerror=()=>image.remove();
          box.append(image);
        }
        const tag=document.createElement("span");
        tag.className="motion-badge";
        tag.setAttribute("aria-hidden","true");
        box.append(tag);
        const name=document.createElement("span");
        name.className="theme-label";
        name.textContent=item.name;
        button.append(box,name);
        button.onclick=()=>{stopPreview();importVideo(item.id);};
        hoverClip(button,box,item);
        // Keep both import actions in the first row, even with a large library.
        if(index<presets.length)group.insertBefore(button,presets[index]);
        else remaining.append(button);
      }
      group.append(remaining);
    }
    const query=$("local-query").value.trim().toLowerCase();
    let found=0;
    for(const button of group.querySelectorAll(".quick-wallpaper")){
      const name=button.querySelector(".theme-label").textContent;
      const active=settings.theme==="video" && (media.selectedWallpaperId!==undefined ? button.dataset.systemVideo===media.selectedWallpaperId : name===settings.videoName);
      button.setAttribute("aria-pressed",String(active));
      writeText(button.querySelector(".motion-badge"),active?"✓":"▶");
      button.hidden=!name.toLowerCase().includes(query);
      if(!button.hidden)found++;
    }
    $("local-empty").hidden=!query || found>0;
    $("local-empty").textContent=t("noMatch");
  }
  function renderSystemVideos() {
    const list = $("system-wallpapers");
    document.body.dataset.platform=media.platform || "preview";
    const supported=native && media.systemWallpapersSupported;
    $("library-button").hidden = !supported;
    if (!supported && $("library").open) $("library").close();
    $("open-wallpaper-settings").hidden=!supported;
    $("refresh-wallpapers").hidden=!native || media.platform==='win32';
    $("wallpaper-help").textContent=t(media.platform==='win32'?"wallpaperUnsupported":"wallpaperHelp");
    const local=media.systemWallpapers.filter(item=>!item.download);
    const available=media.systemWallpapers.filter(item=>item.download);
    $("import-wallpapers").hidden=!native || !api?.importWallpapers || !["darwin","win32"].includes(media.platform);
    $("import-wallpapers").title=t("importHint");
    $("export-wallpaper").hidden=!native || !media.canExport || settings.theme!=="video";
    $("export-wallpaper").title=t("exportHint");
    $("local-count").hidden=!supported && !local.length;
    $("local-query").hidden=!local.length;
    if(!local.length)$("local-query").value="";
    $("local-count").textContent=t("localTab")+" · "+local.length;
    $("download-count").textContent=t("downloadTab")+" · "+available.length;
    $("local-query").placeholder=t("searchWallpaper");
    renderHomeWallpapers(local);
    if(!$("library").open)return;
    $("wallpaper-query").placeholder=t("searchWallpaper");
    const query=$("wallpaper-query").value.trim().toLowerCase();
    const rows=available.filter(item=>item.name.toLowerCase().includes(query));
    $("system-wallpaper-status").textContent=settings.locale==="zh"
      ? "选择后从 Apple 下载并应用，完成后会出现在首页。"
      : "Select to download from Apple and apply. Saved wallpapers appear on Home.";
    const signature = JSON.stringify([settings.locale,available,query]);
    if (list.dataset.items === signature) return;
    list.dataset.items = signature;
    stopPreview();
    list.replaceChildren();
    if (!rows.length) {
      const empty = document.createElement("p");
      empty.className = "system-video-empty";
      empty.textContent = query ? t("noMatch") : (settings.locale==="zh" ? "暂无可下载的壁纸" : "No downloads available");
      list.append(empty);
      return;
    }
    for (const item of rows) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "system-video-button";
      button.dataset.systemVideo = item.id;
      if(item.thumbnail){
        const image=document.createElement("img");
        image.alt="";image.loading="lazy";image.src="open-sea-media://wallpaper/"+item.id;
        image.onerror=()=>image.remove();
        button.append(image);
      }
      const name=document.createElement("span"), action=document.createElement("small");
      name.textContent=item.name;
      action.textContent=t("downloadAndUse");
      button.append(name,action);

      if (item.bytes) button.title = `${(item.bytes / 1024 / 1024).toFixed(0)} MiB`;
      button.addEventListener("click", () => {
        $("library").close();
        $("local-query").value="";
        importVideo(item.id,true);
      });
      list.append(button);
    }
  }

  function renderStatus() {
    const statusMessage = status.key ? t(status.key) : readableNativeMessage(status.message);
    const errorMessage = currentError ? readableNativeMessage(currentError.message) : status.phase === "error" ? statusMessage || t("unknownError") : "";
    $("connection").dataset.connected = String(clientConnected);
    writeText($("launch-button").querySelector("span"), t(media.platform==="darwin" ? (clientConnected ? "liveApply":"macApply") : "launch"));
    $("connection-label").textContent = t(clientConnected ? "live" : native ? (controllerReady ? "connected" : (status.phase === "connecting" ? "connecting" : "disconnected")) : "previewConnection");
    writeText($("status-message"), currentError && !errorMessage.startsWith(t("errorPrefix")) ? `${t("errorPrefix")}${errorMessage}` : currentError ? errorMessage : statusMessage);
    const detailKey = status.phase === "initializing" && settings.theme === "video" ? "videoInitializingDetail" : STATUS_DETAIL_KEYS[status.phase];
    writeText($("status-detail"), t(!native ? "previewDetail" : (!currentError && detailKey) || "statusDetail"));
    $("status-dot").dataset.phase = currentError ? "error" : status.phase;
    document.querySelector(".footer").dataset.phase = currentError ? "error" : status.phase;
    writeText($("error-message"), errorMessage);
    $("error-box").hidden = !errorMessage || dismissedError === errorMessage;
    for (const id of ["launch-button", "restore-button"]) {
      $(id).disabled = !native || busyCount > 0;
      $(id).title = native ? "" : t("missingNative");
    }
    $("import-button").disabled = busyCount > 0;
    for(const id of ["import-wallpapers","export-wallpaper","library-button","refresh-wallpapers","open-wallpaper-settings"]) $(id).disabled=busyCount>0 || !native;
    $("import-video-button").disabled = busyCount > 0 || !native || typeof api.importVideo !== "function";
    $("import-video-button").title = native ? "" : t("missingNative");
    document.querySelectorAll("[data-system-video]").forEach(button => { button.disabled = busyCount > 0 || !native || typeof api.importSystemVideo !== "function"; });
    const settingsLocked = pendingImports > 0;
    document.querySelectorAll('input[type="range"], input[name="theme"], [data-locale], #pause-button').forEach((control) => { control.disabled = settingsLocked; });
    for (const id of ["wave", "daylight"]) { $(id).disabled = settingsLocked || settings.theme !== "ocean"; $(id).title = settings.theme === "ocean" ? "" : t("oceanOnly"); }
    $("reset-values").disabled = settingsLocked;
    $("pause-button").disabled = settingsLocked || !["ocean", "video"].includes(settings.theme);
    $("theme-options").setAttribute("aria-busy", String(settingsLocked));
    $("launch-button").setAttribute("aria-busy", String(busyCount > 0));
  }

  function renderPreviewStatus() {
    const ocean = settings.theme === "ocean";
    const video = settings.theme === "video";
    const dynamic = ocean || video;
    const state = dynamic ? previewState.state : "static";
    const failed = state === "error";
    const retainedVideoFrame = video && previewState.hasFrame && !failed;
    $("scene").dataset.previewState = state;
    writeText($("preview-kind"), t(video ? state === "ready" || retainedVideoFrame ? "videoPreview" : "videoPreviewPending" : ocean ? state === "ready" ? "preview" : "previewPending" : "staticPreview"));
    writeText($("preview-note"), t(video ? "videoPreviewNote" : ocean ? "previewNote" : "staticPreviewNote"));
    const motion = !dynamic ? "motionStatic" : video ? failed ? "videoFailed" : state !== "ready" || (!previewState.playing && !previewState.effectivePaused) ? retainedVideoFrame ? "videoBuffering" : "videoLoading" : previewState.playing ? "videoPlaying" : "videoPaused" : failed ? "previewFailed" : state !== "ready" ? "previewLoading" : previewState.effectivePaused ? "motionOff" : previewState.reducedMotion ? "motionReduced" : "motionOn";
    writeText($("motion-label"), t(motion));
    // Loop boundaries can briefly buffer. Keep the decoded picture visible
    // instead of flashing a full-preview loading veil over every `waiting` event.
    $("preview-feedback").hidden = !dynamic || state === "ready" || retainedVideoFrame;
    writeText($("preview-feedback-title"), t(video ? failed ? "videoFailed" : "videoLoading" : failed ? "previewFailed" : "previewLoading"));
    const detail = failed ? `${t(previewState.missing ? "previewMissing" : video ? "videoFailedDetail" : "previewFailedDetail")}${previewState.error ? `\n${previewState.error}` : ""}` : "";
    writeText($("preview-feedback-detail"), detail);
  }

  function renderLevels() {
    for (const key of ["wave", "daylight", "opacity"]) {
      $(key).value = String(settings[key]);
      const fill = key === "opacity" ? (settings[key] - 15) / 75 * 100 : settings[key];
      $(key).style.setProperty("--range-fill", `${fill}%`);
      $(`${key}-value`).textContent = `${settings[key]}${key === "opacity" ? "%" : ""}`;
      $(key).setAttribute("aria-valuetext", `${settings[key]}${key === "opacity" ? "%" : " / 100"}`);
    }
    $("scene").style.setProperty("--preview-opacity", String(settings.opacity / 100));
  }

  function render() {
    document.documentElement.lang = settings.locale === "zh" ? "zh-CN" : "en";
    document.title = settings.locale === "zh" ? "Open Sea · Codex 海洋皮肤" : "Open Sea · a skin for Codex";
    document.querySelectorAll("[data-i18n]").forEach((element) => writeText(element, t(element.dataset.i18n)));
    document.querySelectorAll("[data-locale]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.locale === settings.locale)));
    renderLevels();
    document.querySelectorAll('input[name="theme"]').forEach((input) => { input.checked = input.value === settings.theme; });
    const scene = $("scene");
    if (scene.dataset.theme !== settings.theme && !reducedMotion.matches) {
      scene.animate([{opacity:.72,scale:".985"}, {opacity:1,scale:"1"}], {duration:320,easing:"ease-out"});
    }
    scene.dataset.theme = settings.theme;
    document.body.dataset.theme = settings.theme;
    scene.setAttribute("aria-label", t("previewAria").replace("{theme}", t(settings.theme)));
    $("scene-image").style.backgroundImage = settings.theme === "custom" && settings.imageData ? `url("${settings.imageData}")` : ["aurora", "dunes", "coast"].includes(settings.theme) ? `url("./presets/${settings.theme}.svg")` : "none";
    $("preview-title").textContent = settings.theme === "video" && settings.videoName ? settings.videoName : t(settings.theme);

    $("pause-button").setAttribute("aria-pressed", String(settings.paused));
    $("pause-label").textContent = t(settings.paused ? "resumeDynamic" : "pauseDynamic");
    $("pause-icon").textContent = settings.paused ? "▷" : "Ⅱ";
    previewEngine?.update({ ...settings, videoUrl:media.videoUrl });
    renderPreviewStatus();
    $("import-button").dataset.custom = String(settings.theme === "custom");
    $("import-label").textContent = t(settings.imageData ? "replaceImage" : "importImage");
    $("import-thumbnail").style.backgroundImage = settings.imageData ? `url("${settings.imageData}")` : "none";
    $("import-video-button").dataset.custom = String(settings.theme === "video" && !(media.selectedWallpaperId!==undefined?media.selectedWallpaperId:media.systemWallpapers.some(item=>item.name===settings.videoName)));
    $("import-video-label").textContent = t(settings.videoId ? "replaceVideo" : "importVideo");
    renderSystemVideos();
    renderStatus();
  }

  function setStatus(phase, key, message = "") {
    status = { phase, key, message };
    renderStatus();
  }

  function showError(error, source = "operation") {
    const message = typeof error === "string" ? error : (error && typeof error.message === "string" ? error.message : t("unknownError"));
    const repeatedReadError = source === "read" && currentError?.source === "read" && currentError.message === message;
    currentError = { message, source };
    if (!repeatedReadError) dismissedError = null;
    if (source === "read" && !controllerReady) status = { phase: "unavailable", key: "disconnected", message: "" };
    renderStatus();
  }

  function receiveResult(result, requestRevision, statusOnly = false) {
    if (result && result.canceled === true) return;
    if (!result || !result.settings || !result.status || typeof result.status.phase !== "string") throw new Error(t("invalidResult"));
    controllerReady = true;
    $("cancel-wallpaper").hidden = !result.canCancel;
    const rendererFailed = result.status.phase === "error" && result.status.failed > 0;
    clientConnected = ["connected", "ready", "fallback", "initializing"].includes(result.status.phase) || rendererFailed;
    // Tray changes and UI edits share one settings store. Server updates may
    // replace clean fields, while every unacknowledged local field stays put.
    const incoming = normalizeSettings(result.settings);
    for (const [key, entry] of dirty) incoming[key] = entry.value;
    const nextMedia = normalizeMedia(result.media, incoming.videoId);
    const changedSettings = Object.keys(DEFAULTS).some(key => incoming[key] !== settings[key]);
    const changedMedia = nextMedia.videoUrl !== media.videoUrl || JSON.stringify(nextMedia) !== JSON.stringify(media);
    settings = incoming;
    media = nextMedia;
    status = {
      phase: result.status.phase,
      message: typeof result.status.message === "string" ? result.status.message : "",
      key: result.status.reason === "missing-video" ? "statusMissingVideo" : rendererFailed ? settings.theme === "video" ? "statusVideoError" : "statusRenderError" : result.status.phase === "initializing" && settings.theme === "video" ? "statusVideoInitializing" : STATUS_KEYS[result.status.phase] || (typeof result.status.message === "string" && result.status.message ? null : result.status.phase === "error" ? "unknownError" : "ready")
    };
    if (!statusOnly || currentError?.source === "read") currentError = null;
    if (!currentError && status.phase !== "error") dismissedError = null;
    if (statusOnly && !changedSettings && !changedMedia) renderStatus(); else render();
  }

  async function pollState() {
    if (!native || stopped || polling || !nativePreviewVisible || document.hidden || busyCount > 0 || applyTimer !== null) return;
    polling = true;
    const requestEpoch = operationEpoch;
    const requestRevision = revision;
    const requestPush = pushGeneration;
    try {
      const result = await api.getState();
      // A read begun before an edit/operation must not replace its newer status.
      if (!stopped && requestEpoch === operationEpoch && requestRevision === revision && requestPush === pushGeneration && busyCount === 0) receiveResult(result, requestRevision, true);
    } catch (error) {
      if (!stopped && requestEpoch === operationEpoch && requestRevision === revision && requestPush === pushGeneration && busyCount === 0 && currentError?.source !== "operation") showError(error, "read");
    } finally {
      polling = false;
    }
  }

  // Serialize native mutations so a slow apply cannot overwrite a later launch or restore.
  function perform(task, key, requestRevision = revision, acknowledged = null) {
    operationEpoch += 1;
    busyCount += 1;
    const importing = key === "importing" || key === "importingVideo";
    if (importing) pendingImports += 1;
    renderStatus();
    queue = queue.then(async () => {
      const previousStatus = status;
      const requestPush = pushGeneration;
      setStatus("working", key);
      try {
        const result = await task();
        if (result && result.canceled === true) {
          if (requestPush !== pushGeneration) receiveResult(latestPushedState, requestRevision);
          else { status = previousStatus; renderStatus(); }
        } else {
          const latest = requestPush !== pushGeneration ? latestPushedState : result;
          if (!latest?.settings || !latest?.status || typeof latest.status.phase !== "string") throw new Error(t("invalidResult"));
          if (acknowledged) for (const [field, entry] of acknowledged) {
            if (dirty.get(field) === entry) dirty.delete(field);
          }
          receiveResult(latest, requestRevision);
        }
      } catch (error) {
        status = previousStatus;
        showError(error);
      } finally {
        busyCount -= 1;
        if (importing) pendingImports -= 1;
        renderStatus();
      }
    });
    return queue;
  }

  function applyNow() {
    if (applyTimer !== null) window.clearTimeout(applyTimer);
    applyTimer = null;
    if (!native || pendingImports > 0 || !dirty.size) return;
    const acknowledged = new Map(dirty);
    perform(() => {
      const patch = Object.fromEntries([...acknowledged].filter(([key, entry]) => dirty.get(key) === entry).map(([key, entry]) => [key, entry.value]));
      return Object.keys(patch).length ? api.apply(patch) : api.getState();
    }, "applying", revision, acknowledged);
  }

  function changed(patch) {
    // Import changes theme/imageData on the native side. Keep its entire
    // settings transaction exclusive so no stale apply can erase the image.
    if (pendingImports > 0) { render(); return; }
    // Range events can arrive at display refresh rate. Avoid revalidating a
    // multi-megabyte wallpaper and rebuilding the gallery on every tick.
    const levelsOnly = Object.keys(patch).every(key => ["wave", "daylight", "opacity"].includes(key));
    settings = levelsOnly ? { ...settings, ...patch } : normalizeSettings({ ...settings, ...patch });
    revision += 1;
    if (native) for (const key of Object.keys(patch)) {
      if (Object.hasOwn(DEFAULTS, key)) dirty.set(key, { value:settings[key], revision });
    }
    if (levelsOnly) {
      renderLevels();
      if (settings.theme === "ocean" && ("wave" in patch || "daylight" in patch)) {
        previewEngine?.update({wave:settings.wave, daylight:settings.daylight});
      }
    } else render();
    if (native) {
      if (applyTimer !== null) window.clearTimeout(applyTimer);
      applyTimer = window.setTimeout(applyNow, 220);
    }
  }

  for (const key of ["wave", "daylight", "opacity"]) {
    $(key).addEventListener("input", (event) => changed({ [key]: Number(event.target.value) }));
    $(key).addEventListener("change", () => { if (native && applyTimer !== null) applyNow(); });
  }
  document.querySelectorAll('input[name="theme"]').forEach((input) => input.addEventListener("change", () => { if (input.checked) changed({ theme: input.value }); }));
  document.querySelectorAll("[data-locale]").forEach((button) => button.addEventListener("click", () => changed({ locale: button.dataset.locale })));
  $("reset-values").addEventListener("click", () => changed(settings.theme === "ocean"
    ? { wave:DEFAULTS.wave, daylight:DEFAULTS.daylight, opacity:DEFAULTS.opacity }
    : { opacity:DEFAULTS.opacity }));
  document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => {
    const raw = button.dataset.view === "wallpaper";
    $("scene").classList.toggle("raw", raw);
    document.querySelectorAll("[data-view]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  }));
  // A small, static normal map bends the backdrop at the edges. Never
  // sample the user's image or render a second ocean for the glass.
  function prepareLens() {
    const lens = document.createElement("canvas");
    lens.width = 160;
    lens.height = 224;
    const ctx = lens.getContext("2d");
    if (!ctx) return;
    const pixels = ctx.createImageData(lens.width, lens.height);
    const slope = distance => Math.max(0, 1 - distance / 15) ** 2;
    for (let y = 0; y < lens.height; y++) {
      for (let x = 0; x < lens.width; x++) {
        const offset = (y * lens.width + x) * 4;
        pixels.data[offset] = 128 + 118 * (slope(x) - slope(lens.width - x - 1));
        pixels.data[offset + 1] = 128 + 118 * (slope(y) - slope(lens.height - y - 1));
        pixels.data[offset + 3] = 255;
      }
    }
    ctx.putImageData(pixels, 0, 0);
    $("lens-map").setAttribute("href", lens.toDataURL());
    document.querySelector(".controls").classList.add("lens");
  }
  prepareLens();
  // Keep the moving highlight confined to the active glass surface.
  for (const surface of document.querySelectorAll(".controls, .button-primary")) {
    surface.addEventListener("pointermove", event => {
      if (reducedMotion.matches || event.target.matches("input")) return;
      const box = surface.getBoundingClientRect();
      surface.style.setProperty("--glint", ((event.clientX - box.left) / box.width * 100).toFixed(1) + "%");
    });
  }
  $("pause-button").addEventListener("click", () => changed({ paused: !settings.paused }));
  $("dismiss-error").addEventListener("click", () => { dismissedError = $("error-message").textContent; renderStatus(); });
  $("launch-button").addEventListener("click", () => {
    if (!native || busyCount > 0) return;
    if (applyTimer !== null) applyNow();
    perform(() => api.launch(), "launching");
  });
  $("restore-button").addEventListener("click", () => {
    if (!native || busyCount > 0) return;
    if (applyTimer !== null) window.clearTimeout(applyTimer);
    applyTimer = null;
    dirty.clear();
    revision += 1;
    perform(() => api.restore(), "restoring");
  });
  $("import-button").addEventListener("click", () => {
    if (busyCount > 0) return;
    if (native) {
      if (applyTimer !== null) applyNow();
      perform(() => api.importImage(), "importing");
    } else {
      $("preview-file").click();
    }
  });
  function importVideo(systemId = null,download=false) {
    if (!native || busyCount > 0) return;
    const method = systemId === null ? api.importVideo : api.importSystemVideo;
    if (typeof method !== "function") return;
    if (applyTimer !== null) applyNow();
    perform(() => systemId === null ? api.importVideo() : api.importSystemVideo(systemId, download), "importingVideo");
  }
  function showGallery(open){
    stopPreview();
    if($("library").open)$("library").close();
    document.body.classList.toggle("gallery",open);
    $("exit-gallery").hidden=!open;
    $("local-query").value="";
    renderSystemVideos();
    $("main").scrollTop=0;
    previewEngine?.setVisible(nativePreviewVisible && !open);
    (open?($("local-query").hidden?$("import-wallpapers"):$("local-query")):$("main")).focus({preventScroll:true});
  }
  $("exit-gallery").onclick=()=>showGallery(false);
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape" && document.body.classList.contains("gallery") && !$("library").open && !$("local-query").value)showGallery(false);
  });
  $("import-wallpapers").onclick=()=>{
    stopPreview();applyNow();
    $("local-query").value="";
    perform(()=>api.importWallpapers(),"importingVideo");
  };
  $("export-wallpaper").onclick=()=>{applyNow();perform(()=>api.exportWallpaper(),"exporting");};
  $("library-button").addEventListener("click", () => {
    stopPreview();
    $("wallpaper-query").value="";
    $("library").showModal();
    renderSystemVideos();
    $("system-wallpapers").scrollTop=0;
    $("wallpaper-query").focus();
  });
  $("cancel-wallpaper").onclick=()=>api.cancelWallpaper?.();
  $("wallpaper-query").oninput=renderSystemVideos;
  $("local-query").oninput=()=>{stopPreview();renderSystemVideos();};
  $("library-close").addEventListener("click", () => $("library").close());
  $("library").addEventListener("click", event => {
    if (event.target !== $("library")) return;
    const box = event.target.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) event.target.close();
  });
  $("refresh-wallpapers").addEventListener("click",()=>{
    if(native && !busyCount && typeof api.refreshSystemWallpapers==='function')perform(()=>api.refreshSystemWallpapers(),"refreshingWallpapers");
  });
  $("open-wallpaper-settings").addEventListener("click",()=>{
    if(native && !busyCount && typeof api.openWallpaperSettings==='function')perform(()=>api.openWallpaperSettings(),"openingWallpaperSettings");
  });
  $("import-video-button").addEventListener("click", () => importVideo());
  $("preview-file").addEventListener("change", async (event) => {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { showError(t("invalidImage")); return; }
    if (file.size > MAX_IMAGE_BYTES) { showError(t("imageTooLarge")); return; }
    try {
      const imageData = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error(t("imageReadError")));
        reader.readAsDataURL(file);
      });
      if (!isImageData(imageData)) throw new Error(t("invalidImage"));
      await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = resolve;
        image.onerror = () => reject(new Error(t("imageReadError")));
        image.src = imageData;
      });
      currentError = null;
      dismissedError = null;
      changed({ theme: "custom", imageData });
      setStatus("preview", "previewStatus");
    } catch (error) { showError(error); }
  });
  function startPreview() {
    if (typeof window.openSeaPreview?.create === "function") {
      previewEngine = window.openSeaPreview.create($("ocean-preview"), { ...settings, videoUrl:media.videoUrl }, (next) => { previewState = next; renderPreviewStatus(); });
      previewEngine.setVisible(nativePreviewVisible);
    } else previewState = { state:"error", missing:true };
  }
  startPreview();
  window.addEventListener("pagehide", () => { previewEngine?.dispose(); previewEngine = null; });
  window.addEventListener("pageshow", (event) => { if (event.persisted && !previewEngine) { startPreview(); renderPreviewStatus(); } });
  reducedMotion.addEventListener("change", () => { previewEngine?.dispose(); startPreview(); renderPreviewStatus(); });
  render();
  if (native) {
    const offGallery=api.onShowGallery?.(()=>showGallery(true));
    if (typeof api.onPreviewVisibilityChanged === "function") unsubscribePreviewVisibility = api.onPreviewVisibilityChanged(visible => {
      if (stopped) return;
      nativePreviewVisible = visible;
      previewEngine?.setVisible(visible && !document.body.classList.contains("gallery"));
      if (visible) pollState();
    });
    if (typeof api.onStateChanged === "function") unsubscribeState = api.onStateChanged(result => {
      if (stopped) return;
      try {
        receiveResult(result, revision, true);
        latestPushedState = result;
        pushGeneration += 1;
      } catch (error) { showError(error, "read"); }
    });
    busyCount += 1;
    renderStatus();
    queue = Promise.resolve().then(async () => {
      const requestPush = pushGeneration;
      const result = await api.getState();
      receiveResult(requestPush === pushGeneration ? result : latestPushedState, 0);
    }).catch((error) => showError(error, "read")).finally(() => { busyCount -= 1; renderStatus(); });
    const pollTimer = window.setInterval(pollState, POLL_INTERVAL_MS);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) pollState(); });
    window.addEventListener("pagehide", () => {
      stopped = true;
      offGallery?.();observer.disconnect();covers.clear();
      unsubscribeState?.();
      unsubscribeState = null;
      unsubscribePreviewVisibility?.();
      unsubscribePreviewVisibility = null;
      window.clearInterval(pollTimer);
      if (applyTimer !== null) window.clearTimeout(applyTimer);
    });
  }
})();
