import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  saveImage: (imageData: string, suggestedName: string) =>
    ipcRenderer.invoke('save-image', imageData, suggestedName),

  openImage: () =>
    ipcRenderer.invoke('open-image'),

  getTheme: () =>
    ipcRenderer.invoke('get-theme'),

  checkForUpdates: () =>
    ipcRenderer.invoke('check-for-updates'),

  installUpdate: () =>
    ipcRenderer.invoke('install-update'),

  onThemeChanged: (callback: (theme: string) => void) =>
    ipcRenderer.on('theme-changed', (_event, theme) => callback(theme)),

  onUpdateAvailable: (callback: (info: any) => void) =>
    ipcRenderer.on('update-available', (_event, info) => callback(info)),

  onUpdateDownloaded: (callback: (info: any) => void) =>
    ipcRenderer.on('update-downloaded', (_event, info) => callback(info))
});

// Type definitions for TypeScript
declare global {
  interface Window {
    electronAPI: {
      saveImage: (imageData: string, suggestedName: string) => Promise<any>;
      openImage: () => Promise<any>;
      getTheme: () => Promise<string>;
      checkForUpdates: () => Promise<any>;
      installUpdate: () => void;
      onThemeChanged: (callback: (theme: string) => void) => void;
      onUpdateAvailable: (callback: (info: any) => void) => void;
      onUpdateDownloaded: (callback: (info: any) => void) => void;
    };
  }
}
