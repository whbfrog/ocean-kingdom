const ride={on:false,mode:'walk',state:{s:0,t:0,v:0,a:0},seat:-1,lookX:0,lookY:0,last:0,head:0,keys:new Set(),quiet:false,steady:false,clock:wing.main,audio:null,hide:false,pixels:1,frames:0,elapsed:0,recent:0,xr:null};
function seatPose(time,seat=ride.seat,profile=ride.clock){
 const state=wing.state(time,profile),{s,v,t,a}=state;
 const row=abs(seat)===2?7:0,w=seat===0?0:(row?2.747:1.735)*Math.sign(seat);
 const d=s-row*wing.span,base=wing.frame(d),k=v/30;
 const kf=wing.at(d,wing.loads),side=wing.at(d,wing.sides);
 // The train can be on multiple slopes at once. Evaluate the accelerometer at
 // the chosen seat, including centripetal and tangential effects of the roll.
 const pose=i=>railPoint(wing.frame(i),w,row?1.102:seat?.97:1.04,seat?(row?.282:.312):1.14);
 const center=pose(d),front=pose(d+1.65),back=pose(d-1.65);
 const acceleration=front.clone().add(back).addScaledVector(center,-2).multiplyScalar(v*v/2.7225)
   .addScaledVector(front.sub(back),a/3.3).add(V(0,9.80665,0));
 let force=acceleration.dot(base.u)/9.80665;
 let lateral=acceleration.dot(base.r)/9.80665;
 const tunnel=wingCave(d);
 const amp=ride.steady||ride.xr?0:smooth(v/1.41);
 let jitter=amp*(.05+k*k)*(1+.13*abs(kf)),clack=amp*(d>wing.tags.catch&&d<wing.tags.crest+14?1:0);
 let pressure=clamp(kf-1,-1.7,3.6);
 center.addScaledVector(base.u,-pressure*.023*amp+jitter*(.0048*sin(d*2.7)+.0026*sin(38.9*t))+.0037*clack*sin(d*23.1))
       .addScaledVector(base.r,-clamp(side,-1,1)*.043*amp+.0027*jitter*sin(29*t))
       .addScaledVector(base.d,-.0067*a*amp);
 // Use a small rotational look-ahead without overriding the actual track bank.
 const q=base.q.clone().slerp(wing.frame(d+1.1+1.15*k).q,ride.xr?0:.34);
 const drop=smooth((d-wing.tags.crest+13)/14)*(1-smooth((d-wing.tags.crest-6)/17));
 const lift=clamp(base.d.y,0,.65);
 const dip=-.117-.178*lift-.183*drop-.016*pressure*amp+.0043*jitter*sin(24.7*t)+.0025*clack*sin(d*22.6);
 let forward=seat===0?-.044:row?.029:0;
 if(!ride.xr)q.multiply(new T.Quaternion().setFromEuler(new T.Euler(
    dip+forward+ride.lookY,ride.lookX+Math.sign(seat)*(row?-.275:.115)+.0029*jitter*sin(t*32.31),
    amp*(.0095*side+.0026*k*sin(19*t)),'YXZ')));
 const fov=cam.aspect<.87?87+9*k*amp:71+8*k*amp;
 return {...state,center,q,fov,force,lateral,tunnel,d,k}
}
function wingCave(s){
 let x=min(abs(s-wing.tags.under1),abs(s-wing.tags.under2));
 return smooth((15-x)/5)
}
function flightPhase(s){
 const k=wing.tags;
 return s<k.catch?'出站左转':s<k.crest-7?'链条提升':s<k.release+1?'越过坡顶':s<k.pond+14?'首次俯冲':
 s<k.dive+67?'俯冲回环':s<k.splash-36?'马蹄回转':s<k.splash+22?'贴水飞掠':
 s<k.zero+39?'零重力翻滚':s<k.trim-5?'倾斜转弯':s<k.trim+24?'中途制动':s<k.under1+15?'穿越石桥':
 s<k.inline-33?'林间急弯':s<k.inline+34?'轴线翻滚':s<k.under2+18?'穿越隧道':s<wing.brake?'左旋盘绕':
 s<k.final+7?'末段制动':'缓行回站'
}
const wingTime=t=>{const sec=Math.floor(t+1e-5);return floor(sec/60)+':'+String(sec%60).padStart(2,'0')};
function flightDraw(time){
 let p=ride.state=seatPose(time);
 if(ride.mode==='ready'&&!ride.chosen&&!film&&!ride.xr){
  const mark=wing.frame(-2.21);
  p.center=railPoint(wing.frame(6.61),2.875,1.83,.14);
  p.q.setFromRotationMatrix(new T.Matrix4().lookAt(p.center,railPoint(mark,cam.aspect>1.1?1.914:.12,cam.aspect<1?-.643:.45),up));
  p.q.multiply(new T.Quaternion().setFromEuler(new T.Euler(ride.lookY,ride.lookX,0,'YXZ')));
  p.fov=cam.aspect<1?83:54;
 }
 let q=p.center;
 ride.audio?.update(p,ride.mode==='playing'&&!document.hidden&&!ride.quiet);
 if(!film){
  const update=(id,txt)=>{let n=$(id);if(n.textContent!==txt)n.textContent=txt};
  update('kmh',String(Math.round(p.v*3.6)));update('gravity',p.force.toFixed(1));update('elevation',String(Math.round(wing.at(p.d,wing.H))));
  update('sectionName',ride.mode==='paused'?'已暂停':flightPhase(p.d));
  update('wingElapsed',wingTime(p.t)+' / '+wingTime(ride.clock.duration));
  $('progressWing').firstElementChild.style.transform='scaleX('+p.t/ride.clock.duration+')';
  $('wingSkip').hidden=p.s>=wing.tags.crest-6||ride.mode==='ready';
 }
 draw(tickTime,q.x,q.y,q.z,0,0,p.fov,nite,dusk,p);
 ride.frames++;
 return p
}
function showDeck(){
 ride.dirty=true;
 const ready=ride.mode==='ready'||ride.mode==='done',end=ride.mode==='done';
 document.body.classList.toggle('aboard',ride.on);
 $('wings').hidden=!ride.on;$('inFlight').hidden=ready;$('platform').hidden=!ready;
 $('wingHide').hidden=ready;$('wingShow').hidden=!ride.hide||ready;
 $('wings').classList.toggle('clearView',ride.hide&&!ready);
 $('wingHold').innerHTML=icon(ride.mode==='playing'?'pause':'play');
 $('wingHold').setAttribute('aria-label',ride.mode==='playing'?'暂停':'继续乘坐');
 $('wingMute').innerHTML=icon(ride.quiet?'mute':'volume');$('wingMute').setAttribute('aria-pressed',String(!ride.quiet));
 $('wingLight').innerHTML=icon(nite?'moon':'sun');
 $('wingPace').lastElementChild.textContent=ride.clock===wing.main?'标准 2:00':'慢速回站 2:30';
 $('wingPace').title=ride.clock===wing.main?'改为慢速回站，全程 2 分 30 秒':'改为标准时长，全程 2 分钟';
 $('steady').setAttribute('aria-pressed',String(ride.steady));
 $('launchWing').lastElementChild.textContent=end?'再坐一圈':'发车';
 const touch=innerWidth<=680||matchMedia('(pointer:coarse)').matches;
 const hint=touch?'拖动环顾，轻点画面收起面板，点左下角暂停。':'拖动环顾，空格暂停，按 C 收起面板。';
 $('wingHelp').textContent=end?'已回站　·　1,278 米　·　'+wingTime(ride.clock.duration)+'　·　3 次翻转':hint+'含高速翻转。';
 for(let n of $('seats').children)n.setAttribute('aria-pressed',String(+n.dataset.place===ride.seat));
}
function enterWing(){
 if(ride.on)return;
 if(model.map)openMap(false);
 model.keys.clear();model.joy=[0,0];resetFollow();stopVoices();
 position.set(rideSite.x,eyeHeight,rideSite.z);yaw=-rideSite.a;pitch=.24;zoom=1;
 model.selected=rideSite;model.autoLevel=null;model.collapsed=false;model.detail=false;
 ride.on=true;ride.chosen=false;ride.mode='ready';ride.state=wing.state(0);ride.hide=false;
 ride.pixels=1;ride.frames=ride.recent=ride.elapsed=0;
 ride.lookX=ride.lookY=ride.head=0;ride.keys.clear();ride.last=performance.now();
 $('help').hidden=true;syncPanel();scoreChange();showDeck();canvas.focus({preventScroll:true});
 if(!film)flightDraw(0)
}
function exitWing(toMap=false){
 if(!ride.on)return;
 if(seatLink){
  const u=new URL(location.href);u.hash='at='+[rideSite.x,rideSite.z,-rideSite.a,.24].map(v=>v.toFixed(4)).join(',');u.searchParams.delete('seatview');u.searchParams.delete('resume');u.searchParams.set('return',toMap===true?'map':'gate');location.replace(u.href);return
 }
 if(ride.xr)ride.xr.end().catch(()=>{});
 ride.audio?.dispose();ride.audio=null;ride.on=false;ride.mode='walk';ride.keys.clear();
 ride.pixels=1;
 if(cam.parent)cam.removeFromParent();ride.lookX=ride.lookY=0;ride.hide=false;
 showDeck();resize();model.keys.clear();syncPanel();scoreChange();
 canvas.focus({preventScroll:true})
}
function changeSeat(n){
 ride.seat=n;ride.chosen=true;ride.lookX=ride.lookY=0;showDeck();
 if(!ride.hide&&(ride.mode==='playing'||ride.mode==='paused')){
  const banner=$('seatNote');banner.hidden=false;
  banner.textContent=$('seats').querySelector('[aria-pressed=true]').textContent;
  clearTimeout(ride.note);ride.note=setTimeout(()=>banner.hidden=true,1330)
 }
}
function launchWing(){
 if(!ride.on)return;
 if(ride.mode==='done'||ride.mode==='ready'){ride.state=seatPose(0);ride.lookX=ride.lookY=0}
 ride.last=performance.now();
 ride.mode='playing';listen();ride.audio??=createRailAudio();showDeck();canvas.focus({preventScroll:true})
}
function holdWing(){
 if(!ride.on)return;
 if(ride.mode==='playing'){ride.mode='paused';ride.audio?.update(ride.state,false);ride.hide=false;showDeck()}
 else launchWing()
}
function resetRide(){
 if(ride.xr)ride.xr.end().catch(()=>{});
 ride.mode='ready';ride.audio?.update(ride.state,false);ride.hide=false;ride.state=wing.state(0);
 ride.chosen=false;ride.lookX=ride.lookY=0;showDeck()
}
function skipWing(){
 if(ride.mode==='ready'||ride.mode==='done')launchWing();
 let top=ride.clock.times[Math.round((wing.tags.crest-4)/wing.ds)];
 if(ride.state.t<top){ride.last=performance.now();ride.lookX=ride.lookY=0;ride.state=seatPose(top);ride.dirty=true}
}
function animateWing(t){
 if(!ride.on||document.hidden)return;
 const dt=max(0,(t-ride.last)*.001);
 if(dt<.012&&!ride.xr)return;ride.last=t;
 let keys=ride.keys,dx=keys.has('ArrowLeft')-keys.has('ArrowRight'),dy=keys.has('ArrowUp')-keys.has('ArrowDown');
 if(!ride.xr&&ride.mode!=='playing'&&!ride.dirty&&!dx&&!dy)return;
 ride.dirty=false;
 if(dx||dy){
  ride.lookX=clamp(ride.lookX+1.5*dt*dx,-2.04,2.04);ride.lookY=clamp(ride.lookY+1.32*dt*dy,-1.27,1.29);ride.head=t+720
 }else if(t>ride.head&&ride.mode==='playing'){
  ride.lookX*=exp(-dt*3.67);ride.lookY*=exp(-dt*3.67)
 }
 let s=ride.state.t;
 if(ride.mode==='playing'){
  // On a busy integrated GPU keep the ride clock independent of resolution.
  // Only reduce the drawing buffer after a sustained slowdown, never in XR.
  if(!ride.xr&&!film&&ride.pixels>.69&&dt<.45){
   ride.elapsed+=dt;ride.recent++;
   if(ride.elapsed>=3.4){
    if(ride.recent/ride.elapsed<26&&canvas.width*canvas.height>390000){
     ride.pixels=max(.685,ride.pixels*.833);resize()
    }
    ride.elapsed=ride.recent=0
   }
  }
  tickTime+=dt;s+=dt;
  if(s>=ride.clock.duration){s=ride.clock.duration;ride.mode='done';ride.hide=false;showDeck();if(ride.xr)ride.xr.end().catch(()=>{})}
 }
 flightDraw(s)
}
async function beginWingXR(){
 if(ride.xr)return;
 try{
  const session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});
  R.xr.enabled=true;R.xr.setReferenceSpaceType('local');
  ride.xr=session;ride.rig=new T.Group();ride.rig.add(cam);cam.position.set(0,0,0);cam.quaternion.identity();
  session.addEventListener('end',()=>{
   R.setAnimationLoop(null);R.xr.enabled=false;cam.removeFromParent();ride.xr=null;ride.rig=null;
   if(ride.mode==='playing')holdWing();resize()
  },{once:true});
  session.addEventListener('select',holdWing);
  await R.xr.setSession(session);
  if(ride.mode!=='playing')launchWing();
  R.setAnimationLoop(t=>{if(ride.on&&ride.xr)animateWing(t)})
 }catch(e){
  if(ride.xr)ride.xr.end().catch(()=>{});$('wingXR').textContent='VR 不可用'
 }
}
window.saveRide=()=>{
 if(!ride.on)return null;
 if(ride.mode==='playing')holdWing();
 return [ride.mode,ride.state.t.toFixed(4),ride.seat,ride.clock.duration,+ride.quiet,+ride.steady,nite,dusk].join(',')
};
function restoreRide(){
 const url=new URL(location.href),saved=url.searchParams.get('resume');
 if(!saved)return;
 const [mode,time,seat,seconds,quiet,steady,night,twilight]=saved.split(',');
 if(!['paused','ready','done'].includes(mode)||!Number.isFinite(+time)||![-1,1,-2,0].includes(+seat))return;
 ride.quiet=quiet==='1';ride.steady=steady==='1';ride.clock=seconds==='150'?wing.long:wing.main;
 nite=night==='1'?1:0;dusk=twilight==='1'?1:0;
 ride.seat=+seat;ride.chosen=true;ride.mode=mode;
 tickTime=clamp(+time,0,ride.clock.duration);
 showDeck();flightDraw(tickTime);
 if(mode==='paused'){
  const label=$('seatNote');label.hidden=false;label.textContent='已恢复进度，点播放继续';
  clearTimeout(ride.note);ride.note=setTimeout(()=>label.hidden=true,4200)
 }
 url.searchParams.delete('resume');try{history.replaceState(null,'',url.href)}catch{}
}
function bindRide(){
 $('wings').addEventListener('click',e=>{if(e.detail>0&&ride.on&&e.target.closest('button'))canvas.focus({preventScroll:true})});
 $('board').onclick=enterWing;$('launchWing').onclick=launchWing;
 $('leaveWing').onclick=exitWing;$('wingHold').onclick=holdWing;
 $('wingReset').onclick=resetRide;$('wingSkip').onclick=skipWing;
 $('wingMute').onclick=()=>{ride.quiet=!ride.quiet;showDeck()};
 $('wingLight').onclick=()=>{$('lighting').click();showDeck()};
 $('wingScreen').onclick=()=>$('full').click();$('wingScreen').hidden=!document.fullscreenEnabled;
 $('wingHide').onclick=$('wingShow').onclick=()=>{ride.hide=!ride.hide;showDeck()};
 $('wingView').onclick=()=>{let seats=[-1,1,-2,0];changeSeat(seats[(seats.indexOf(ride.seat)+1)%4])};
 $('wingPace').onclick=()=>{ride.clock=ride.clock===wing.main?wing.long:wing.main;if(ride.mode==='done')resetRide();showDeck()};
 $('steady').onclick=()=>{ride.steady=!ride.steady;showDeck()};
 for(let n of $('seats').children)n.onclick=()=>changeSeat(+n.dataset.place);
 const pts=Array.from(wing.H).filter((_,i)=>i%21===0).map((y,j)=>[j*21*155/wing.N,53-y*.921]).map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' ');
 $('profile').innerHTML='<svg viewBox="0 0 158 58" aria-hidden="true"><path d="M0 55 L'+pts+' L155 55Z" style="fill:#9bf3c817;stroke:none"/><polyline points="'+pts+'"/><circle cx="'+(155*wing.tags.crest/wing.L)+'" cy="6.9" r="3.6" fill="#f9cc80" stroke="none"/></svg>';
 if(navigator.xr&&R.xr)navigator.xr.isSessionSupported('immersive-vr').then(ok=>{$('wingXR').hidden=!ok}).catch(()=>{});
 $('wingXR').onclick=beginWingXR;
 let pointer=null;
 canvas.addEventListener('pointerdown',e=>{
   if(!ride.on)return;
  pointer={x:e.clientX,y:e.clientY,id:e.pointerId,travel:0};ride.head=Infinity;canvas.setPointerCapture(e.pointerId)
 });
 canvas.addEventListener('pointermove',e=>{
  if(!ride.on||!pointer||e.pointerId!==pointer.id)return;
  const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer.x=e.clientX;pointer.y=e.clientY;pointer.travel+=abs(dx)+abs(dy);ride.dirty=true;
  ride.lookX=clamp(ride.lookX-dx*.0054,-2.4,2.4);ride.lookY=clamp(ride.lookY-dy*.0054,-1.26,1.37)
 });
 function release(e){
  if(pointer&&e.pointerId===pointer.id){
   if(pointer.travel<6&&ride.on&&ride.mode==='playing')$('wingHide').click();
   pointer=null;ride.head=performance.now()+921
  }
 }
 for(let type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,release);
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const k=e.code;
  if(!ride.on){if(k==='KeyR'&&!e.repeat)enterWing();return}
  if(k==='Tab'||k==='Enter'||k==='Space'&&e.target.tagName==='BUTTON')return;
  if(/^Arrow/.test(k)){ride.keys.add(k);e.preventDefault();return}
  if(e.repeat)return;
  if(k==='Space'){e.preventDefault();holdWing()}
  if(k==='Escape'){e.stopImmediatePropagation();exitWing()}
  if(k==='KeyM'){e.stopImmediatePropagation();exitWing(true);if(!seatLink)openMap(true)}
  if(k==='KeyL')$('wingLight').click();
  if(k==='KeyV')$('wingMute').click();
  if(k==='KeyR')resetRide();
  if(k==='KeyF')$('wingScreen').click();
  if(k==='KeyC'&&['playing','paused'].includes(ride.mode))$('wingHide').click();
  if(k==='KeyJ'&&ride.mode==='playing')skipWing();
  if(['Digit1','Digit2','Digit3','Digit4'].includes(k))changeSeat([-1,1,-2,0][Number(k.slice(-1))-1])
 },true);
 window.addEventListener('keyup',e=>ride.keys.delete(e.code));
 window.addEventListener('blur',()=>ride.keys.clear());
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&ride.mode==='playing'&&!ride.xr)holdWing();
  ride.last=performance.now()
 });
 if(seatLink){enterWing();restoreRide()}
 else{
  let restore=new URLSearchParams(location.search).get('return');
  if(restore==='map'||restore==='gate'){
   model.selected=rideSite;if(restore==='map')openMap(true);
   try{const u=new URL(location.href);u.searchParams.delete('return');history.replaceState(null,'',u.href)}catch{}
  }
 }
}
window.rideState=()=>({
 mode:ride.mode,seat:ride.seat,time:ride.state.t,distance:ride.state.s,speed:ride.state.v*3.6,load:ride.state.force,
 duration:ride.clock.duration,phase:flightPhase(ride.state.d??0),effects:!!ride.audio&&!ride.quiet,
 hidden:ride.hide,seatHeight:ride.state.center?.y,roll:ride.state.q?.toArray(),supports:aviary.supports.length,frames:ride.frames
});
if(film)window.rideFrame=(t,seat=-1,n=0,s=0,slow=false)=>{
 ride.on=true;ride.seat=seat;ride.clock=slow?wing.long:wing.main;nite=n;dusk=s;tickTime=t;
 flightDraw(t);return window.rideState()
}
