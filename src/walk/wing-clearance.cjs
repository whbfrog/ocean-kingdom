// CPU-side diagnostic. Run after building index.html, with --nav to include
// the entire outdoor park, the route checks and the column surface samples.
// The draw calls are skipped so that Three retains raw mesh coordinates.
const fs=require('fs');
global.window=global;require('../three.js');global.location={search:'film&lite'};global.innerWidth=900;global.innerHeight=500;
global.document={querySelector:()=>({}),createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const page=fs.readFileSync('index.html','utf8').replaceAll('\r','');
let s=page.slice(page.indexOf("(()=>{\n'use strict';\nconst T=THREE"),page.indexOf("init();resize();window.lensSize")).replace(/R=new T\.WebGLRenderer\(.*?\);/,'R={info:{render:{}},compile(){},setRenderTarget(){},render(){},setSize(){},setPixelRatio(){}};');
if(s.length<50)throw Error('source not found');
s=s.replace('let m=new T.Mesh(g,mat);target.add(m);','let m=new T.Mesh(g,mat);target.add(m); if(land===target){check(g);if(DROP)target.remove(m)}')
.replace('trackWork();rideColumns();wingLandscape();wingValley();wingTrain();','label="track";trackWork();label="supports";rideColumns();label="site";wingLandscape();label="valley";wingValley();label="train";wingTrain();label="site";')
.replace('wingStation();wingWater();rideTunnels();','label="station";wingStation();label="water";wingWater();label="tunnels";rideTunnels();label="plants";');
const source=s;
function probe(){
 const DROP=!process.argv.includes('--nav');
 let label='original',checked=0,err={},counts={},buckets=new Map(),hot=[];
 const bin=(x,z)=>floor(x/6)+floor(z/6)*2048;
 for(let i=0;i<wing.N;i++){
  let p=wing.path[i];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
   let key=bin(p.x,p.z)+a+b*2048;
   if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(i)
  }
 }
 function check(g){
  let q=g.attributes.position,n=q.count;counts[label]=(counts[label]||0)+n;
  if(label==='track')return;
  for(let i=0;i<n;i++){
   let x=q.getX(i),y=q.getY(i),z=q.getZ(i);
   if(x<105||x>348||z< -145||z>100||y<.3)continue;
   let list=buckets.get(bin(x,z));if(!list)continue;
   let valid=false;
   for(let k of list){
    let p=wing.path[k],dx=x-p.x,dy=y-p.y,dz=z-p.z;
    if(dx*dx+dy*dy+dz*dz>14.5)continue;
    const d=wing.D[k],r=wing.S[k],u=wing.U[k];
    let long=dx*d.x+dy*d.y+dz*d.z;
    if(abs(long)>.5)continue;
    let w=abs(dx*r.x+dy*r.y+dz*r.z),h=dx*u.x+dy*u.y+dz*u.z;
    if(w>3.22||h>1.66||h<(w>1.19?-1.04:-.293))continue;
    let slot=label+':'+floor(wing.ds*k/5)*5;
    if(!err[slot])err[slot]=[x,y,z,w,h,wing.ds*k,0].map(a=>Math.round(a*10)/10);
    err[slot][6]++;valid=true;break
   }
   checked+=valid?1:0;
  }
 }
 if(!DROP){
  exterior();flush();imprint();
  const foundation=supportAudit.filter(x=>x[0]==='coaster');
  const bearings=aviary.supports.filter(([a,b,r])=>!foundation.some(([kind,x,z,y,h])=>Math.hypot(a.x-x,a.z-z)<.01&&y<=-.127&&h>a.y));
  console.log('foundation count',foundation.length,'unmatched',bearings.length);
  if(foundation.length!==aviary.supports.length||bearings.length)process.exitCode=1;
  // End vertices alone cannot detect a diagonal support crossing a moving seat.
  let sampleCount=0;
  for(let [a,b,R] of aviary.supports){
   let axis=b.clone().sub(a).normalize(),x=axis.clone().cross(V(1,0,0)).normalize(),z=axis.clone().cross(x);
   let steps=Math.ceil(a.distanceTo(b)/.16);
   let pts=[];
   for(let j=1;j<steps;j++)for(let i=0;i<10;i++){
    let p=a.clone().lerp(b,j/steps);
    p.addScaledVector(x,R*cos(TAU*i/10)).addScaledVector(z,R*sin(TAU*i/10));
    pts.push(p.x,p.y,p.z);sampleCount++
   }
   label='columnSurface';check({attributes:{position:new T.Float32BufferAttribute(pts,3)}})
  }
  console.log('extra support samples',sampleCount);
  console.log('route',sites.map(a=>[a.id,route(home.view,a.view)?.length,!!route(a.view,rideSite.view)]));
 }else{plantAtlas();greenery();coaster()}
 console.log('counts',counts,'blocked',checked,'groups',Object.keys(err).length);
 if(checked)process.exitCode=1;
 for(let [key,val]of Object.entries(err).slice(0,45))console.log(key,val.join(' '));
 console.log('board',boarding,rampStart,'supports',aviary.supports.length,'train pieces',aviary.rows[0].children.length,'pos',aviary.rows[0].children[0].geometry.attributes.position.count);
 console.log('live memory',process.memoryUsage().rss>>20)
}
new Function(source+'\n'+probe.toString().split("function probe(){")[1].trimEnd().slice(0,-1)+'\n})();')()

