// Original looping fjord and aurora. No Apple video or personal media.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
const browser = await chromium.launch();
try {
  const page = await browser.newPage({offline:true});
  await page.evaluate(() => {
    const w=1280,h=800, water=510, pi=Math.PI;
    function layer(){
      const a=document.createElement('canvas');a.width=w;a.height=h;
      return a.getContext('2d');
    }
    const sky=layer(),land=layer(),lights=layer(),out=layer();
    let seed=62;
    const rand=()=> (seed=seed*16807%2147483647)/2147483647;
    const grad=sky.createLinearGradient(0,0,0,water);
    for(const [n,c] of [[0,'#06102a'],[.52,'#13356a'],[.81,'#3f76a2'],[.95,'#e79597'],[1,'#ffb188']]) grad.addColorStop(n,c);
    sky.fillStyle=grad;sky.fillRect(0,0,w,h);
    for(let i=0;i<1100;i++){
      sky.fillStyle='rgba(230,250,255,'+rand()*.86+')';
      const r=rand()**3*1.6+.25;sky.fillRect(rand()*w,rand()*390,r,r);
    }
    sky.shadowBlur=34; sky.shadowColor='#ecfcff';
    sky.fillStyle='#fffee8';sky.beginPath();sky.arc(965,236,23,0,2*pi);sky.fill();
    for(let j=0;j<6;j++){
      const side=j%2===0;const level=Math.floor(j/2);
      const ridge=land.createLinearGradient(0,200,0,water);
      ridge.addColorStop(0,['#5a6f8b','#174a69','#081f38'][level]);
      ridge.addColorStop(1,['#755678','#253c61','#08182e'][level]);
      land.fillStyle=ridge;
      land.beginPath();land.moveTo(0,water+4);
      for(let x=0;x<=w;x++){
        const u=side?x/w:1-x/w;
        let a=(1-u*(1.21+.52*level))*(160+level*45);
        for(let k=1;k<200;k*=2)a+=Math.sin(u*11*k+j*8.2+Math.cos(k*3*u+2*j))*52/k;
        land.lineTo(x,Math.min(water+2,water-a-rand()*(level===2?8:2)));
      }
      land.lineTo(w,water+4);land.fill();
    }
    window.frameAt=(t)=>{
      lights.clearRect(0,0,w,h);
      for(let j=0;j<2;j++)for(let x=-15;x<w+15;x+=2){
        const u=x/w;
        const y=102+j*122+99*Math.sin(u*6+Math.sin(t+j)*.44+j*.66)+30*Math.sin(u*13+Math.cos(t)*.8);
        const ribbon=lights.createLinearGradient(x,y-235,x,y+33);
        const col=j?'64,250,211':'151,125,255';
        ribbon.addColorStop(0,'rgba('+col+',0)');
        ribbon.addColorStop(.8,'rgba('+col+',.5)');
        ribbon.addColorStop(.88,'rgba('+col+',.9)');
        ribbon.addColorStop(1,'rgba('+col+',0)');
        lights.globalAlpha=(.5+.25*Math.sin(u*16+t)+.18*Math.sin(x*.44+t)+.06*Math.sin(x*1.8))* (j?.92:.8);
        lights.fillStyle=ribbon;lights.fillRect(x,y-235,2,269);
      }
      out.drawImage(sky.canvas,0,0);
      out.globalCompositeOperation='screen';
      for(const radius of [24,4]){
        out.filter='blur('+radius+'px)';out.drawImage(lights.canvas,0,0);
      }
      out.filter='none';out.globalCompositeOperation='source-over';out.drawImage(land.canvas,0,0);
      for(let y=0;y<h-water;y++){
        const f=y/(h-water);
        const phase=t*3+Math.sin(y*7.52)*4;
        const dx=(Math.sin(y*.18+phase)+Math.cos(phase*.3333333333333333-y*.93))*10*f;
        const sy=water-2-y+Math.sin(y*.37+phase)*13*f;
        out.drawImage(out.canvas,0,sy,w,1,-22+dx,water+y,w+44,1);
        out.fillStyle='rgba(4,18,46,'+(.19+.34*f+.08*Math.sin(phase))+')';
        out.fillRect(0,water+y,w,1);
      }
      return out.canvas.toDataURL('image/jpeg',.94).split(',')[1];
    };
  });
  const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','24','-i','-','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','website/landscape.mp4'],{stdio:['pipe','inherit','inherit']});
  const done=once(ff,'close');
  for(let i=0;i<192;i++){
    const data=await page.evaluate(i=>window.frameAt(Math.PI*2*i/192),i);
    if(!ff.stdin.write(Buffer.from(data,'base64')))await once(ff.stdin,'drain');
  }
  ff.stdin.end();if((await done)[0]!==0)throw Error('Encoder failed');
} finally {await browser.close()}
