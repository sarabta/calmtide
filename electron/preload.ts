import { contextBridge, ipcRenderer } from 'electron';

// The complete surface the renderer can reach. Keep it small and specific.
const api = {
  loadData: (): Promise<string | null> => ipcRenderer.invoke('data:load'),
  saveData: (json: string): Promise<boolean> => ipcRenderer.invoke('data:save', json),
  clearData: (): Promise<boolean> => ipcRenderer.invoke('data:clear'),
  exportData: (defaultName: string, content: string): Promise<boolean> =>
    ipcRenderer.invoke('data:export', { defaultName, content }),
  info: (): Promise<{ version: string; encrypted: boolean; platform: string } | null> =>
    ipcRenderer.invoke('app:info'),
  keepAwake: (on: boolean): Promise<boolean> => ipcRenderer.invoke('session:keepAwake', on),
  setFullscreen: (on: boolean): Promise<boolean> => ipcRenderer.invoke('window:fullscreen', on),
  onFullscreenChanged: (cb: (on: boolean) => void): (() => void) => {
    const listener = (_e: unknown, on: boolean) => cb(on === true);
    ipcRenderer.on('window:fullscreen-changed', listener);
    return () => ipcRenderer.removeListener('window:fullscreen-changed', listener);
  },
};

contextBridge.exposeInMainWorld('calmtide', api);

export type CalmtideApi = typeof api;
