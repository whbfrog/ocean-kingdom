// The back and ventral outlines are sampled independently so the cross sections
// turn up the chest and forward at the snout. Every ring belongs to one skin.
const muzzleTip=[1.128,1.331,0];
function seaSkin(walrus,coat,detail,live=false){
 const sections=walrus?[
  [-1.56,.16,-1.56,.09,.067],[-1.45,.269,-1.449,.054,.184],
  [-1.255,.496,-1.199,.012,.359],[-1.044,.821,-.962,.008,.524],
  [-.853,1.02,-.61,.007,.617],[-.512,1.198,-.211,.006,.708],
  [-.068,1.257,.176,.01,.747],[.205,1.304,.596,.016,.732],
  [.441,1.402,.881,.148,.631],[.637,1.568,1.044,.499,.525],
  [.81,1.681,1.098,.739,.426],[1.009,1.733,1.224,.947,.396],
  [1.214,1.689,1.393,1.028,.408],[1.334,1.601,1.508,1.045,.353],
  [1.457,1.557,1.621,1.065,.336],[1.605,1.523,1.721,1.135,.27],
  [1.738,1.397,1.759,1.217,.154],[1.768,1.319,1.769,1.302,.018]
 ]:[
  [-1.328,.118,-1.31,.069,.063],[-1.191,.195,-1.191,.046,.128],
  [-.959,.252,-.901,.015,.182],[-.702,.368,-.637,.008,.227],
  [-.46,.518,-.39,.003,.279],[-.224,.652,-.069,.005,.349],
  [-.017,.832,.229,.014,.365],[.108,1.029,.435,.164,.341],
  [.19,1.167,.546,.361,.288],[.27,1.294,.585,.652,.234],
  [.378,1.41,.663,.922,.199],[.521,1.486,.75,1.067,.202],
  [.658,1.472,.849,1.119,.213],[.771,1.424,.961,1.15,.18],
  [.856,1.367,1.048,1.197,.136],[1.005,1.374,1.098,1.243,.112],
  [1.102,1.366,1.116,1.291,.074],[1.14,1.335,1.14,1.32,.008]
 ];
 let top=spline(sections.map(a=>[a[0],a[1],a[4]])),bottom=spline(sections.map(a=>[a[2],a[3],a[4]]));
 const rings=live?108:detail?99:48,N=live?64:detail?53:28;
 if(live&&positions.length>120000)flush();
 const first=positions.length/3,tri=ix.length;
 grid(N,rings,(u,t)=>{
  const a=u*TAU,c=cos(a),s=sin(a),b=top.getPoint(t),v=bottom.getPoint(t);
  let f=.5+.5*c;
  let x=mix(v.x,b.x,f),y=mix(v.y,b.y,f),z=s*b.z;
  if(walrus){
   let tucks=0;
   for(let [k,g] of [[.351,.007],[.472,.019],[.522,.028],[.579,.019],[.612,.011]]){
    let e=(t-k-.014*sin(3*a+5*k)-.006*cos(8*a+21*k))/.013;
    tucks+=g*(.41*bell(e-1.1)-bell(e))*(.22+.78*smooth(.84-c))
   }
   let rough=tucks+.005*sin(9*a+77*t)*sin(t*37-5*a)+.0027*sin(21*a+122*t);
   x-=c*rough*smooth((t-.33)*4);z+=rough*s;y+=c*rough*smooth((y-.12)*6)
  }else{
   let fold=bell((t-.485)*8)*.011*cos(t*161+1.2*sin(a*4));
   let shoulder=.058*bell((t-.371)*14.5)*sin(a)**4;
   z+=s*(fold+shoulder);x-=fold*c;
  }
  if(live){
   let pad=(walrus?.051:.044)*smooth((t-.066)*9)*(1-smooth((t-.492)*9));
   y=max(.0045,y-pad*(1-smooth(y/.262)))
  }
  return V(x,y,z)
 },(u,t,p)=>{
  const c=cos(TAU*u),light=walrus?0xbb8f79:0x99816a;
  let tone=blend(coat,light,(walrus?.24:.34)*smooth(-c+.032)*smooth(t*4));
  let edge=smooth((t-.541)*6.1)*(.48+.38*cos(6*u))*bell((t-.68)*6);
  tone=blend(tone,walrus?0x785444:0x31251f,edge*.42);
  return shade(tone,(.69+.34*smooth(p.y/.316))*(1+.039*cos(17*t+6.9*sin(u*TAU))))
 },walrus?49:48);
 if(live)shoulders(first,tri,N,rings,walrus,coat)
}
function seaFace(w,c,detail){
 const snout=w?0xac8670:0x705a45,dark=0x201917;
 for(let s of [-1,1]){
  // sockets, lids, dark irises and two reflections in the cornea
  const [x,y,z,r]=w?[1.28,1.458,.322,.042]:[.831,1.33,.157,.038];
  orb(x-.009,y+.001,z*s,1.66*r,1.158*r,.862*r,w?0x694836:0x37291e,w?49:48,19);
  orb(x+.009,y,z*s+s*.009,r*1.11,r,r*.838,0x462f22,52,19);
  orb(x+.021,y+.002,z*s+s*.027,r*.854,r*.893,r*.66,0x0e1111,52,20);
  orb(x+.034,y+r*.49,z*s+s*.047,r*.213,r*.16,r*.102,0xe1f4f7,3,9);
  pipe([[x-.061,y+.008,s*(z+.001)],[x-.026,y+.042,s*(z+.019)],[x+.021,y+.044,s*(z+.032)],[x+.059,y+.019,s*(z+.005)]],v=>.006+.007*sin(v*PI),w?0x805239:0x3f3025,w?49:48,14,7);
  if(w){
   // Upper canines narrow progressively and rake back towards the chest.
   pipe([[1.547,1.286,.245*s],[1.61,1.085,.28*s],[1.645,.81,.326*s],[1.593,.554,.355*s],[1.467,.318,.362*s]],v=>.011+.088*pow(1-v,.81),(u,v)=>shade(blend(0x91734f,0xf0e2c2,smooth((v+.043)*2.38)),.831+.132*cos(u*TAU+.26)+.066*v),51,42,23);
   orb(1.579,1.289,s*.164,.217,.208,.224,0xa67d62,49,25);
   orb(1.65,1.38,s*.145,.126,.137,.173,0xad8265,49,17);
   orb(1.752,1.462,s*.068,.053,.063,.056,0x68473b,49,17);
   local(1.791,1.471,s*.069,0,()=>orb(0,0,0,.031,.046,.022,0x291d1b,52,15),1,s*.42);
   // Several short curved rows of pale vibrissae.
   let rows=detail?5:3,cols=detail?14:9;
   for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){
    let u=(k+.5)/cols,v=j/rows,h=rndPin(j*47+k,2,s);
    let z=.014+.303*u+.007*h,y=1.362-.18*v-.029*u+.011*h;
    let x=1.546+.197*sqrt(max(.055,1-((z-.164)/.226)**2-((y-1.292)/.226)**2));
    let dx=.043+.047*h,dy=.097+.087*(1-u)+.056*h-.035*v;
    pipe([[x-.024,y,s*z],[x+dx*.88,y-.039,s*(z+.023*u)],[x+dx,y-dy*.47,s*(z+.044*u)],[x+dx*.74,y-dy,s*(z+.088*u)]],q=>.002+.0055*(1-q),shade(0xbfa884,.614+.347*h),50,detail?7:4,4)
   }
  }else{
   // Small external pinna, whisker pads, ear canal and lower lip.
   pipe([[.537,1.23,.185*s],[.491,1.251,.217*s],[.448,1.277,.222*s]],v=>.036-.019*v,c,48,14,8);
   orb(.491,1.264,.227*s,.027,.015,.009,0x251b16,48,10);
   orb(.983,1.292,.083*s,.133,.083,.076,snout,48,20);
   pipe([[.87,1.233,.133*s],[.95,1.219,.124*s],[1.042,1.224,.098*s],[1.098,1.233,.05*s],[1.104,1.231,0]],.0042,dark,52,16,6);
   orb(1.112,1.332,.032*s,.047,.043,.043,0x241e1b,52,15);
   orb(1.148,1.341,.032*s,.015,.023,.014,0x100e0c,52,9);
   for(let i=0;i<(detail?16:8);i++){
    let a=rndPin(i,1,s),b=rndPin(i,4,s),z=.109+.014*b,x=.952+.1*a,y=1.255+.058*b;
    let root=V(x,y,s*z);
    orb(x,y,s*z,.003,.002,.003,0x544634,48,6);
    pipe([root,[x+.031,y+.004,s*(z+.071)],[x+.021+.089*a,y-.065+.073*b,s*(z+.166)],[x+.003+.132*a,y-.153+.097*b,s*(z+.147+.052*a)]].map(v=>v.isVector3?v:V(...v)),t=>.00087+.00174*(1-t),shade(0x9f9281,.543+.37*b),50,6,4)
   }
  }
 }
 if(w)orb(1.528,1.045,0,.172,.062,.17,0x433025,49,17);
 else orb(1.11,1.321,0,.05,.049,.059,dark,52,16)
}
function rndPin(i,j,s){
 let x=sin(i*124.917+j*31.22+s*41.032)*12601.433;return x-floor(x)
}

// Fore flippers pivot at the shoulder. The web between the hind digits is a fan.
function webbedFoot(s,w,front,c){
 const reach=front?(w?.762:.813):(w?.708:.657),width=front?(w?.264:.172):(w?.218:.144);
 function p(u,v){
  let h=sin(PI*(.074+v*.926))**.5,b=u*2-1;
  let rib=.022*pow(v,2)*sin(PI*u*5)**2;
  let l=reach*v-rib;
  let delta=(1-.21*v)*b*width*h;
  if(front){
   let x=(w?.283:-.292)*v+.139*sin(v*PI)+delta;
   let y=-(w?.437:.412)*smooth(v*1.476)+.008*sin(PI*v)+.006*v;
   return V(x,y,s*(.113*sin(v*PI)+l-.162*(1-v)**2))
  }
  return V(-l,-.079*smooth(v*2.4)+.018*abs(b)*v+.004*pow(sin(5*PI*u),2),s*(.257*v+.104*sin(v*PI)+delta))
 }
 grid(26,28,(u,v)=>{
  let e=TAU*u,b=cos(e),t=sin(e);
  let a=p((b+1)/2,v);
  let fat=front?.131:.061;
  a.y+=t*(.015+fat*(1-smooth(v*1.56))+.017*sin(v*PI))*pow(1-v,.21);
  if(front)a.z+=s*.044*t*(1-v);
  return a
 },(u,v)=>blend(c,w?0x645347:0x272324,smooth((v-.21)*1.49)),w?49:48);
 for(let j=0;j<5;j++){
  let q=(j+.5)/5;
  let line=[.461,.61,.805,.983].map(v=>{
   let a=p(q,v);a.y+=.007+.056*(1-v)*sqrt(1-(2*q-1)**2);return a
  });
  pipe(line,t=>.012*(1-t)+.002,w?0x826457:0x483b34,w?49:48,9,5)
 }
}
function seaBodies(w,c,detail,live=false){
 seaSkin(w,c,detail,live);seaFace(w,c,detail);
 for(let s of [-1,1])local(w?-1.372:-1.157,.106,(w?.123:.091)*s,0,()=>webbedFoot(s,w,false,c))
}
function seaStatue(w=false){
 let c=w?0x91634f:0x714b36;
 seaBodies(w,c,false);
 for(let s of [-1,1])local(w?.372:.235,w?.438:.413,(w?.441:.226)*s,0,()=>webbedFoot(s,w,true,c))
}
function mammalRig(g,w,i,x,z,y,scale,angle,show=false){
 let shadeSets=w?[0x7e5f50,0x6a4d41,0x916956,0x75574a]:[0x45362e,0x634735,0x49362c,0x644c3e],c=shadeSets[i%4];
 let root=joint(g,g.root,x,y,z),pose=new T.Vector4(w?2:1,0,0,1);
 root.rotation.y=angle;root.scale.setScalar(scale);
 let swing=new T.Vector2();
 let m=shader(vertex,fragment,{}, {...g.m.uniforms,seaPose:{value:pose},forePose:{value:swing}});
 batch(root,()=>seaBodies(w,c,show||i<3,true),m);
 let fins=[];
 for(let s of [-1,1]){
  const shadow=contact(root,w?.589:.164,(show?.006:.014)/scale,s*(w?.923:.787),w?.371:.287,.546);
  fins.push({s,shadow})
 }
 contact(root,-.268,(show?.004:.012)/scale,0,w?1.974:1.537,w?.993:.589);
 contact(root,.053,(show?.003:.011)/scale,0,w?.999:.793,w?.817:.502);
 function set(t,nod,yaw,waveR,waveL){
  pose.y=nod;pose.z=yaw;pose.w=lid(t,i*1.293);
  for(let {s,shadow} of fins){
   let k=s>0?waveR:waveL;
   if(s===1)swing.x=k;else swing.y=k;
   shadow.scale.z=.546*(1-.8*k);shadow.scale.x=(w?.371:.287)*(1-.84*k);
   shadow.position.z=s*((w?.923:.787)-.26*k)
  }
 }
 function nose(){
  let a=V(...muzzleTip).sub(V(.183,.723,0));
  a.applyAxisAngle(V(0,0,1),pose.y);a.applyAxisAngle(up,pose.z);a.add(V(.183,.723,0));
  return a.multiplyScalar(scale).applyAxisAngle(up,angle).add(root.position)
 }
 root.userData.seaPose=pose;
 return {root,set,nose}
}
function haulout(g){
 const w=g.id==='walrus',dz=g.d;
 const crowd=w?[[.48,-1.02,.974],[-4.04,-1.916,.841],[4.771,-1.737,.956],[-8.27,-1.09,.901]]:[[.057,-1.079,1.14],[-3.575,-1.984,.935],[3.726,-1.991,1.026],[-7.26,-1.15,.942],[7.38,-.969,.897]];
 for(let [i,[x,az,scale]] of crowd.entries()){
  let z=-dz-(w?5.634:5.052)-.396*abs(i%2)-.42*abs(i>=3);
  let rig=mammalRig(g,w,i,x,z,.511,scale,az),o=rig.root;
  let animal=creature(g,o,w?'海象':'海狮',()=>V(w?.335:.174,w?.832:.789,0),w?1.457:1.051,w?3.72:3.017);
  g.frames.push(t=>{
   let u=lifeTime(animal,t),e=envelope(u,.642,2.845,1.33);
   let [X,Z]=g.from(cam.position.x,cam.position.z),delta=atan2(z-Z,X-x)-az;
   let aim=clamp(atan2(sin(delta),cos(delta)),-.623,.623);
   let nod=w?.048*sin(t*1.223+i)+e*(.072+.121*sin(4.36*u)):.114*sin(t*1.57+i)+.168*bell((sin(t*.481+i)-.9)*7)*(1-e)+e*(.101+.172*sin(4.1*u));
   let yaw=mix(.27*sin(t*.72+i*2.1),aim,e)*(w?.56:1);
   const a=e*(.724+.163*sin(7*u));
   rig.set(t,nod,yaw,i%2?a:0,i%2?0:a)
  })
 }
}
function smallOtters(g){
 for(let [i,x] of [0,-2.385,2.573,-5.56,5.571].entries()){
  const scale=[.721,.601,.692,.648,.613][i],az=[-1.08,-1.95,-1.21,-1.82,-1.93][i];
  let o=joint(g,g.root,x,.516,-g.d-4.693-i%2*.74),pose=new T.Vector4(3,0,0,1);
  o.scale.setScalar(scale);o.rotation.y=az;o.userData.seaPose=pose;
  let m=shader(vertex,fragment,{}, {...g.m.uniforms,seaPose:{value:pose}});
  batch(o,()=>mustelid(false,true),m);
  contact(o,-.14,.004,0,1.31,.48);
  let a=creature(g,o,'亚洲小爪水獭',()=>V(.18,.302,0),.56,1.99);
  g.frames.push(t=>{
   let u=lifeTime(a,t),e=envelope(u,.466,2.31,1.046);
   let [X,Z]=g.from(cam.position.x,cam.position.z),d=atan2(o.position.z-Z,X-x)-az;
   pose.y=.071*sin(t*2.38+i)+e*(.214+.087*sin(u*6.08));
   pose.z=mix(.21*sin(t*1.678+i),clamp(atan2(sin(d),cos(d)),-.619,.619),e);
  })
 }
}

function lionAct(g){
 const performers=[], seq=[1,0,1,2,1,2,1,0,1],stand=1.51;
 for(let j=0;j<3;j++){
  let x=(j-1)*4.56,z=-g.d-6.182-.479*abs(j-1);
  cyl(x,1.063,z,1.92,1.729,.736,0x225961,13,54);
  for(let i=0;i<24;i++){
   let a=i*TAU/24;
   local(x,1.113,z,a,()=>box(0,0,1.791,.183,.52,.055,i%2?0xcc8048:0xe5d6ae,18))
  }
  cyl(x,1.46,z,1.87,1.926,.105,0x996c44,14,58);
  ring(x,1.392,z,1.859,1.859,.063,0xe6bd74,15,46);
  performers.push(mammalRig(g,false,j,x,z,stand,1.542,-PI*.5-(j-1)*.287,true))
 }
 const radius=.418;
 let ball=joint(g,g.root,0,0,0,()=>{
  for(let j=0;j<8;j++){
   grid(7,21,(u,t)=>{let a=TAU*(u+j)/8;
    return V(radius*sin(PI*t)*cos(a),radius*cos(PI*t),radius*sin(PI*t)*sin(a))
   },[0xd55a37,0xf2d693,0x1c8db0,0xf8eace][j%4],13)
  }
  for(let s of [-1,1])orb(0,radius*s,0,.088,.015,.088,0xffebc6,13,14)
 });
 g.act={ball,performers};
 g.frames.push(t=>{
  let time=((t%16)+16)%16,k=floor(time/2),u=time-2*k,src=seq[k],dst=seq[k+1];
  let travelTime=1.222,f=sat((u-.401)/travelTime);
  for(let j=0;j<3;j++){
   let from=src===j,to=dst===j,watch=from||to;
   let handoff=from?1-smooth((u-.519)/.704):to?smooth((u-.177)/1.091):0;
   let dancing=sin(t*TAU*1.5+j*.773);
   let toss=from?.103*bell((u-.367)*10):to?-.107*bell((u-1.747)*11):0;
   let a=(1-handoff)*(j===1?.56+.411*dancing:.477+.472*dancing);
   let phase=bell((u-1.19)*3.93);
   let bow=(watch?-.181:-.321)*phase;
   let gaze=clamp(mix(src,dst,f)-j,-1,1)*.837*(1-handoff);
   performers[j].set(t,-.031+.917*handoff+bow+toss+.059*cos(t*TAU*2+j*1.83),gaze,
    (k+j)%2===0?a:.152*a,(k+j)%2===0?.152*a:a)
  }
  let begin=performers[src].nose(),end=performers[dst].nose();
  ball.position.copy(begin.lerp(end,f));
  ball.position.y+=radius+.043+4.905*travelTime*travelTime*f*(1-f);
  ball.rotation.set(t*.763,t*1.514,t*1.27,'XYZ');
  g.act.current=[src,dst,f]
 })
}

// Layered scenic flats behind the live act. No image or lettering.
function coveStage(g){
 let d=g.d;
 const curve=x=>-d-15.17+.011*x*x;
 const bay=(x,t,i)=>V(x,t,curve(x)+i*.174);
 for(let i=0;i<4;i++){
  let L=(i===0?18.71:18.63)-i*.04;
  function lip(x){
   let wave=.23*sin(x*.67+i*1.851)+.19*cos(x*.46+2.47*i)+.11*sin(x*1.41);
   return (i===0?12.26:i===1?6.938:i===2?3.67:1.99)+wave+1.22*sin(x*.128)**2
  }
  let color=[0x96d2d3,0x498c98,0x22717e,0x18566d][i];
  grid(113,9,(u,v)=>{
   let x=(u-.5)*L*2;
   return bay(x,mix(.151,lip(x),v),i)
  },(u,v)=>blend(color,i===0?0xf9e4b7:0xc2e0d5,v**2*(i?.59:.92)),53);
  if(i===0||i===3)pipe(Array.from({length:60},(_,j)=>{let x=(j/59-.5)*L*2;return bay(x,lip(x),i)}),i===0?.127:.062,i===0?0xb88446:0xd8e1bf,15,102,8)
 }
 for(let s of [-1,1]){
  for(let j=0;j<5;j++){
   let x=s*(11.99+j*1.53);
   cyl(x,4.85,curve(x)+.84,.171,.171,9.84,0x745539,14,9);
   for(let h of [2.13,9.24])ring(x,h,curve(x)+.84,.175,.175,.048,0xf4d99a,15,12);
   orb(x,9.88,curve(x)+.84,.226,.216,.226,0xffdda4,3,13)
  }
  for(let j=0;j<16;j++){
   let x=s*(10.57+sin(j*91)*1.07+j*.79),z=-d-9.67-.42*cos(x);
   crag(x,.475,z,1.242,1.5+.64*cos(j*1.4),1.73,0x866e55,5);
   if(j%3===1)bush(x,1.79,z,1.34)
  }
  palm(13.884*s,-d-10.14,10.461);
  for(let j=0;j<7;j++)local(s*(8.79+j*.45),.685,-d-9.02,0,()=>spear(0,0,0,1.14+.41*sin(j),0x497657));
 }
 for(let i=0;i<41;i++){
  let x=(i-20)*.509;
  box(x,.718,-d-6.4,.493,.035,3.93,shade(0x986d4b,1+.061*sin(i*4.6)),14);
 }
 box(0,.457,-d-4.392,21.2,.46,.162,0x255c62,13);
 for(let x=-10;x<=10;x+=2)cyl(x,.415,-d-4.27,.114,.114,.891,0xa8835f,14);
 for(let y of [.404,.581])box(0,y,-d-4.28,21.2,.038,.047,0xb69566,15);
}

// Replace two patches of the torso with a continuous shoulder, forearm and
// flipper. The first ring reuses the exact body indices so there is no cap
// inside the limb. The front five digits share the web of the same surface.
function shoulders(first,tri,N,rings,w,coat){
 const row=w?43:41,di=w?3:4,dj=4;
 const center=19;
 ix.length=tri;
 const index=(i,j)=>first+j*(N+1)+i;
 const quadRing=(a,b,c,d)=>ix.push(a,b,c,a,c,d);
 for(let j=0;j<rings;j++)for(let i=0;i<N;i++){
  let mid=Math.min(i+.5,N-i-.5);
  if(abs(mid-center)<di&&abs(j+.5-row)<dj)continue;
  quadRing(index(i,j),index(i+1,j),index(i+1,j+1),index(i,j+1))
 }
 for(let s of [1,-1]){
  const mid=s===1?center:N-center;
  const firstRing=[];
  for(let i=-di;i<di;i++)firstRing.push(index(mid+i,row-dj));
  for(let i=-dj;i<dj;i++)firstRing.push(index(mid+di,row+i));
  for(let i=di;i>-di;i--)firstRing.push(index(mid+i,row+dj));
  for(let i=dj;i>-dj;i--)firstRing.push(index(mid-di,row+i));
  const origin=V(w?.388:.219,w?.446:.408,w?.705*s:.394*s);
  const rim=firstRing.map(v=>{
   const p=V(...positions.slice(3*v,3*v+3)),tone=colors.slice(v*4,v*4+3);
   const a=atan2(p.y-origin.y,p.x-origin.x);
   return {p,tone,co:cos(a),si:sin(a)}
  });
  let last=firstRing;
  for(let j=1;j<=34;j++){
   let q=j/34,ring=[],take=smooth(q/.391),reach=smooth(q/.721),shadeTip=smooth((q-.237)*1.44);
   for(let i=0;i<rim.length;i++){
    let {p,tone,co,si}=rim[i];
    let x=origin.x+(w?.232:-.301)*q+.137*sin(PI*q);
    let z=(w?.706:.386)+(w?.503:.649)*q+.052*sin(PI*q);
    let y=(w?.445:.403)*(1-reach)+.019+.013*sin(PI*q);
    let halfWidth=(w?.243:.171)*(.958+.172*q+.103*sin(PI*q*2.2));
    let halfHeight=(w?.158:.117)*(1-smooth((q-.073)*1.514))+.016;
    let digit=sin(PI*(co+1)*2.5)**2;
    let shape=smooth((q-.774)*4.428);
    halfWidth*=1-.22*shape;
    z+=.081*shape*(digit*.322-co*co-.071*co);
    y+=.006*digit*q**2;
    halfHeight*=1-.794*shape**3;
    let a=V(x+halfWidth*co,y+si*halfHeight,s*z);
    // The shoulder starts tangent to the chest before forming the elbow.
    let b=p.clone().lerp(origin,.404*sin(Math.min(q/.39,1)*PI*.5));
    b.z+=s*.194*q*q;
    b.lerp(a,take);
    let skin=blend(tone,blend(coat,w?0x614538:0x232122,shadeTip),take);
    ring.push(positions.length/3);
    point(b,shade(skin,1+.121*digit*smooth((q-.441)*3)),w?55:54,co*.5+.5,q)
   }
   for(let i=0;i<ring.length;i++){
    let k=(i+1)%ring.length;quadRing(last[i],last[k],ring[k],ring[i])
   }
   last=ring
  }
  for(let i=1;i<last.length-1;i++)ix.push(last[0],last[i],last[i+1])
 }
}

