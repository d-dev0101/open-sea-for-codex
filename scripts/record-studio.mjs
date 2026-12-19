// Run after npm run build. No native bridge, network, saved profile or user media.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const out = resolve('docs/media');
const work = await mkdtemp(join(tmpdir(), 'open-sea-demo-'));
const browser = await chromium.launch({ args:['--enable-unsafe-webgpu'] });
try {
  await mkdir(out, { recursive:true });
  const page = await browser.newPage({viewport:{width:1120,height:820}, locale:'zh-CN', offline:true});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(pathToFileURL(resolve('ui/index.html')).href);
  await page.waitForSelector('#scene[data-preview-state=ready]');
  assert.equal(await page.evaluate(() => typeof window.openSea), 'undefined');
  await page.waitForTimeout(600);
  await page.screenshot({path:join(out,'studio.png')});
  const adjust = (id,value) => page.locator('#'+id).evaluate((range, n) => {
    range.value = String(Math.round(n));
    range.dispatchEvent(new Event('input',{bubbles:true}));
  }, value);
  const blend = t => (1 - Math.cos(Math.PI * Math.min(1,Math.max(0,t))))/2;
  const view = name => page.locator('[data-view="'+name+'"]').click();
  const preset = name => page.locator('label[data-theme="'+name+'"]').click();
  for (const name of ['studio-light','studio-scenes']) {
    const frames=84;
    const start=Date.now();
    for(let i=0;i<frames;i++) {
      if(name==='studio-light'){
        if(i===9) await view('wallpaper');
        await adjust('daylight',55 - 45*(blend((i-12)/20)-blend((i-54)/22)));
        if(i===43) await view('workspace');
        await adjust('opacity',40 + 30*(blend((i-48)/12)-blend((i-63)/15)));
      } else {
        if(i===8) await preset('aurora');
        if(i===25) await preset('dunes');
        if(i===40) await preset('coast');
        if(i===55) await view('wallpaper');
        if(i===66) await view('workspace');
        if(i===71) {
          await preset('ocean');
          await page.waitForSelector('#scene[data-preview-state=ready]');
        }
      }
      await page.mouse.move(5,5);
      await page.screenshot({path:join(work,String(i).padStart(3,'0')+'.jpg'),quality:94});
      const delay=start+(i+1)*1000/12-Date.now();
      if(delay>0) await page.waitForTimeout(delay);
    }
    assert.deepEqual(errors,[]);
    const input=['-loglevel','error','-y','-framerate','12','-i',join(work,'%03d.jpg')];
    execFileSync('ffmpeg',[...input,'-vf','scale=896:656:flags=lanczos','-c:v','libwebp_anim','-quality','67','-compression_level','3','-loop','0',join(out,name+'.webp')]);
    execFileSync('ffmpeg',[...input,'-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-movflags','+faststart',join(work,name+'.mp4')]);
    await mkdir('output/playwright',{recursive:true});
    const {copyFile} = await import('node:fs/promises');
    await copyFile(join(work,name+'.mp4'),resolve('output/playwright',name+'.mp4'));
    console.log(name);
  }
} finally {
  await browser.close();
  await rm(work,{recursive:true,force:true});
}
