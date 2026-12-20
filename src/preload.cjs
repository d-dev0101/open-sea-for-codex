const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('openSea', Object.freeze({
  getState: () => ipcRenderer.invoke('open-sea:state'),
  launch: () => ipcRenderer.invoke('open-sea:launch'),
  apply: settings => ipcRenderer.invoke('open-sea:apply', settings),
  importImage: () => ipcRenderer.invoke('open-sea:import'),
  importWallpapers: () => ipcRenderer.invoke('open-sea:import-wallpapers'),
  exportWallpaper: () => ipcRenderer.invoke('open-sea:export-wallpaper'),
  onShowGallery: callback => {
    const listener = () => callback();
    ipcRenderer.on('open-sea:show-gallery', listener);
    return () => ipcRenderer.removeListener('open-sea:show-gallery',listener);
  },
  importVideo: () => ipcRenderer.invoke('open-sea:import-video'),
  importSystemVideo: (id, download=false) => ipcRenderer.invoke('open-sea:import-system-video', id, download),
  previewWallpaper: id=>ipcRenderer.invoke('open-sea:preview-wallpaper',id),
  cancelWallpaper: () => ipcRenderer.invoke('open-sea:cancel-wallpaper'),
  refreshSystemWallpapers: () => ipcRenderer.invoke('open-sea:refresh-wallpapers'),
  openWallpaperSettings: () => ipcRenderer.invoke('open-sea:open-wallpaper-settings'),
  restore: () => ipcRenderer.invoke('open-sea:restore'),
  onStateChanged: callback => {
    if (typeof callback !== 'function') throw new TypeError('A state listener must be a function.');
    const listener = (_event, state) => callback(state);
    ipcRenderer.on('open-sea:state-changed', listener);
    return () => { ipcRenderer.removeListener('open-sea:state-changed', listener); };
  },
  onPreviewVisibilityChanged: callback => {
    if (typeof callback !== 'function') throw new TypeError('A visibility listener must be a function.');
    const listener = (_event, visible) => { if (typeof visible === 'boolean') callback(visible); };
    ipcRenderer.on('open-sea:preview-visibility', listener);
    return () => { ipcRenderer.removeListener('open-sea:preview-visibility', listener); };
  },
}));
