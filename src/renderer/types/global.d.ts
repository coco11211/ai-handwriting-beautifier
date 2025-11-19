export {};

declare global {
  interface Window {
    electronAPI: {
      saveImage: (imageData: string, suggestedName: string) => Promise<{
        success: boolean;
        canceled?: boolean;
        path?: string;
        error?: string;
      }>;
      openImage: () => Promise<{
        success: boolean;
        canceled?: boolean;
        data?: string;
        path?: string;
        error?: string;
      }>;
      getTheme: () => Promise<string>;
      checkForUpdates: () => Promise<{
        available: boolean;
        error?: string;
      }>;
      installUpdate: () => void;
      onThemeChanged: (callback: (theme: string) => void) => void;
      onUpdateAvailable: (callback: (info: any) => void) => void;
      onUpdateDownloaded: (callback: (info: any) => void) => void;
    };
  }
}
