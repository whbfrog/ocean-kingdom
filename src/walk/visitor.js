let people=[];
function init(){
 const t0=performance.now();
 // Compile the main material while the GPU has no geometry or shadow maps allocated.
 const temp=new T.Scene();temp.add(new T.Mesh(cube,mat));R.compile(temp,cam);
 if(seatLink){wingBackdrop();flush();clearanceField()}
 else{exterior();buildRooms();show();flush();imprint()}
 window.gc?.();bake(false);window.gc?.();bake(true);window.gc?.();if(!lean&&!seatLink)people=sightseers();
 console.log('built',Math.round(performance.now()-t0),'ms',land.children.length,rooms3D.length)
}
const position=V(0,eyeHeight,321);
let yaw=0,pitch=.255,tickTime=0,zoom=1,nite=0,dusk=0,fov=67;
function resize(w=innerWidth,h=innerHeight){
 R.setPixelRatio(film?1:ride.pixels*min(1.52,devicePixelRatio,sqrt((lean?462400:1060000)/(w*h))));
 R.setSize(w,h,false);cam.aspect=w/h;U.pix.value=canvas.height;if(U.ridePixels)U.ridePixels.value=canvas.height;ride.dirty=true;
}
const glassView=new T.PerspectiveCamera(),glassRT=new T.WebGLRenderTarget(film?720:lean?256:432,film?405:lean?144:243);
let glassTick=0,glassHall=null;
function reflectedGallery(room){
 U.floorMix.value=room?1:0;
 if(!room)return;
 if(!film&&glassHall===room&&++glassTick%3)return;
 glassHall=room;
 glassView.copy(cam);glassView.position.y=-cam.position.y+(room.kind==='arctic'?(room.id==='bear'?1.224:1.14):0);
 let f=cam.getWorldDirection(V());f.y=-f.y;
 glassView.lookAt(glassView.position.clone().add(f));glassView.updateMatrixWorld();
 U.floorVP.value.multiplyMatrices(glassView.projectionMatrix,glassView.matrixWorldInverse);
 U.floorTex.value=null;U.floorPass.value=1;
 R.setRenderTarget(glassRT);R.render(scene,glassView);R.setRenderTarget(null);
 U.floorTex.value=glassRT.texture;U.floorPass.value=0
}
function draw(t,x,y,z,ry,rx,fov=67,n=0,s=0,flight=null){
 if(ride.xr&&flight){
  ride.rig.position.copy(flight.center);ride.rig.quaternion.copy(flight.q);ride.rig.updateMatrixWorld(true)
 }else if(flight){cam.position.copy(flight.center);cam.quaternion.copy(flight.q);cam.fov=fov;cam.updateProjectionMatrix()}
 else {cam.position.set(x,y,z);cam.rotation.order='YXZ';cam.rotation.set(rx,-ry,0);cam.fov=fov;cam.updateProjectionMatrix()}
 U.clock.value=t;U.night.value=n;U.sunset.value=s;U.underBridge.value=flight?.tunnel||0;
 const g=flight?null:atSite(x,z);
 const hidden=g&&g.type<4&&g.from(x,z)[1]<-2.62&&Math.cos(ry+g.a)>.63;
 let lookingIn=g&&g.type<4&&g.from(x,z)[1]<-4.3&&Math.cos(ry+g.a)>.05;
 const alone=hidden||lookingIn;
 for(let room of halls){
  if(!room.root)continue;
  let near=!flight&&(room===g||hu(room.x-x,room.z-z)<130);
  room.root.visible=alone?room===g:near||room.id==='shark'||room.kind==='stage'||hu(room.x-x,room.z-z)<254;
  if(room.root.visible){
   const full=!flight&&(room===g||room.kind==='stage'||hu(room.x-x,room.z-z)<(room.type===4?65:43));
   if(near&&full&&hu(room.x-x,room.z-z)<(room.kind==='stage'?57:37)||g===room)wake(room);
   for(let j=room.frontCount;j<room.root.children.length;j++)room.root.children[j].visible=full;
   if(near&&full){let time=!film&&room.kind==='stage'?scoreClock(room,t):t;for(let fn of room.frames)fn(time)}
  }
 }
 for(let ch of land.children)if(ch.isMesh){let s=ch.geometry.boundingSphere;ch.visible=!alone&&(s.radius>54||s.center.distanceTo(flight?flight.center:cam.position)<(flight?210:142)+s.radius)}
 for(let person of people)person(t,!alone);
 motion.visible=waterPlane.visible=!alone;
 if(!alone){
  for(let f of fx)f(t);
  const pool=flight&&x<260&&z>-84&&z<100;
  if(!ride.xr&&(hu(x,z)<189&&z<178||pool||!flight&&x>94&&x<212&&z>-135&&z<87))reflect(film||ride.mode==='paused',!!pool)
 }
 reflectedGallery(alone?g:null);
 R.render(scene,cam)
}
function walkFrame(t,x,z,a=0,p=0,f=66,n=0,s=0){
 draw(t,x,eyeHeight,z,a*DEG,p*DEG,f,n,s)
}
function demoSpot(id,t=2,x=0,z=0,a=0,p=0,f=66){
 const g=byId(id);if(!g)return;
 let q=g===home?[x,z||321]:g.to(x,z||g.from(...g.view)[1]);
 walkFrame(t,...q,-g.a/DEG+a,p,f)
}
init();resize();window.lensSize=resize;window.walkFrame=walkFrame;window.demoSpot=demoSpot;
if(film)window.testWalk=()=>{
 const problems=[],paths=[],start=performance.now();let worst=0,mb=0,tris=0;
 scene.traverse(m=>{
  const g=m.geometry;if(!g)return;
  for(let a of [...Object.values(g.attributes),g.index])if(a)mb+=a.count*a.itemSize*(a.itemSize===1||a.itemSize===2?2:a===g.attributes.position?4:1)/1048576;
  if(m.isMesh)tris+=g.index?.count/3||0
 });
 function inspect(name,a,b){
  let p=route(a,b);if(!p){problems.push([name,'no path']);return}
  let steps=0,length=0;
  for(let i=1;i<p.length;i++){
   let q=p[i-1],r=p[i],d=distance2(q,r),n=Math.ceil(d*32);
   length+=d;steps+=n;
   for(let k=0;k<n;k++){
    let x=mix(q[0],r[0],k/n),z=mix(q[1],r[1],k/n);
    if(!passable(x,z)){problems.push([name,x,z]);break}
   }
  }
  paths.push({name,meters:Math.round(length),steps,turns:p.length-2});worst=max(worst,p.length-2)
 }
 for(let a of sites)for(let b of sites)if(a!==b)inspect(a.id+' to '+b.id,a.view,b.view);
 for(let g of halls){
  inspect('enter '+g.id,g.gate,g.view);
  inspect('exit '+g.id,g.view,g.gate)
 }
 const visits=[];
 function arrive(){
  for(let frame=0;model.follow&&frame<3600;frame++){
   travel(1/30);
   if(!passable(position.x,position.z)){problems.push([model.selected.id,'collision during approach']);break}
  }
  if(model.follow)problems.push([model.selected.id,'did not arrive'])
 }
 for(let g of halls){
  quick(g);
  if(model.near!==g||model.current)problems.push([g.id,'gate']);
  action();arrive();
  if(model.current!==g||distance2(where(),g.view)>.05||$('info').hidden||!(g.id==='bird'?$('info').querySelector('p').textContent.includes('白鹈鹕'):$('info').querySelector('p').textContent.startsWith(g.description)))
    problems.push([g.id,'arrival or description']);
  visits.push([g.id,$('here').querySelector('strong').textContent,$('info').querySelector('h2').textContent]);
  if(!model.target)trackStart();
  travel(.15);
  if(!Number.isFinite(yaw+pitch+zoom)||!model.target)problems.push([g.id,'tracking']);
  trackStart();action();arrive();
  if(model.current||distance2(where(),g.gate)>.05)problems.push([g.id,'departure'])
 }
 return {paths,visits,problems,worst,mb,tris,elapsed:performance.now()-start}
};
window.probe=()=>({eye:cam.position.toArray(),triangles:R.info.render.triangles,calls:R.info.render.calls,room:atSite(cam.position.x,cam.position.z)?.id});
window.checkRoutes=()=>halls.map(g=>[g.id,!!route(home.gate,g.view),+g.from(...g.gate)[1].toFixed(1)]);

