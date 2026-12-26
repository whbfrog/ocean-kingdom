// Separate audio bus: muting animal calls must not stop the park score.
const song={enabled:true,active:null,buffers:new Map(),started:false,pending:null,last:null,startedAt:0,level:68,off:new Set(),mix:null};
try{song.enabled=localStorage.getItem('cove-soundtrack-1')!=='off'}catch{}
const zones={park:'园区漫步',dshow:'海豚剧场',bshow:'白鲸剧场',lshow:'海狮剧场'};
try{
 let prefs=JSON.parse(localStorage.getItem('cove-mixer-1'));
 if(prefs&&Number.isFinite(prefs.level)&&Array.isArray(prefs.off)){
  song.level=clamp(prefs.level,0,100);
  song.off=new Set(prefs.off.filter(id=>id in zones))
 }
}catch{}
function saveMix(){
 try{
  localStorage.setItem('cove-soundtrack-1',song.enabled?'on':'off');
  localStorage.setItem('cove-mixer-1',JSON.stringify({level:song.level,off:[...song.off]}))
 }catch{}
}
function musicArea(){
 return model.current?.kind==='stage'?model.current.id:'park'
}
function musicUI(){
 const b=$('music'),a=musicArea(),name=coveScore.scenes[a].name;
 const on=song.enabled&&!song.off.has(a)&&song.level>0;
 b.dataset.track=a;b.dataset.playing=song.active?.id===a&&on?'yes':'no';
 b.setAttribute('aria-pressed',String(on));
 b.setAttribute('aria-label',(on?'关闭音乐':'开启音乐')+' · '+name);
 b.querySelector('span').textContent=on?(song.started?name:'音乐开启'):song.enabled&&song.off.has(a)?'本区静音':'音乐关闭';
 b.title=(on?'关闭':'开启')+'背景音乐 (B) · '+name;
 for(let el of $('tracks').children){
  el.setAttribute('aria-pressed',String(!song.off.has(el.dataset.id)));
  el.classList.toggle('active',a===el.dataset.id)
 }
 $('mixVolume').value=song.level;$('mixLevel').textContent=song.level+'%';
 $('mixHint').textContent=!song.enabled?'音乐总开关已关闭，点音符恢复。':song.level===0?'音乐音量为零。':song.off.has(a)?'当前区域已静音。':'切换场馆时自动换曲。'
}
function fadeSong(live,seconds=.843){
 if(!live)return;
 let t=soundscape.ctx.currentTime,vol=live.gain.gain;
 vol.cancelScheduledValues(t);vol.setValueAtTime(vol.value,t);
 vol.linearRampToValueAtTime(0,t+seconds);live.src.stop(t+seconds+.023)
}
function composeInBackground(a){
 if(!window.Worker)return Promise.resolve(coveScore.render(a));
 return new Promise(resolve=>{
  let uri=URL.createObjectURL(new Blob([buildCoveScore.toString(),
    ';let song=buildCoveScore().render('+JSON.stringify(a)+');postMessage(song,[song.L.buffer,song.R.buffer])'],{type:'text/javascript'})),w;
  const end=v=>{URL.revokeObjectURL(uri);w?.terminate();resolve(v||coveScore.render(a))};
  try{w=new Worker(uri);w.onmessage=e=>end(e.data);w.onerror=e=>{e.preventDefault();end(null)}}catch{end(null)}
 })
}
function scoreChange(){
 if(film)return;
 musicUI();
 let c=soundscape.ctx;
 if(!c)return;
 if(!song.mix){song.mix=c.createGain();song.mix.gain.value=0;song.mix.connect(c.destination)}
 const a=song.enabled&&!song.off.has(musicArea())&&!document.hidden?musicArea():null;
 song.mix.gain.setTargetAtTime(a?song.level/68:0,c.currentTime,.019);
 if(a===song.pending&&a)return;
 if(a===song.active?.id){song.pending=null;return}
 if(song.request!==undefined)clearTimeout(song.request);
 song.pending=a;
 if(!a){
  fadeSong(song.active,.093);song.active=null;return
 }
 song.request=setTimeout(async()=>{
  if(song.pending!==a||!song.enabled||document.hidden)return;
  let buffer=song.buffers.get(a);
  if(!buffer){
   let {rate,L,R}=await composeInBackground(a);
   if(song.pending!==a||!song.enabled||document.hidden)return;
   buffer=c.createBuffer(2,L.length,rate);buffer.copyToChannel(L,0);buffer.copyToChannel(R,1);
   if(song.buffers.size>=2){for(let k of song.buffers.keys())if(k!=='park')song.buffers.delete(k)}
   song.buffers.set(a,buffer)
  }
  let src=c.createBufferSource(),gain=c.createGain(),now=c.currentTime;
  src.buffer=buffer;src.loop=true;src.connect(gain).connect(song.mix);
  gain.gain.setValueAtTime(0,now);
  gain.gain.linearRampToValueAtTime(a==='park'?.262:.354,now+.8);
  let offset=Math.max(0,a==='park'?tickTime:(model.current?.stageTiming?.last??tickTime))%buffer.duration;
  src.start(now,offset);
  src.onended=()=>{src.disconnect();gain.disconnect()};
  fadeSong(song.active);
  song.pending=null;song.active={id:a,src,gain,now,offset};song.started=true;musicUI()
 },5)
}
function scoreClock(g,t){
 let a=song.active,c=soundscape.ctx;
 let ref=g.stageTiming??={last:t,off:0};
 if(a&&c&&a.id===g.id&&c.state==='running'){
  ref.last=a.offset+c.currentTime-a.now;ref.off=ref.last-t
 }else ref.last=t+ref.off;
 return ref.last
}
function bindMusic(){
 const panel=$('mixPanel'),menu=$('mixMenu');
 const reveal=value=>{panel.hidden=!value;menu.setAttribute('aria-expanded',String(value))};
 menu.onclick=()=>reveal(panel.hidden);
 $('mixClose').onclick=()=>{reveal(false);menu.focus({preventScroll:true})};
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!$('musicBox').contains(e.target))reveal(false)},true);
 for(const [id,label] of Object.entries(zones)){
  let btn=document.createElement('button');btn.type='button';btn.dataset.id=id;
  btn.innerHTML=label+'<small>'+coveScore.scenes[id].name+'</small><i aria-hidden="true"></i>';
  btn.onclick=()=>{
   if(song.off.has(id))song.off.delete(id);else song.off.add(id);
   saveMix();scoreChange()
  };
  $('tracks').append(btn)
 }
 $('mixVolume').oninput=e=>{
  song.level=Number(e.target.value);
  if(song.level>0&&!song.enabled){song.enabled=true;listen()}
  saveMix();scoreChange()
 };
 musicUI();
 $('music').onclick=()=>{
  let a=musicArea();
  song.enabled=$('music').getAttribute('aria-pressed')!=='true';
  if(song.enabled){
   if(song.level===0)song.level=68;
   song.off.delete(a);listen()
  }
  saveMix();scoreChange()
 };
 document.addEventListener('visibilitychange',scoreChange)
}
window.scoreState=()=>({enabled:song.enabled,active:song.active?.id||null,area:musicArea(),state:soundscape.ctx?.state,level:song.level,off:[...song.off],volume:(song.active?.gain.gain.value||0)*(song.mix?.gain.value??0),seconds:song.active?.src.buffer.duration||0})
