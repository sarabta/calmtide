import { app, BrowserWindow, dialog, ipcMain, Menu, powerSaveBlocker, safeStorage, session } from 'electron';
import { promises as fs } from 'node:fs';
import path from 'node:path';

/**
 * Main process.
 *
 * Security posture (Electron security checklist):
 *  - renderer is sandboxed, context-isolated and has no Node integration
 *  - a small, validated IPC surface is the only bridge to the OS
 *  - all navigation, new windows and permission requests are denied
 *  - the app never makes a network request; user data stays on this machine
 */

const DEV_URL = process.env.CALMTIDE_DEV_URL;
const MAX_DATA_BYTES = 5 * 1024 * 1024;

let win: BrowserWindow | null = null;
let blockerId: number | null = null;

// Chromium has background services of its own (component updates, reliability pings).
// Switch them off so the "no network connections" promise holds for the whole process.
app.commandLine.appendSwitch('disable-component-update');
app.commandLine.appendSwitch('disable-background-networking');
app.commandLine.appendSwitch('disable-domain-reliability');
app.commandLine.appendSwitch('no-pings');
app.commandLine.appendSwitch('disable-features', 'OptimizationHints,MediaRouter,Translate,AutofillServerCommunication');

// Tests and portable use can redirect where data is kept.
if (process.env.CALMTIDE_USER_DATA) app.setPath('userData', process.env.CALMTIDE_USER_DATA);

const dataDir = () => app.getPath('userData');
const encPath = () => path.join(dataDir(), 'calmtide-data.enc');
const plainPath = () => path.join(dataDir(), 'calmtide-data.json');

function canEncrypt(): boolean {
  try {
    return safeStorage.isEncryptionAvailable();
  } catch {
    return false;
  }
}

async function readData(): Promise<string | null> {
  try {
    const buf = await fs.readFile(encPath());
    return safeStorage.decryptString(buf);
  } catch {
    /* fall through to the plain file */
  }
  try {
    return await fs.readFile(plainPath(), 'utf8');
  } catch {
    return null;
  }
}

async function atomicWrite(file: string, content: string | Buffer): Promise<void> {
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, content, { mode: 0o600 });
  await fs.rename(tmp, file);
}

// Writes run one at a time, and the app waits for the last one before it quits.
let writeQueue: Promise<void> = Promise.resolve();
function queueWrite(job: () => Promise<void>): Promise<void> {
  const run = writeQueue.then(job, job);
  writeQueue = run.catch(() => undefined);
  return run;
}

/** Remove temp files left behind if a previous run was killed mid-write. */
async function cleanStaleTemps(): Promise<void> {
  try {
    for (const name of await fs.readdir(dataDir())) {
      if (/^calmtide-data\..*\.tmp$/.test(name)) await fs.rm(path.join(dataDir(), name), { force: true });
    }
  } catch {
    /* the folder does not exist yet on first run */
  }
}

async function writeData(json: string): Promise<void> {
  await fs.mkdir(dataDir(), { recursive: true });
  if (canEncrypt()) {
    // Encrypted at rest with a key held by the OS keychain / DPAPI / libsecret.
    await atomicWrite(encPath(), safeStorage.encryptString(json));
    await fs.rm(plainPath(), { force: true });
  } else {
    await atomicWrite(plainPath(), json);
  }
}

function isValidJson(text: unknown): text is string {
  if (typeof text !== 'string' || text.length > MAX_DATA_BYTES) return false;
  try {
    const parsed = JSON.parse(text);
    return typeof parsed === 'object' && parsed !== null;
  } catch {
    return false;
  }
}

function fromOurWindow(event: Electron.IpcMainInvokeEvent): boolean {
  return !!win && event.sender === win.webContents;
}

function registerIpc(): void {
  ipcMain.handle('data:load', async (e) => (fromOurWindow(e) ? readData() : null));

  ipcMain.handle('data:save', async (e, json: unknown) => {
    if (!fromOurWindow(e) || !isValidJson(json)) return false;
    await queueWrite(() => writeData(json));
    return true;
  });

  ipcMain.handle('data:clear', async (e) => {
    if (!fromOurWindow(e)) return false;
    await queueWrite(async () => {
      await fs.rm(encPath(), { force: true });
      await fs.rm(plainPath(), { force: true });
    });
    return true;
  });

  ipcMain.handle('data:export', async (e, payload: unknown) => {
    if (!fromOurWindow(e) || !win) return false;
    const p = payload as { defaultName?: unknown; content?: unknown };
    if (typeof p?.content !== 'string' || p.content.length > MAX_DATA_BYTES) return false;
    const safeName =
      typeof p.defaultName === 'string' ? path.basename(p.defaultName).replace(/[^\w.\- ]/g, '_') : 'calmtide-export.json';
    const res = await dialog.showSaveDialog(win, {
      title: 'Export your Calmtide data',
      defaultPath: path.join(app.getPath('documents'), safeName),
    });
    if (res.canceled || !res.filePath) return false;
    await fs.writeFile(res.filePath, p.content, 'utf8');
    return true;
  });

  ipcMain.handle('app:info', (e) =>
    fromOurWindow(e)
      ? { version: app.getVersion(), encrypted: canEncrypt(), platform: process.platform }
      : null,
  );

  // Keep the display awake while a session is running, and never otherwise.
  ipcMain.handle('session:keepAwake', (e, on: unknown) => {
    if (!fromOurWindow(e)) return false;
    if (on === true && blockerId === null) {
      blockerId = powerSaveBlocker.start('prevent-display-sleep');
    } else if (on !== true && blockerId !== null) {
      powerSaveBlocker.stop(blockerId);
      blockerId = null;
    }
    return true;
  });

  ipcMain.handle('window:fullscreen', (e, on: unknown) => {
    if (!fromOurWindow(e) || !win) return false;
    win.setFullScreen(on === true);
    return true;
  });
}

function createWindow(): void {
  win = new BrowserWindow({
    width: 1240,
    height: 820,
    minWidth: 920,
    minHeight: 640,
    show: false,
    backgroundColor: '#10151c',
    title: 'Calmtide',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
      devTools: !app.isPackaged,
      // Animation timing must stay smooth even if the window briefly loses focus.
      backgroundThrottling: false,
    },
  });

  win.once('ready-to-show', () => win?.show());
  win.on('closed', () => {
    win = null;
  });
  win.on('leave-full-screen', () => win?.webContents.send('window:fullscreen-changed', false));
  win.on('enter-full-screen', () => win?.webContents.send('window:fullscreen-changed', true));

  // The app is a single local page. Nothing may navigate away or open windows.
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (event, url) => {
    if (DEV_URL && url.startsWith(DEV_URL)) return;
    event.preventDefault();
  });
  win.webContents.on('will-attach-webview', (event) => event.preventDefault());

  if (DEV_URL) void win.loadURL(DEV_URL);
  else void win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  void app.whenReady().then(() => {
    // No camera, microphone, location, notifications... the app needs none of them.
    session.defaultSession.setPermissionRequestHandler((_wc, _permission, callback) => callback(false));
    session.defaultSession.setPermissionCheckHandler(() => false);

    // The spell-checker would otherwise download a dictionary from Google the first time a text box is used.
    session.defaultSession.setSpellCheckerEnabled(false);
    session.defaultSession.setSpellCheckerLanguages([]);

    // Nothing but the app's own local files may load (plus the dev server during development).
    session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
      const url = details.url;
      const local = url.startsWith('file://') || url.startsWith('devtools://') || url.startsWith('data:') || url.startsWith('blob:');
      const dev = !!DEV_URL && (url.startsWith(DEV_URL) || url.startsWith(DEV_URL.replace(/^http/, 'ws')));
      callback({ cancel: !(local || dev) });
    });

    if (process.platform !== 'darwin') Menu.setApplicationMenu(null);

    void cleanStaleTemps();
    registerIpc();
    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (blockerId !== null) powerSaveBlocker.stop(blockerId);
    if (process.platform !== 'darwin') app.quit();
  });

  // Never quit in the middle of saving.
  let drained = false;
  app.on('will-quit', (event) => {
    if (drained) return;
    event.preventDefault();
    void writeQueue.finally(() => {
      drained = true;
      app.quit();
    });
  });

  // Belt and braces: no web content created anywhere may open external targets.
  app.on('web-contents-created', (_e, contents) => {
    contents.setWindowOpenHandler(() => ({ action: 'deny' }));
  });
}
