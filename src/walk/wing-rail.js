// Box-section backbone, running tubes and inverted U ties share every frame with the train.
const aviary={rows:[],supports:[],jets:[],values:{s:0},green:0x67b837,leaf:0x448c2a,cream:0xe4cba8};
function railPoint(a,x=0,y=0,z=0){return a.p.clone().addScaledVector(a.r,x).addScaledVector(a.u,y).addScaledVector(a.d,z)}
function railBox(a,x,y,z,w,h,l,color,type=56){
 const p=railPoint(a,x,y,z);box(p.x,p.y,p.z,w,h,l,color,type,a.q)
}
function railRun(from,to,step,profile,col,k=56){
 const n=Math.ceil((to-from)/step),rows=Array.from({length:n+1},(_,i)=>wing.frame(mix(from,to,i/n)));
 for(let i=1;i<profile.length;i++){
  let [x,y]=profile[i-1],[X,Y]=profile[i];
  grid(1,n,(u,v,a,b)=>railPoint(rows[b],u?X:x,u?Y:y),Array.isArray(col)?col[i-1]:col,k)
 }
}
function railTube(from,to,step,x,y,radius,col,k=56,n=8){
 const length=Math.ceil((to-from)/step);
 let prev;
 grid(n,length,(u,v,i,j)=>{
  if(!i)prev=wing.frame(mix(from,to,v));
  return railPoint(prev,x+cos(TAU*u)*radius,y+sin(TAU*u)*radius)
 },col,k)
}
function trackWork(){
 const {L,frame,tags}=wing,{green,leaf}=aviary;
 const w=.768;
 for(let i=0;i<32;i++){
  const a=i*L/32,b=(i+1)*L/32;
  railRun(a,b,.68,[[-.326,-.374],[.326,-.374],[.326,-.946],[-.326,-.946],[-.326,-.374]],[0x609d36,0x529428,0x346d27,0x539432]);
  for(let s of [-1,1]){
   railTube(a,b,.63,s*w,0,.084,0x83c541,61,12)
  }
  for(let j=0;j<30;j++){
   const f=frame(a+(j+.5)*L/960);
   railBox(f,0,-.328,0,1.6,.126,.117,green);
   for(let s of [-1,1]){
    railBox(f,s*.731,-.17,0,.14,.26,.128,green);
    const A=railPoint(f,s*.299,-.792,.052),B=railPoint(f,s*.794,-.376,.052);
    quad(A,B,railPoint(f,s*.304,-.375,.052),A,leaf,56);
    quad(railPoint(f,s*.299,-.792,-.052),railPoint(f,s*.794,-.376,-.052),railPoint(f,s*.304,-.375,-.052),railPoint(f,s*.299,-.792,-.052),leaf,56)
   }
   if(j%9===0){
    railBox(f,0,-.665,0,.727,.664,.095,0x4d862d);
    for(let s of [-1,1])for(let t of [-1,1])railBox(f,s*.37,-.641+.211*t,0,.045,.056,.081,0xb7b599,57)
   }
  }
  flush()
 }
 // The lift has two stepped rescue walks, toe boards and dark anti-rollback teeth.
 const a=tags.catch+1,b=tags.crest+5;
 for(let s of [-1,1]){
  const x=s*3.77;
  railRun(a,b,.6,[[x-.49,-1.03],[x+.49,-1.03],[x+.49,-1.25],[x-.49,-1.25],[x-.49,-1.03]],0x576560,57);
  for(let h of [-.55,.054,.389])railTube(a,b,.84,x+s*.459,h,.036,0xddd4be,57,6);
  for(let d=a;d<=b;d+=1.82){
   let f=frame(d);
   railBox(f,x+s*.452,-.395,0,.068,1.66,.069,0x819090,57);
   railBox(f,s*2.19,-1.136,0,4.16,.185,.13,0x5e6d62,57)
  }
  for(let d=a;d<b;d+=.385){
   let f=frame(d),p=railPoint(f,x,-.955);
   box(p.x,p.y,p.z,.91,.073,.39,0x9a9fa0,57)
  }
  railTube(a,b,.62,s*.234,-.148,.072,0x374943,57,6)
 }
 railRun(a,b,.55,[[-.248,-.201],[.248,-.201],[.248,-.385],[-.248,-.385],[-.248,-.201]],0x232f31,57);
 for(let d=a;d<b;d+=.271){
  let f=frame(d);
  railBox(f,0,-.089,0,.22,.086,.25,0x6b6a5c,57);
  railBox(f,0,-.069,.054,.36,.102,.081,0x898e84,57)
 }
 // Wheel conveyors at the station, magnetic brake fins, walkways on both blocks.
 for(let [lo,hi,wide] of [[tags.trim-1,tags.trim+24,1],[wing.brake+26,L-24,1],[L-24,L+14,0],[14,a,1]]){
  for(let s of [-1,1]){
   if(wide){
    const x=3.85*s;
    railRun(lo,hi,.71,[[3.41*s,-1.32],[4.3*s,-1.32],[4.3*s,-1.51],[3.41*s,-1.51]],0x9a9989,57);
    for(let h of [-.72,-.085])railTube(lo,hi,.71,s*4.26,h,.034,0xc4c1a5,57,5);
    for(let d=lo;d<hi;d+=2.13){
     let f=frame(d);
     railBox(f,x+.4*s,-.806,0,.055,1.54,.065,0x757f74,57);
     railBox(f,2.19*s,-1.488,0,4.21,.185,.152,0x788e77,57);
     for(let j=0;j<7;j++)railBox(f,x,-1.316,.305*j,.844,.055,.082,0x777f78,57)
    }
   }
   for(let d=lo;d<hi;d+=1.2){
    const f=frame(d);
    railBox(f,.42*s,-.13,0,.127,.415,.88,0x546447,57);
    railBox(f,.42*s,.08,0,.095,.043,.888,0x939c93,57)
   }
  }
  for(let d=lo;d<hi;d+=1.25){
   let f=frame(d),p=railPoint(f,0,-.116);
   cyl(p.x,p.y,p.z,.27,.27,.24,0x23292c,0,11,f.q.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),PI/2)));
   railBox(f,0,-.333,0,.71,.167,.605,0x52665a,57)
  }
 }
 flush()
}
// Spatial index for exclusion of foliage, foundations and cross beams from the swept wing envelope.
const clearanceWing=(()=>{
 const bins=new Map();
 const key=(x,z)=>floor(x/8)+floor(z/8)*1024;
 for(let i=0;i<wing.N;i+=3){
  let a=wing.path[i],k=key(a.x,a.z);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(i)
 }
 return (x,z,rad,y0=-1,y1=22,except=-99)=>{
  for(let j=floor((z-rad)/8);j<=floor((z+rad)/8);j++)for(let i=floor((x-rad)/8);i<=floor((x+rad)/8);i++){
   let list=bins.get(i+j*1024);if(!list)continue;
   for(let n of list){
    let q=wing.path[n];
    if(except>=0&&wing.dist(n*wing.ds,except)<9)continue;
    if(q.y<y0-rad||q.y>y1+rad)continue;
    if((x-q.x)**2+(z-q.z)**2+max(0,y0-q.y,q.y-y1)**2<rad*rad)return false
   }
  }
  return true
 }
})();
function rideColumns(){
 const {L,frame,tags}=wing;
 const beige=aviary.cream;
 function leg(bottom,top,R){
  let {x,z}=bottom;
  let yy=min(1.03,top.y*.47);
  const a=bottom.clone().setY(yy*.7);
  beam(a,top,R,beige,56,R*.93,12);
  footing('coaster',x,z,yy,-.62,R*2.26,R*1.83,0xb3ad9f,18,13);
  footing('plinth',x,z,.04,-.67,R*2.56,R*2.51,0x9c9b8b,18,12);
  cyl(x,yy,z,1.55*R,1.55*R,.107,0x797363,57,12);
  for(let k=0;k<8;k++){
   let bolt=circ(x,yy+.088,z,R*1.31,R*1.31,k*TAU/8);
   cyl(bolt.x,bolt.y,bolt.z,.042,.042,.089,0x756854,57,6)
  }
  const n=Math.ceil(a.distanceTo(top)/10.8);
  for(let k=1;k<=n;k++){
   let p=a.clone().lerp(top,k/n-.012);
   beam(p.clone().lerp(a,.14/max(1,p.distanceTo(a))),p,R*1.14,0xc2ae91,56,R*1.14,12)
  }
  aviary.supports.push([a,top.clone(),R])
 }
 function pier(s){
  const a=frame(s);
  if(a.p.y<1.69||a.u.y<-.24)return;
  const low=a.p.y<5.1;
  const attach=railPoint(a,0,-.858),R=low?.249:a.p.y>25?.512:.39;
  const shoulder=railPoint(a,0,-(low?1.16:min(3.83,1.7+2*(1-a.u.y))));
  let feet=[],fan=a.p.y>21;
  let lateral=V(a.d.z,0,-a.d.x).normalize(),to=V(a.d.x,0,a.d.z).normalize();
  for(let j of fan?[-1,1]:[1]){
   for(let step of [0,1,-1,2,-2,3,-3,4,-4,5,-5]){
    let bottom=shoulder.clone().addScaledVector(lateral,j*(fan?min(a.p.y*.21,10):0)+step*2.65).addScaledVector(to,step%3*1.23).setY(-.22);
    if(passable(bottom.x,bottom.z)&&bottom.x<212)continue;
    if(feet.some(f=>f.distanceTo(bottom)<2.65))continue;
    if(abs(bottom.x-183)<7&&bottom.z>-107&&bottom.z<-93)continue;
    let ok=true;
    let q=V();
    for(let k=0;k<26;k++){
     q.lerpVectors(shoulder,bottom,k/25);
     if(!clearanceWing(q.x,q.z,3.99,q.y,q.y,s)){ok=false;break}
     let e=q.clone().sub(a.p);
     if(abs(e.dot(a.r))<3.68&&e.dot(a.u)>-1.51&&abs(e.dot(a.r))>1.26&&abs(e.dot(a.d))<4){ok=false;break}
    }
    if(!ok)continue;
    feet.push(bottom);break
   }
  }
  if(!feet.length)return;
  beam(attach,shoulder,R*.86,beige,56,R,11);
  railBox(a,0,-.965,0,.984,.123,1.202,0x5c8a38);
  for(let b of feet)leg(b,shoulder,R);
  if(fan&&feet.length===2){
   let e=feet[0].clone().lerp(shoulder,.42),f=feet[1].clone().lerp(shoulder,.42);
   if(clearanceWing((e.x+f.x)*.5,(e.z+f.z)*.5,e.distanceTo(f)/2+4,e.y,e.y,s))beam(e,f,.208,beige,56,.208,8)
  }
 }
 for(let i=0;i<99;i++){
  let s=i*L/99;
  if(s>L-26||s<9||s>98&&s<103||abs(s-tags.under1)<11||abs(s-tags.under2)<12)continue;
  pier(s)
 }
 flush()
}
function coaster(){
 const save=seed;
 seed=559102;coasterView=wing.frame;
 flush();const shared=mat;mat=railFinish;trackWork();rideColumns();wingLandscape();wingValley();wingTrain();mat=shared;seed=save
}
