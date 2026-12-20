import { build } from 'esbuild';
import { copyFile, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
const out = 'dist-pages';
// Update only after the matching GitHub Release installers are available.
const {version} = JSON.parse(await readFile('website/release.json','utf8'));
await rm(out,{recursive:true,force:true});
await mkdir(out);
const files = ['website/codex-ocean.jpg','website/mac-wallpaper.jpg',
  'website/site.css','website/site.js','assets/icon.svg','runtime/ocean-preview.jpg',
  'licenses/open-sea-MIT.txt','licenses/three-MIT.txt','LICENSE','website/landscape.mp4',
  'docs/media/studio-light.webp','docs/media/studio.png','website/ocean-loop.mp4','docs/media/mac-wallpaper.webp'];
for (const file of files) await copyFile(file, out+'/'+file.split('/').pop());
const repo = 'https://github.com/d-dev0101/open-sea-for-codex';
const download = repo+'/releases/download/v'+version+'/Open-Sea-'+version+'-';
const page=(await readFile('website/index.html','utf8')).replaceAll('@repo',repo).replaceAll('@download',download).replaceAll('@version',version);
await writeFile(out+'/index.html',page);
await build({entryPoints:['runtime/preview.js'],outfile:out+'/ocean.js',bundle:true,format:'iife',target:'es2022',minify:true,legalComments:'eof'});
