import * as esbuild from 'esbuild';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const watch = process.argv.includes('--watch');
const outFile = join(__dirname, 'dist', 'custom-template.js');
const publicOutFile = join(__dirname, '..', 'public', 'templates', 'custom-template.js');

mkdirSync(dirname(outFile), { recursive: true });
mkdirSync(dirname(publicOutFile), { recursive: true });

const buildOptions = {
  entryPoints: [join(__dirname, 'src', 'index.tsx')],
  bundle: true,
  outfile: outFile,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  banner: {
    js: 'const React = window.React;',
  },
  sourcemap: 'linked',
  sourcesContent: true,
  logLevel: 'info',
};

if (watch) {
  const context = await esbuild.context(buildOptions);
  await context.watch();
  console.log('Watching template-sdk for changes...');
} else {
  await esbuild.build(buildOptions);
  await esbuild.build({ ...buildOptions, outfile: publicOutFile });
  console.log(`Built ${outFile}`);
  console.log(`Built ${publicOutFile}`);
}
