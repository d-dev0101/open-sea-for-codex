const $ = id => document.getElementById(id);
const win = $('workspace'), video = $('movie'), caption = $('caption');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let en = false, mode = 'sunset', paused = reduce.matches, visible = true;
let preview, fallback = false, videoError = false;

function labels() {
  $('motion').querySelector('use').setAttribute('href',paused?'#play':'#pause');
  $('motion').setAttribute('aria-label',paused?(en?'Play':'播放'):(en?'Pause':'暂停'));
  const note = videoError && (mode==='mac' || fallback) ? ['视频暂时无法播放，请切换场景重试','Video unavailable. Try another scene.']
    : mode === 'mac' ? ['本机壁纸效果示意 · 自制动态风景','Wallpaper example · Original animation']
    : fallback ? ['海洋视频预览 · 当前设备未启用实时渲染','Recorded ocean · Live rendering unavailable']
    : ['Codex 布局示意 · 模拟会话','Illustrative Codex layout · Sample conversations'];
  caption.textContent = note[Number(en)];
  $('wave').disabled = fallback || mode==='mac';
}
function playback() {
  const useMovie = mode==='mac' || fallback;
  const source = mode==='mac'?'landscape.mp4':'ocean-loop.mp4';
  const running = visible && !document.hidden && !paused;
  preview?.setVisible(visible && !document.hidden && !useMovie);
  if(useMovie && video.getAttribute('src')!==source) {
    videoError=false;
    win.classList.remove('movie');
    video.src=source;
  }
  if(useMovie && running) {
    video.play().catch(error => {
      if(error.name!=='AbortError' && source===video.getAttribute('src')) { paused=true; labels(); }
    });
  } else video.pause();
  win.classList.toggle('movie',useMovie && video.readyState>=2);
  preview?.update({wave:Number($('wave').value),daylight:mode==='day'?56:17,paused});
  labels();
}
video.onloadeddata=()=>win.classList.toggle('movie',mode==='mac'||fallback);
video.onerror=()=>{videoError=true;win.classList.remove('movie');labels()};
function still() {
  fallback=true;
  for(const b of document.querySelectorAll('[data-mode]')) if(b.dataset.mode==='sunset') b.hidden=true;
  if(mode!=='mac') select('day'); else playback();
}
function select(name){
  mode=name;
  for(const b of document.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
  playback();
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>select(b.dataset.mode));
$('motion').onclick=()=>{paused=!paused;playback()};
function settings(show){
  $('tune').setAttribute('aria-expanded',String(show));$('controls').hidden=!show;
}
$('tune').onclick=()=>settings($('controls').hidden);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('controls').hidden){settings(false);$('tune').focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('#controls,#tune'))settings(false)});
for(const id of ['wave','alpha']) $(id).oninput=()=>{
  const v=Number($(id).value);
  document.querySelector('output[for='+id+']').value=v+(id==='alpha'?'%':'');
  if(id==='wave')preview?.update({wave:v});
  else win.style.setProperty('--alpha',v/100);
};
const strings = [...document.querySelectorAll('[data-en]')].map(el=>[el,el.innerHTML]);
function language(english){
  en=english;
  document.title=en?'Open Sea for Codex · Live ocean and Mac wallpapers':'Open Sea for Codex · 实时海洋皮肤与 Mac 动态壁纸';
  for(const [el,zh] of strings) {
    if(en)el.textContent=el.dataset.en; else el.innerHTML=zh;
  }
  document.documentElement.lang=en?'en':'zh-CN';
  $('lang').textContent=en?'中文':'EN';
  $('lang').setAttribute('aria-label',en?'简体中文':'English');
  $('guide').href=$('guide').href.replace(/INSTALL\.(zh|en)/,'INSTALL.'+(en?'en':'zh'));
  labels();
}
$('lang').onclick=()=>language(!en);
language(new URLSearchParams(location.search).get('lang')==='en');
for(const el of document.querySelectorAll('.glass')) el.onpointermove=e=>{
  if(reduce.matches)return;
  const bbox=el.getBoundingClientRect();
  el.style.setProperty('--glint',(e.clientX-bbox.left)/bbox.width*100+'%');
};
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;playback()}).observe(win);
document.addEventListener('visibilitychange',playback);
reduce.addEventListener('change',()=>{if(reduce.matches){paused=true;playback()}});
const script=document.createElement('script');
script.src='ocean.js';
script.onerror=still;
script.onload=()=>{
  try{
    preview=window.openSeaPreview.create($('sea'),{wave:56,daylight:17,paused},state=>{
      if(state.state==='ready') $('sea').classList.add('ready');
      if(state.state==='error' && !fallback)still();
    });
    playback();
  }catch{still()}
};
document.head.append(script);
