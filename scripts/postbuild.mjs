import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const htmlPath = join(dist, 'index.html');
let html = readFileSync(htmlPath, 'utf8');

const jsFiles = readdirSync(join(dist, 'assets')).filter(f => /^index-.*\.js$/.test(f));
if (jsFiles.length !== 1) throw new Error('Expected one index JS bundle');
const jsFile = jsFiles[0];

// Remove module type and crossorigin so the bundle runs from file:// as well.
html = html.replace(
  new RegExp(`<script type="module" crossorigin src="\\./assets/${jsFile.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"></script>`),
  `<script src="./assets/${jsFile}" defer></script>`
);

// Strip crossorigin from stylesheet/manifest links so they load from file://.
html = html.replace(/ crossorigin/g, '');

writeFileSync(htmlPath, html);
console.log('postbuild: converted module script to classic script');
