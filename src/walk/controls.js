const $=s=>document.getElementById(s);
const symbols={
 coaster:'<path d="M2 18c4 0 5-14 10-14s5 13 10 13M2 21h20M7 21V12m5 9V7m5 14v-8M3 7l2 2 3-4-2-2Z"/>',
 back:'<path d="M20 12H4l6-6M4 12l6 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 chair:'<path d="M4 4a2 2 0 0 1 4-1l2 10h8l3 6H6L3 6Zm2 15v2m13-2v2"/>',
 volume:'<path d="M4 9h4l5-4v14l-5-4H4Zm12 0q3 3 0 6m3-9q6 6 0 12"/>',
 mute:'<path d="M4 9h4l5-4v14l-5-4H4Zm12 0 6 6m0-6-6 6"/>',
 play:'<path d="m6 4 14 8-14 8Z"/>',pause:'<path d="M6 5h4v14H6Zm8 0h4v14h-4Z"/>',
 replay:'<path d="M4 11a8 8 0 1 1 1 5m-1-5 5-1m-5 1-1-5"/>',skip:'<path d="m5 5 11 7-11 7Zm14 0v14"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/>',
 walk:'<circle cx="14" cy="4" r="1.9"/><path d="m5 12 2-3 5-2 3 4 4 1m-7-4-2 6 5 3 1 5M9 16l-1 3-4 2"/>',
 pin:'<path d="m3 10 18-7-7 18-2-8Z"/>',
 x:'<path d="m6 6 12 12M6 18 18 6"/>',full:'<path d="M8 4H4v4m12-4h4v4m0 8v4h-4M4 16v4h4"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4 12H2m20 0h-2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 moon:'<path d="M20.5 14A8.8 8.8 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z"/>',
 up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',
 home:'<path d="M3 11 12 3l9 8M5.5 9v11h13V9M10 20v-6h4v6"/>',
 shark:'<path d="M2 7 7 11l4-2 1-4 3 3c4 0 6 2 7 4-2 3-7 4-9 3l-3 3 .2-4-3-1-5 4 1.4-5Z"/><circle cx="17.8" cy="11.4" r=".65"/>',
 dolphin:'<path d="M2.5 15Q5 7 10 7L9 4l5 2q6 0 6 4l2 1q-3 2-6 1l-4 4 .7-4Q7 11 5 16l2 3-5-1Z"/>',
 penguin:'<path d="M7 9Q7 2 12 2t5 7q6 12-5 12T7 9Z"/><path d="M8 18Q7 9 12 10t4 8M10.5 7l1.5 1 1.5-1m-5 15 2-1m5 1-2-1"/>',
 bear:'<path d="M5 9a3 3 0 0 1 4-4q3-1 6 0a3 3 0 0 1 4 4q5 11-7 11T5 9Z"/><ellipse cx="12" cy="15" rx="4" ry="3"/><path d="M9 10h.2m5.6 0h.2m-4 4h2"/>',
 star:'<path d="m12 2 2.6 6.5 7.1.5-5.4 4.6 1.8 7-6.1-4-6 4 1.6-7L2.3 9l7-.5Z"/>',
 bird:'<path d="M7 12q-4 9 5 8t8-8q-5 4-6-5-2-7-6-2L2 9h7l2 5M10 20v2m5-2v2"/>',
 ray:'<path d="M2 14Q9 6 12 6t10 8q-10-5-10 3-1-7-10-3Zm10 3q2 5 6 4"/>',
 show:'<path d="M2 17q3-2 5 0t5 0 5 0 5 0M4 21h16M3 13V4q9-3 18 0v9M12 5v7m-3-2 3 3 3-3"/>',
 walrus:'<path d="M5 15Q2 3 12 3t7 12M5 13q0-5 7-2 7-3 7 2t-7 1q-7 3-7-1ZM6 15l3 7v-6m9-1-3 7v-6M9 8h.1m5.9 0h.1"/>'
};
symbols.lion=symbols.otter=symbols.bear;symbols.manatee=symbols.beluga=symbols.dolphin;
const icon=id=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(symbols[id]||symbols.shark)+'</svg>';
const normAngle=a=>atan2(sin(a),cos(a));
const where=()=>[position.x,position.z];
const model={current:null,selected:shark,collapsed:false,near:null,map:false,detail:true,follow:null,keys:new Set(),joy:[0,0],step:0,pace:1,free:0,travelled:0,focus:null};
const duration=path=>path?.slice(1).reduce((l,p,i)=>l+distance2(path[i],p),0)??0;
let routeLine=null,mapRoute=null;
const coord=p=>p[0].toFixed(1)+','+p[1].toFixed(1);
function refreshMap(){
 let query=model.selected;
 mapRoute=route(where(),query.view);
 let svg='<defs><pattern id="forest" width="15" height="18" patternUnits="userSpaceOnUse"><circle cx="5" cy="6" r="3.45" fill="#b2ccb2" opacity=".34"/><circle cx="11" cy="13" r="2.8" fill="#bfd6bd" opacity=".43"/></pattern></defs><rect x="-300" y="-256" width="600" height="620" fill="url(#forest)"/>';
 const path=(ps,w,c,extra='')=>'<polyline fill="none" stroke="'+c+'" stroke-width="'+w+'" points="'+ps.map(coord).join(' ')+'" '+extra+'/>';
 let shore=ringPath.map((p,i)=>{let q=bank(i/190,-11);return [q.x,q.z]});
 svg+='<polygon fill="#82c9d1" points="'+shore.map(coord).join(' ')+'"/>';
 for(let [w,p] of [[21,[...ringPath,ringPath[0]]],...boulevards])svg+=path(p,w,'#fffef5');
 svg+='<ellipse cx="0" cy="171" rx="12" ry="16" fill="#87ae88"/><text x="0" y="20" fill="#246976" text-anchor="middle" font-size="16" letter-spacing="2">横琴海</text>';
 for(let g of halls)svg+='<rect x="'+(-g.w/2)+'" y="'+(-g.d-g.l)+'" width="'+g.w+'" height="'+(g.d+g.l)+'" rx="6" fill="#acb9ab" transform="translate('+g.x+' '+g.z+') rotate('+(-g.a/DEG)+')"/>';
 let rideSelected=query===rideSite;
 const ribbon=wing.path.filter((p,i)=>i%18===0).map(p=>[p.x,p.z]);
 svg+=path(ribbon,rideSelected?3.6:2.3,rideSelected?'#539b49':'#7caa7e','opacity=".83"');
 $('park').setAttribute('viewBox',rideSelected?'-268 -245 623 604':'-268 -245 536 604');
 $('quick').innerHTML=icon(rideSelected?'coaster':'pin')+(rideSelected?'上车选座':'直达门口');
 if(mapRoute)svg+=path(mapRoute,5.1,'#fff')+path(mapRoute,3.6,'#087665','stroke-dasharray="6 5"');
 const labels={coaster:[157,-135],entry:[50,296],shark:[0,-222],dolphin:[98,164],care:[157,85],manatee:[166,42],dshow:[199,128],bshow:[-163,-183],beluga:[-75,-180],bear:[-165,-64],penguin:[-164,-19],otter:[-168,25],ray:[-156,61],touch:[-60,83],walrus:[-123,111],lion:[-85,153],lshow:[-196,166],bird:[-107,208]};
 for(let g of sites){
  let [x,z]=labels[g.id],active=g===query,w=g.name.length*15.6+20;
  svg+='<g role="button" class="spot" aria-label="'+g.name+'" data-id="'+g.id+'">'+path([[x,z],[g.x,g.z]],1.6,'#49816f')+'<circle r="4.3" cx="'+g.x+'" cy="'+g.z+'" fill="'+(active?'#116556':'#64957d')+'"/><rect rx="10" x="'+(x-w*.5)+'" y="'+(z-12)+'" width="'+w+'" height="24" fill="'+(active?'#096a61':'#f8fffb')+'"/><text x="'+x+'" y="'+(z+5.3)+'" font-weight="600" text-anchor="middle" font-size="15.3" fill="'+(active?'#ffffff':'#264a49')+'">'+g.name+'</text></g>'
 }
 svg+='<g pointer-events="none" transform="translate('+position.x+' '+position.z+') rotate('+yaw/DEG+')"><circle r="16" fill="#e8502633"/><circle r="8.4" fill="white"/><path d="M0-14 7 7 0 4-7 7Z" fill="#e85026" stroke="white" stroke-width="1.7"/></g>';
 $('park').innerHTML=svg;
 $('picked').innerHTML=query.name+'<small>'+query.zone+' · '+(mapRoute?'沿路约 '+Math.round(duration(mapRoute))+' 米':'暂不可达')+'</small>';
 for(let el of $('catalog').children)el.classList.toggle('active',el.dataset.id===query.id)
}
function mapSelect(e){
 let el=e.target.closest('[data-id]');if(!el)return;
 model.selected=byId(el.dataset.id);refreshMap();
 if(el.matches('.spot'))$('catalog').querySelector('.active').scrollIntoView({block:'nearest'})
}
function openMap(show){
 model.keys.clear();model.joy=[0,0];model.map=show;document.body.classList.toggle('mapView',show);
 $('sheet').hidden=$('shade').hidden=!show;
 if(show){
  stopVoices();let list=sites.map(g=>[g,distance2(where(),g.view)]);
  $('catalog').innerHTML=list.map(([g,d])=>'<button data-id="'+g.id+'">'+icon(g.icon)+'<div><b>'+g.name+'</b><small>'+g.animal+'</small></div><span>'+(model.current===g?'在这里':'直线 '+Math.round(d)+' m')+'</span></button>').join('');
  refreshMap();$('catalog').querySelector('.active').scrollIntoView({block:'nearest'});$('close').focus({preventScroll:true})
 }else canvas.focus({preventScroll:true})
}
let leanOver=0,lookDown=0;
function trackOff(){
 if(model.target){zoom=model.oldZoom||1;model.target=null;leanOver=0;lookDown=0}
 $('track').classList.remove('on');$('track').textContent=model.current?.id==='touch'?'近看池底':'跟看动物';
}
function trackStart(picked=null){
 let g=model.current;if(!g)return;
 if(model.target){trackOff();model.focus=null;return}
 if(g.from(...where())[1]>g.from(...g.view)[1]+1.2){
  if(startFollow(g.view,g))model.follow.track=true;
  return
 }
 model.oldZoom=zoom;model.focus=null;model.free=0;
 let [x,z]=g.from(...where()),best=null,score=Infinity;
 for(let o of g.stars||[]){
  let p=o.position,s=abs(p.x-x)*.87+abs(z-p.z)*.31;
  if(s<score){score=s;best=o}
 }
 if(picked)best=picked;
 else if(g.animals?.length)best=nearestAnimal(g,model.pet)?.o||best;
 if(best?.userData.critter){model.pet=best.userData.critter.name;intro(g)}
 model.target={g,best};
 $('track').classList.add('on');$('track').textContent='自由观看'
}
function trackUpdate(dt){
 if(!model.target)return;
 let {g,best}=model.target;if(model.current!==g)return trackOff();
 let [x,z]=g.from(...where()),point=best?.position||V(0,1,-g.d-4.3);
 let tx=point.x,ty=point.y,tz=point.z;
 if(g.id==='bear')ty+=1.08;
 if(g.id==='penguin')ty+=.67;
 if(g.id==='otter')ty-=.45;
 if(['walrus','lion','otter','bird','lshow'].includes(g.id))ty+=.69;
 if(g.id==='touch'){tx=clamp(x,-8.2,8.2);ty=.45;tz=-g.d-1.56}
 if(g.kind==='stage'){tx=0;ty=g.id==='lshow'?4.004:2.894;tz=-g.d-6.77}
 let animal=best?.userData.critter;
 if(animal){let p=aimPoint(animal);[tx,tz]=g.from(p.x,p.z);ty=p.y}
 if(g.id==='lion'&&animal)ty+=.147;
 if(g.id==='ray'){
  lookDown=mix(lookDown,.593,1-exp(-dt*4.89));ty-=lookDown
 }
 let seaView=animal?.name==='绿海龟';
 if(seaView){
  const roomLeft=clamp(z+g.d-.49,0,.974);
  leanOver=mix(leanOver,roomLeft,1-exp(-dt*4.48));
  z-=leanOver;ty-=leanOver*.294
 }
 let d=hu(tx-x,z-tz),ky=1-exp(-dt*6.8);
 let angle=-g.a+atan2(tx-x,z-tz);
 yaw+=normAngle(angle-yaw)*ky;pitch=mix(pitch,atan2(ty-position.y,d)-.063,ky);
 let wide=g.id==='shark'?16:g.kind==='stage'?18:g.id==='dolphin'?4.9:g.id==='otter'||g.kind==='touch'?2.8:g.id==='penguin'?4:6.2;
 let f=clamp(2*Math.atan(wide/(2*d*max(.62,cam.aspect)))/DEG,29,80);
 if(g.id==='lshow'){
  f=clamp(2*Math.atan(max(5.63,7.71/max(.45,cam.aspect))/d)/DEG,34,96);
  pitch=mix(pitch,atan2(ty-position.y,d)-.064*f*DEG,1-exp(-dt*11))
 }
 if(animal){
  let bird=animal.name==='白鹈鹕',sea=animal.name==='绿海龟';
  let span=animal.span*(g.id==='lion'?1.117:bird?1.12+.143*envelope(lifeTime(animal,tickTime),.29,3.31,.57):1);
  f=clamp(2*Math.atan(span/(2*d*min(1.03,max(.61,cam.aspect))))/DEG,20,79);
  if(sea)f=cam.aspect<.85?clamp(2*Math.atan(1.022/(cam.aspect*hu(d,ty-position.y)))/DEG,30,68):clamp(2*Math.atan(.941/hu(d,ty-position.y))/DEG,19.95,43);
  if(g.id==='ray')f=clamp(2*Math.atan(1.48/(min(1.24,max(.44,cam.aspect))*hu(d,ty-position.y)))/DEG,24,84);
  let lead=g.id==='ray'?.21:g.id==='lion'?.134:sea?(cam.aspect<.85?.246:.187):bird?.102:.156;
  pitch=mix(pitch,atan2(ty-position.y,d)-lead*f*DEG,1-exp(-dt*18))
 }
 zoom=mix(zoom,clamp((cam.aspect<.85?83:66)/f,.87,3.35),1-exp(-dt*3.6))
}
function resetFollow(){
 if(model.target)trackOff();
 model.follow=null;model.focus=null;model.free=0;
 $('routeBar').hidden=true
}
function startFollow(p,g,exit=false){
 const path=route(where(),p);if(!path)return false;
 resetFollow();model.autoLevel=null;model.follow={path,i:1,g,exit,remaining:duration(path)};
 $('direction').textContent=exit?'离馆':g?g.name:'目的地';$('routeBar').hidden=false;
 $('help').hidden=true;model.detail=false;syncPanel();return true
}
function quick(g){
 if(g===rideSite){enterWing();return}
 resetFollow();position.set(g.gate[0],eyeHeight,g.gate[1]);yaw=-g.a;pitch=g===home?.255:g===shark?.54:g.type===4?.134:.237;zoom=1;model.selected=g;model.autoLevel=g===home?null:g;model.step=0;model.detail=true;model.collapsed=false;syncPanel()
}
function syncPanel(){
 let g=atSite(...where())||null;
 if(model.current!==g){
  stopVoices();soundscape.next=tickTime+1.32;model.pet=g?.id==='bird'?'白鹈鹕':null;
  if(g){wake(g);intro(g)}
  model.current=g;scoreChange();trackOff();model.detail=!!g&&!model.follow;
  document.body.classList.toggle('inRoom',!!g)
 }
 let near=null,dist=1e5;
 for(let hall of [...halls,rideSite]){let d=hu(hall.x-position.x,hall.z-position.z);if(d<dist){near=hall;dist=d}}
 model.near=dist<(near===shark?32:18.9)?near:null;
 $('info').hidden=!g||model.collapsed||!model.detail;
 if(g)$('help').hidden=true;
 let loc=g||model.near;
 let label=loc?loc.name+(g?'':'入口'):position.z>191?'海洋大街':position.z>138?'入口花园':position.z<-125?'海洋奇观':position.x>68?'东岸步道':position.x<-68?'西岸步道':'横琴海';
 $('here').querySelector('small').textContent=g?g.zone:'当前位置';
 $('here').querySelector('strong').textContent=label;
 $('action').textContent=model.near===rideSite?'上车':g?(model.detail?'出馆':'介绍'):model.near?'进馆':position.z>145?'到湖边':'去鲸鲨馆';
 document.body.classList.toggle('dockOff',model.collapsed);
 $('musicBox').hidden=model.collapsed;$('nav').hidden=model.collapsed;$('unhide').hidden=!model.collapsed;
 if(model.follow)$('routeBar').hidden=model.collapsed
}
function action(){
 if(model.near===rideSite){enterWing();return}
 if(model.current){
  if(!model.detail){model.detail=true;syncPanel()}
  else startFollow(model.current.gate,model.current,true)
 }else if(model.near)startFollow(model.near.view,model.near);
 else if(position.z>145)startFollow([0,131],null);
 else startFollow(shark.view,shark)
}
function speed(){
 model.pace=(model.pace+1)%3;$('speed').textContent=['漫步','快走','疾行'][model.pace]
}
function moveManual(vx,vz){
 let count=Math.ceil(hu(vx,vz)/.096);
 for(let j=0;j<count;j++){
  let x=position.x+vx/count,z=position.z+vz/count;
  if(passable(x,z)){position.x=x;position.z=z}
  else if(passable(x,position.z))position.x=x;
  else if(passable(position.x,z))position.z=z
 }
}
function travel(dt){
 if(model.map)return;
 let k=model.keys,v=(a,b)=>(k.has(a)?1:0)-(k.has(b)?1:0),dx=v('KeyD','KeyA')+model.joy[0],dz=v('KeyW','KeyS')+v('ArrowUp','ArrowDown')-model.joy[1];
 let turn=v('ArrowRight','ArrowLeft'),look=v('KeyE','KeyQ');
 let from=where();model.free=max(0,model.free-dt);yaw+=1.76*turn*dt;pitch=clamp(pitch+look*1.14*dt,-1.34,1.44);
 if(abs(dx)+abs(dz)>.004){
  resetFollow();
  if(model.autoLevel){
   let g=model.autoLevel,z=g.from(...where())[1],start=g.from(...g.gate)[1];
   if(dz>0&&cos(yaw+g.a)>.75){
    let aim=g===shark?.155:g.kind==='touch'?-.285:g.id==='dolphin'?-.14:.048;
    let progress=smooth((1-z/start)*1.07);
    pitch=mix(pitch,aim,1-exp(-dt*progress*3.9));
    if(z<-2)model.autoLevel=null
   }
  }
  let speed=(k.has('ShiftLeft')||k.has('ShiftRight')?6.17:2.66)*dt/max(1,hu(dx,dz));
  moveManual((sin(yaw)*dz+cos(yaw)*dx)*speed,(-cos(yaw)*dz+sin(yaw)*dx)*speed)
 }else if(model.follow){
  let f=model.follow;
  let speed=[2.35,6.9,13.6][model.pace],inc=dt*min(speed,model.current?4.8:99);
  let target=where(),ahead=3.6;
  for(let j=f.i;j<f.path.length;j++){
   let p=f.path[j],d=distance2(target,p);
   if(d>=ahead){target=[mix(target[0],p[0],ahead/d),mix(target[1],p[1],ahead/d)];break}
   target=p;ahead-=d
  }
  let a=atan2(target[0]-position.x,position.z-target[1]),diff=normAngle(a-yaw);
  if(!model.free){
   yaw+=diff*(1-exp(-dt*6.8));
   pitch=mix(pitch,model.current===shark?.13:.027,1-exp(-dt*3.2));
   if(abs(diff)>.87)inc*=.18
  }
  while(inc>1e-6&&f.i<f.path.length){
   let p=f.path[f.i],d=distance2(where(),p),part=min(inc,d);
   if(d>.000001){
    position.x=mix(position.x,p[0],part/d);position.z=mix(position.z,p[1],part/d);
    inc-=part;f.remaining=max(0,f.remaining-part)
   }
   if(part+.000001>=d)f.i++
  }
  $('distance').textContent=Math.ceil(f.remaining)+' m';
  if(f.i>=f.path.length){
   let g=f.g;resetFollow();if(g)model.focus=[-g.a+(f.exit?PI:0),f.exit?0:g.id==='touch'?-.441:g.id==='ray'?-.261:g.id==='dolphin'?-.166:g===shark?.157:g.kind==='stage'?.048:g.type<4?.058:-.063];
   model.detail=true;syncPanel();if(g===rideSite&&!f.exit){model.focus=[-g.a,.266];$('help').textContent='已到站台 · 点击上车选择座位';$('help').hidden=false;setTimeout(()=>$('help').hidden=true,4100);return}if(f.hello)greet(f.hello.a,f.hello.withSound);else if(!f.exit&&g&&(f.track||['dolphin','otter','ray','touch','bear','penguin','bird','walrus','lion','lshow','bshow','dshow'].includes(g.id)))trackStart()
  }
 }else if(model.target)trackUpdate(dt);
 else if(model.focus&&!model.free){
  let k=1-exp(-dt*4.1);yaw+=normAngle(model.focus[0]-yaw)*k;pitch=mix(pitch,model.focus[1],k)
 }
 let d=distance2(from,where());model.travelled+=d;model.step+=d*3.62;
 position.y=mix(position.y,eyeHeight+(d>.001?.026*sin(model.step):0),1-exp(-dt*13));
 if(d>0)syncPanel()
}
function connect(){
 for(let el of document.querySelectorAll('[data-symbol]'))el.insertAdjacentHTML('afterbegin',icon(el.dataset.symbol));
 $('atlas').onclick=()=>openMap(true);
 $('shade').onclick=$('close').onclick=()=>openMap(false);
 $('park').onclick=$('catalog').onclick=mapSelect;
 $('quick').onclick=()=>{openMap(false);quick(model.selected)};
 $('go').onclick=()=>{model.collapsed=false;openMap(false);startFollow(model.selected.view,model.selected)};
 animalEvents();$('track').onclick=()=>trackStart();
 $('action').onclick=action;$('closeInfo').onclick=()=>{model.detail=false;syncPanel()};
 $('stop').onclick=()=>{resetFollow();model.detail=true;syncPanel()};$('speed').onclick=speed;
 $('hide').onclick=$('unhide').onclick=()=>{model.collapsed=!model.collapsed;$('help').hidden=true;syncPanel()};
 $('lighting').onclick=()=>{if(nite){nite=dusk=0}else if(dusk){nite=1;dusk=0}else dusk=1;$('lighting').innerHTML=icon(nite?'moon':'sun')};
 $('full').hidden=!document.fullscreenEnabled;
 $('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
 $('here').onclick=()=>{if(model.current){model.detail=!model.detail;syncPanel()}else openMap(true)};
 let touch=matchMedia('(pointer:coarse)').matches;if(touch)$('help').textContent='左侧摇杆行走 · 滑动画面转头 · 点地面前往';
 setTimeout(()=>$('help').hidden=true,11500);
 let ctrl=null,old=new Map(),pinch=0;
 function joystick(e){
  let a=$('stick').getBoundingClientRect(),x=e.clientX-a.left-a.width/2,y=e.clientY-a.top-a.height/2,d=max(1,hu(x,y)/31);
  model.joy=[x/(d*31),y/(d*31)];$('stick').firstChild.style.transform='translate('+x/d+'px,'+y/d+'px)'
 }
 $('stick').onpointerdown=e=>{$('stick').setPointerCapture(e.pointerId);ctrl=e.pointerId;joystick(e)};
 $('stick').onpointermove=e=>{if(ctrl===e.pointerId)joystick(e)};
 $('stick').onlostpointercapture=()=>{ctrl=null;model.joy=[0,0];$('stick').firstChild.style.transform=''};
 canvas.onpointerdown=e=>{if(ride.on)return;canvas.setPointerCapture(e.pointerId);old.set(e.pointerId,{x:e.clientX,y:e.clientY,total:0});pinch=0};
 canvas.onpointermove=e=>{if(ride.on)return;
  let v=old.get(e.pointerId);if(!v)return;
  let dx=e.clientX-v.x,dy=e.clientY-v.y;v.total+=hu(dx,dy);v.x=e.clientX;v.y=e.clientY;
  if(old.size>1){
   if(model.target)trackOff();
   let [a,b]=old.values(),d=hu(a.x-b.x,a.y-b.y);
   if(pinch&&d>0)zoom=clamp(zoom*d/pinch,.83,2.64);
   pinch=d;a.total=b.total=77;return
  }
  model.autoLevel=null;model.free=2.7;model.focus=null;if(model.target)trackOff();
  yaw+=dx*.0042/zoom;pitch=clamp(pitch-dy*.0042/zoom,-1.34,1.46)
 };
 canvas.onpointerup=e=>{if(ride.on)return;
  let p=old.get(e.pointerId);old.delete(e.pointerId);if(!p||p.total>5)return;
  let animal=pickCritter(model.current,e.clientX/innerWidth*2-1,1-2*e.clientY/innerHeight);
  if(animal){greet(animal);return}
  let look=V(e.clientX/innerWidth*2-1,1-2*e.clientY/innerHeight,.5).unproject(cam).sub(cam.position).normalize();
  let rayDir=unit(look.x,look.z);
  if(look.y>-.046){
   for(let g of halls){let target=g.to(0,0),delta=V(target[0]-position.x,0,target[1]-position.z),len=delta.length();if(len<31&&rayDir.dot(delta.normalize())>.945){startFollow(g.view,g);return}}
  }
  let maxStep=look.y<-.025?min(36,eyeHeight/-look.y):8;
  for(let d=maxStep;d>.21;d-=.23){
   let x=position.x+look.x*d,z=position.z+look.z*d;
   if(passable(x,z)&&straight(where(),[x,z])){startFollow([x,z],null);break}
  }
 };
 canvas.onlostpointercapture=canvas.onpointercancel=e=>old.delete(e.pointerId);
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onwheel=e=>{e.preventDefault();if(ride.on)return;if(model.target)trackOff();zoom=clamp(zoom*Math.exp(-e.deltaY*.00123),.83,2.65)};
 window.addEventListener('keydown',e=>{
  let k=e.code;if(ride.on||e.ctrlKey||e.metaKey||e.altKey)return;
  if(!$('mixPanel').hidden){
   if(k==='Escape'||k==='KeyM'){$('mixClose').click();if(k==='Escape')return}
   if(e.target===$('mixVolume')&&(/^Arrow/.test(k)||k==='Space'))return
  }
  if(k==='Escape'||k==='KeyM'){
   if(model.map||k==='KeyM')openMap(!model.map);else if(model.follow)$('stop').click();else if(model.collapsed)$('unhide').click();return
  }
  if(model.map)return;
  if(/^Key[WASDQE]$|^Arrow|^Shift/.test(k)){
   if(/^Key[QE]$|^Arrow(Right|Left)/.test(k))model.autoLevel=null;
   model.keys.add(k);if(!k.startsWith('Shift')){resetFollow();$('help').hidden=true}e.preventDefault()
  }
  if(e.repeat)return;
  if(k==='KeyT'&&model.current)trackStart();
  if(k==='KeyG'&&model.current)greet();
  if(k==='KeyB')$('music').click();
  if(k==='KeyV'&&model.current)$('sound').click();
  if(k==='KeyH')quick(home);
  if(k==='KeyL')$('lighting').click();
  if(k==='KeyI')$('here').click();
  if(k==='KeyF')action();
  if(k==='KeyC')$('hide').click();
  if(k==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(model.follow)$('stop').click();else action()}
 });
 window.onkeyup=e=>model.keys.delete(e.code);
 window.onblur=()=>{model.keys.clear();model.joy=[0,0]};
 addEventListener('resize',()=>resize());
 syncPanel()
}
if(!film){
 if(location.hash.startsWith('#at=')){
  let a=location.hash.slice(4).split(',').map(Number);
  if(a.length===4&&a.every(Number.isFinite)&&passable(a[0],a[1])){
   position.set(a[0],eyeHeight,a[1]);yaw=a[2];pitch=clamp(a[3],-1.34,1.46)
  }
 }
 connect();bindRide();
 let now=performance.now();
 function run(t){
  requestAnimationFrame(run);let delta=max(0,min(.14,(t-now)*.001));
  if(window.lostScene)return;
  if(document.hidden||model.map){now=t;return}
  if(ride.on){now=t;if(!ride.xr)animateWing(t);return}
  if(delta<.014)return;now=t;
  travel(delta);tickTime+=delta;autoVoice(tickTime);
  draw(tickTime,position.x-leanOver,position.y+leanOver*.294+lookDown,position.z,yaw,pitch,clamp((cam.aspect<.85?83:66)/zoom,20,96),nite,dusk)
 }
 if(!ride.on)draw(0,position.x,position.y,position.z,yaw,pitch);
 $('boot').hidden=true;requestAnimationFrame(run)
}
window.walkState=()=>({x:position.x,y:position.y,z:position.z,heading:yaw,tilt:pitch,distance:model.travelled,guided:model.follow?.g?.id||!!model.follow,inside:model.current?.id,pass:passable(...where()),zoom,tracking:!!model.target,...window.probe()});
