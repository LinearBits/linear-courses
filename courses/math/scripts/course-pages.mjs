import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { isMainModule } from '@linearbits/sdk/course-cli';
import { prepareCoursePackPages } from '@linearbits/sdk/course-pages';
import { practiceReferences } from '../dist/practiceReferences.js';
import { coursePackInput } from './course-pack-input.mjs';

function loadMathAssets() {
  const require = createRequire(import.meta.url);
  const stylesheet = require.resolve('katex/dist/katex.min.css');
  const fontDir = join(dirname(stylesheet), 'fonts');
  const assets = {
    'assets/katex.min.css': readFileSync(stylesheet),
    'assets/KaTeX-LICENSE.txt': readFileSync(join(dirname(stylesheet), '..', 'LICENSE')),
  };
  for (const font of readdirSync(fontDir)) {
    assets[`assets/fonts/${font}`] = readFileSync(join(fontDir, font));
  }
  return assets;
}

if (isMainModule(import.meta.url)) {
  const mode = process.argv[2] ?? 'build';
  prepareCoursePackPages({
    ...coursePackInput,
    root: fileURLToPath(new URL('..', import.meta.url)),
    references: practiceReferences,
    math: (source, displayMode) =>
      katex.renderToString(source, { displayMode, throwOnError: false }),
    mathAssets: ['preview', 'site', 'check'].includes(mode) ? loadMathAssets() : {},
    mode,
  });
}
