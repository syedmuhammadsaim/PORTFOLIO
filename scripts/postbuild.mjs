import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const htmlPath = join(dist, 'index.html');
let html = readFileSync(htmlPath, 'utf8');

const assetsDir = join(dist, 'assets');
const assetFiles = readdirSync(assetsDir);
const jsFiles = assetFiles.filter(f => /^index-.*\.js$/.test(f));
if (jsFiles.length !== 1) throw new Error('Expected one index JS bundle');
const jsFile = jsFiles[0];
const cssFiles = assetFiles.filter(f => /^index-.*\.css$/.test(f));
if (cssFiles.length !== 1) throw new Error('Expected one index CSS bundle');
const cssFile = cssFiles[0];

html = html.replace(
  new RegExp(`<script type="module" crossorigin src="\\./assets/${jsFile.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"\\s*></script>`),
  `<script src="./assets/${jsFile}" defer></script>`
);

html = html.replace(/href="\.\/assets\/manifest-[^"]+\.json"/, 'href="./manifest.json"');
html = html.replace(/ crossorigin/g, '');

writeFileSync(htmlPath, html);

const swPath = join(dist, 'sw.js');
let sw = readFileSync(swPath, 'utf8');
sw = sw.replace(
  "  './assets/images/icon-512.png'\n]",
  `  './assets/images/icon-512.png',\n  './assets/${jsFile}',\n  './assets/${cssFile}'\n]`
);
writeFileSync(swPath, sw);

console.log('postbuild: converted module script to classic script');
console.log('postbuild: precached', jsFile, cssFile);
