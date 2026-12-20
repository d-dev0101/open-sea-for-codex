// Render the public examples with built-in scenes and an isolated mock bridge.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import assert from 'node:assert/strict';

const tmp=await mkdtemp(join(tmpdir(),'studio-scenes-'));
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-webgpu']});
const url=path=>pathToFileURL(resolve(path)).href;
const ff=(...args)=>execFileSync('ffmpeg',['-loglevel','error','-y','-framerate','12','-i',join(tmp,'%03d.jpg'),...args]);
const frame=(page,i)=>page.screenshot({path:join(tmp,String(i).padStart(3,'0')+'.jpg'),quality:96});
const wait=async(start,i)=>new Promise(done=>setTimeout(done,Math.max(0,start+(i+1)*1000/12-Date.now())));
async function encode(name,n){
  const args=['-frames:v',String(n)];
  ff(...args,'-vf','scale=960:600:flags=lanczos','-c:v','libwebp_anim','-quality','72','-loop','0','docs/media/'+name+'.webp');
  ff(...args,'-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-movflags','+faststart','output/playwright/'+name+'.mp4');
  execFileSync('ffmpeg',['-loglevel','error','-y','-ss',name==='codex-ocean'?'3.5':'5','-i',
    'output/playwright/'+name+'.mp4','-frames:v','1','-q:v','2','website/'+name+'.jpg']);
}
try{
  await mkdir('output/playwright',{recursive:true});
  const page=await browser.newPage({offline:true,viewport:{width:1120,height:700}});
  page.setDefaultTimeout(18000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url('dist-pages/index.html'));
  await page.addStyleTag({content:`
    header,.hero> :not(#preview),.dock,.feature,footer,#download,#preview:before{display:none}
    .hero{padding:0}#preview,.window{width:100vw;height:100vh;margin:0;border-radius:0}
    .compose{bottom:3.5cqw}.welcome{top:37%}
  `});
  await page.waitForSelector('#sea.ready');
  await page.evaluate(()=>select('day'));
  await page.waitForTimeout(900);
  let start=Date.now();
  for(let i=0;i<84;i++){
    await page.evaluate(i=>preview.update({daylight:56-40*Math.sin(Math.PI*i/84)**2}),i);
    await frame(page,i);await wait(start,i);
  }
  await encode('codex-ocean',84);
  console.log('Workspace complete');
  await page.addStyleTag({content:'.titlebar,.app,.tint{display:none}'});
  await page.evaluate(()=>select('day'));
  start=Date.now();
  for(let i=0;i<72;i++){await frame(page,i);await wait(start,i)}
  ff('-frames:v','72','-vf','scale=960:600','-c:v','libx264','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart','website/ocean-loop.mp4');
  await page.addStyleTag({content:'.titlebar,.app{display:flex}.tint{display:block}'});
  await page.evaluate(()=>select('mac'));
  await page.waitForSelector('.window.movie');
  await page.waitForTimeout(700);
  const controller=await browser.newPage({viewport:{width:1120,height:700},offline:true});
  controller.on('pageerror',e=>errors.push(e.message));
  await controller.addInitScript(()=>{
    const getState=async()=>({settings:{theme:'aurora'},media:{platform:'darwin',systemWallpapersSupported:true,
      systemWallpapers:['极光湖 · 示例视频','山间清晨','星夜海岸'].map((name,i)=>({name,id:String(i)}))},status:{phase:'ready'}});
    window.openSea={getState,launch:getState,apply:getState,restore:getState,importImage:getState,importVideo:getState,importSystemVideo:getState};
  });
  await controller.goto(url('ui/index.html'));
  await controller.addStyleTag({content:`
    #library-button,.system-video-button:first-child{outline:2px solid #8ffaea;box-shadow:0 0 24px #31eecf50}
    #library-button::after,.system-video-button:first-child::after{content:"";display:inline-block;background:#bffffa;width:9px;height:9px;border-radius:50%;margin-left:6px;animation:click 1s infinite}
    @keyframes click{to{box-shadow:0 0 0 11px #a1fdec00}from{box-shadow:0 0 0 2px #a1fdec88}}
  `});
  await controller.waitForSelector('#library-button');
  await controller.waitForTimeout(460);
  start=Date.now();
  for(let i=0;i<39;i++){
    if(i===16)await controller.locator('#library-button').click();
    if(i===33)await controller.locator('.system-video-button').first().hover();
    await frame(controller,i);await wait(start,i);
  }
  await controller.locator('.system-video-button').first().click();
  await controller.close();
  await page.bringToFront();
  await page.evaluate(()=>{document.querySelector('video').currentTime=0});
  start=Date.now();
  for(let i=0;i<73;i++){await frame(page,39+i);await wait(start,i)}
  assert.deepEqual(errors,[]);
  await encode('mac-wallpaper',112);
  console.log('Mac wallpaper complete');
}finally{await browser.close();await rm(tmp,{recursive:true,force:true})}
