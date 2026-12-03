import { mkdir, copyFile } from 'node:fs/promises';
import { build } from 'esbuild';

await mkdir('www', { recursive: true });
await copyFile('index.html', 'www/index.html');
await build({
  entryPoints: ['speech.js'],
  bundle: true,
  platform: 'browser',
  format: 'iife',
  target: ['es2020'],
  outfile: 'www/speech.bundle.js'
});
console.log('تم تجهيز ملفات الويب داخل www');
