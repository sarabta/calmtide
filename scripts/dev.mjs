// Development runner: Vite dev server for the renderer + Electron pointed at it.
import { spawn } from 'node:child_process';
import { createServer } from 'vite';
import { build } from 'esbuild';
import electron from 'electron';

const server = await createServer();
await server.listen();
const url = server.resolvedUrls?.local?.[0] ?? 'http://localhost:5173/';

await build({
  entryPoints: ['electron/main.ts', 'electron/preload.ts'],
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'cjs',
  external: ['electron'],
  outdir: 'dist-electron',
  outExtension: { '.js': '.cjs' },
});

const child = spawn(String(electron), ['.'], {
  stdio: 'inherit',
  env: { ...process.env, CALMTIDE_DEV_URL: url },
});

child.on('exit', async (code) => {
  await server.close();
  process.exit(code ?? 0);
});
