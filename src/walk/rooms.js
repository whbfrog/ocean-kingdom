function wake(g){
 if(g.ready)return;
 g.ready=true;
 let state=seed;seed=197805+2693*halls.indexOf(g);
 g.stars=[];g.animals=[];
 // Static architectural ornaments keep the original shader. Only residents
 // receive the local-space swimming deformation.
 g.decor=g.m;
 g.m=shader(vertex,fragment,{}, {...g.m.uniforms,swimMode:{value:g.id==='ray'?2:1}});
 batch(g.root,()=>residents(g),g.m);
 if(g.stars.length&&!g.animals.length)registerVisitors(g);
 seed=state
}
function buildRooms(){
 for(let g of halls){
  flush();
  let root=new T.Group();root.position.set(g.x,0,g.z);root.rotation.y=g.a;root.updateMatrixWorld();g.root=root;g.frames=[];land.add(root);
  g.m=shader(vertex,fragment,{},{worldLocal:{value:root.matrixWorld.clone().invert()},hall:{value:new T.Vector4(g.type,g.w*.5,g.d,g.h)}});
  batch(root,()=>{
   frontage(g);aprons(g);doorTrim(g);flush();g.frontCount=g.root.children.length;
   if(g.type<4){gallery(g);if(g.kind==='arctic')iceFloes(g);else habitat(g)}
   else outdoors(g);
   flush()
  },g.m);
  rooms3D.push(g)
 }
}
function frontage(g){
 let {w,d,l,h,id,kind,type}=g,isWhale=id==='shark',cold=['icewater','arctic'].includes(kind),coast=['coast','river','lagoon'].includes(kind),stage=kind==='stage';
 let aperture=isWhale?2.63:stage?3.68:3.04,H=isWhale?11.27:cold?12:type<4?10:6.7;
 let wallColor=cold?0x729a9b:coast?0xa98a6e:0x708263;
 if(type<4){
  for(let s of [-1,1]){
   let width=w*.5-aperture;
   box(s*(width*.5+aperture),H*.5,.05,width,H,.96,wallColor,18);
   box(s*(w*.5-.05),H*.5,-(d+l)*.5,.56,H,d+l,wallColor,18)
  }
  box(0,4.42+(H-4.42)*.5,0,aperture*2,H-4.42,.92,wallColor,18);
  box(0,H,-(d+l)*.5,w+.64,.7,d+l+1,0x547982,15);
  box(0,H*.5,-d-l,w,H,.71,wallColor,18)
 }
 if(isWhale){
  local(1.67,0,-4.32,-.072,monument,V(.945,1.036,.896));
  tideArch()
 }else if(cold){
  polarCliffs(g)
 }else if(id==='dolphin'||id==='care'){
  bayBuilding(g)
 }else if(id==='manatee'){
  for(let s of [-1,1])for(let j=0;j<8;j++){
   let x=s*(4.76+j*1.83);crag(x,r(2,4),.45,r(1.55,2.52),r(4,6),r(1.34,2.24),0x675347);
   bush(x,r(6,9),1.36,1.73);for(let k=0;k<11;k++)spear(x,.024,2.89,r(1,3.55),pick(trees))
  }
  box(0,7.16,1.13,1.37,1.04,2.04,0x776451,14);
  local(0,7.76,2.1,0,()=>beluga(true),2.06,0,.084)
 }else if(type===4){
  if(kind==='stage'){
   tideTheater(g);
   for(let s of [-1,1])box(s*(w*.25+2),3.88,0,w*.5-4,7.76,.65,0xb1bcbd,18);
   box(0,7.7,0,w+1,.46,3,0x899ea7,15)
  }
  if(!stage){
   box(0,5.259,3.026,4.673,.241,2.67,0x674631,14);
   for(let s of [-1,1])beam(V(1.58*s,4.562,1.66),V(1.58*s,5.221,4.167),.091,bronze,15)
  }
  if(id==='bird')local(0,5.37,3.73,-.17,pelican,1.66);
  if(id==='otter')local(0,5.36,3.59,-.48,()=>mustelid(false,true),1.55);
  if(id==='walrus'||id==='lion')local(0,5.36,3.68,-.28,()=>mustelid(id==='walrus',false),1.25);
  if(id==='ray'){cyl(0,5.87,3.65,.195,.14,1.1,bronze,15);local(0,6.51,3.69,-.4,ray,1.12,.24,-.17)}
 }
 let board=coast||id==='manatee'?0x785438:0x3e606b;
 // The same clear aperture is used for the visual door and the pedestrian route.
 for(let s of [-1,1]){
  let x=s*(aperture+.08);
  box(x,2.16,.68,.29,4.92,.47,board,14);
  box(x-s*.24,2.13,.624,.094,4.26,.181,bronze,15);
  box(x-s*.32,2.03,.76,.038,3.78,.043,0xffd9a6,3);
  for(let j=0;j<4;j++)box(x,1.03+j*.93,1.006,.38,.064,.39,bronze,15);
  if(!isWhale){
   for(let i=0;i<3;i++){
    let width=w*.163,x0=s*(4.08+(i+.5)*width);
    box(x0,.19,.43,width*.9,.52,.95,0x968274,18);
    if(type===4){bush(x0,.64,.74,1.16);for(let j=0;j<9;j++)spear(x0,.36,.51,r(1.2,2),pick(trees))}
   }
  }
 }
 if(id==='dolphin')return;
 box(0,4.61,.42,aperture*2+.88,.76,1.17,board,14);
 if(!isWhale){
  box(0,4.38,1.48,9.34,.212,3.5,0x3b3b34,14);
  for(let i=-11;i<=11;i++)box(i*.414,4.55,1.47,.22,.25,3.73,board,14);
  for(let i of [-3,-1,1,3])cyl(i,4.247,2.26,.106,.106,.045,0xffd799,3);
  if(id==='manatee'||type===4&&!stage){
   grid(48,12,(u,t)=>V((u-.5)*(12.4-t*4.3),4.81+2.85*t+.06*sin(u*71),3.84-4*t),0xa37a49,27);
   for(let i=0;i<446;i++){
    let x=r(-6.2,6.2);beam(V(x,4.51+r(-.09,.16),3.88),V(x*.84,6.02,1.84),.025,pick([0xb68e61,0xbba679,0x8e704b]),14,.04,4)
   }
  }
 }
}
function gallery(g){
 let {w,d,h,l,id,kind}=g,deepRoom=id==='shark',z0=deepRoom?18.43:1.84,hw=w/2-.56,glass=deepRoom?19.8:hw-1.4;
 box(0,-.118,-(d+z0)/2,2*hw,.238,d-z0+.15,0x2b3b46,17);
 box(0,h+.63,-(d+z0)/2,w-.68,.47,d-z0,0x323a41,22);
 for(let s of [-1,1]){
  box(s*hw,h/2,-(d+z0)*.5,.23,h+1.5,d-z0,0x3e5060,18);
  let wall=(hw-glass);
  box(s*(glass+wall*.5),h*.5,-d,wall,h+1,.45,0x213946,22);
  let z=deepRoom?2.58:2.87;
  box(s*(hw+z)*.5,h*.5,-z0,hw-z,h+1,.39,0x303844,18);
  box(s*(hw-.13),.247,-(d+z0)/2,.06,.041,d-z0,0x67cade,3);
  for(let i=0;i<4;i++){
   let p=s*(glass+i*.195+.126);box(p,h*.5,-d+.27,.112,h,.24,i===0?0x499fb1:0x252b31,i===0?2:15)
  }
 }
 box(0,(h+4.21)*.5,-z0,6,h-4,.36,0x26333c,22);
 box(0,.083,-d,2*glass,.166,.46,iron,15);
 box(0,h+.46,-d,2*glass,.63,.46,0x283e49,22);
 box(0,.176,-d+.236,2*glass,.026,.034,aqua,3);
 for(let j=0;j<5;j++){
  box(0,h+.091+.08*j,-d+.78+j*1.94,w-.7,.252,1.49,0x182d40,18);
  box(0,h-.04+.08*j,-d+.12+j*1.94,w-.7,.039,.066,j===0?0x5b9ed5:0x31689b,3)
 }
 for(let a=-1;a<=1;a+=2){
  let x=a*(hw-.65);
  for(let j=0;j<4;j++){
   let z=-d+1.48+j*2;box(x,2.02,z,.53,4.08,.88,0x243340,14);box(x-a*.273,2.87,z,.022,1.26,.071,0x8de7ff,3)
  }
 }
 box(0,-.109,-z0*.5,5.83,.207,z0+.25,0x334653,17);
 if(deepRoom)tunnel(g);
 else{
  for(let i of [-1,1])box(i*2.91,2.28,-1.27,.24,4.52,2.36,0x304154,15);
  box(0,4.35,-1,5.8,.16,1.88,0x1e405a,15)
 }
 // The viewing pane, edge reflection and suspended matter share the same coordinate frame.
 let pane=new T.Mesh(new T.PlaneGeometry(2*glass,h),shader(`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,common+`
 varying vec2 v;
 void main(){
  float g=abs(v.x-.48-v.y*.1);
  float f=exp(-g*7.)*.04+.03*pow(abs(2.*v.x-1.),12.)+.015;
  gl_FragColor=vec4(.45,.76,.94,f);
 }`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending}));pane.position.set(0,h/2+.16,-d+.012);g.root.add(pane)
}
function tunnel(g){
 for(let zz of [-18.135,-1.51]){
  for(let s of [-1,1])box(s*11.37,4.08,zz,17.06,8.04,.038,0x096588,19);
  box(0,6.255,zz,5.74,4.19,.034,0x0e668e,19)
 }
 let curve=(u,v,m=0)=>V((2.635+m)*cos(u*PI),.98+(2.577+m)*sin(PI*u),-1.16-v*17.56);
 for(let z of [-1.32,-18.38]){
  for(let s of [-1,1])box(s*2.85,2.1,z,.39,4.46,.3,0x14222a,15)
 }
 for(let n=0;n<=6;n++){
  let f=n/6;
  pipe(Array.from({length:36},(_,i)=>curve(i/35,f)),n===0||n===6?.153:.046,0x66a4b3,15,52,7);
  for(let s of [-1,1])cyl(s*2.625,.62,-1.16-f*17.56,.069,.069,1.23,iron,15)
 }
 for(let s of [-1,1]){
  box(s*2.635,.265,-10,.198,.52,17.44,0x182333,15);
  box(s*2.56,.45,-10,.16,.034,17.46,0x34d8e9,3);
  box(s*2.49,.073,-10,.25,.14,17.48,0x87939b,15);
  fence(V(s*2.48,0,-1.43),V(s*2.48,0,-18.3),0,.89,0x9fc5db)
 }
 translucent(g.root,()=>grid(64,24,(u,v)=>curve(u,v,.006),aqua),0x5bbeff,.063);
 for(let s of [-1,1]){
  box(s*19,4.28,-9.95,.58,9.4,17.37,0x185cb0,19);
  for(let j=0;j<36;j++){
   let x=s*r(3.9,8),z=r(-17.4,-2.12);
   crag(x,.37,z,r(.76,1.51),r(.52,1.68),r(.61,1.27),0x385957);
   if(j%3===0)antler(x,.941,z,r(.93,1.82),pick([0xb3805a,0xdf6441,0xe7bc70,0xe7ac89]),3)
  }
 }
 box(0,8.37,-10,41,.69,17.53,0x1b5aa2,19);
 for(let j=-4;j<=4;j++)cyl(j*3.34,7.92,-10,.19,.18,.056,0x95e7f8,3,16);
 for(let j=0;j<10;j++)box(0,.009,-2-j*1.7,4.83,.014,.038,0x387a8f,15)
}
function habitat(g){
 let {id,w,d,h,l}=g;
 box(0,h*.49,-d-l+.62,w-.59,h+2,.57,0x2c8fc1,19);
 box(0,h+.16,-d-l*.5,w-.44,.27,l,0x308592,19);
 box(0,-.162,-d-l*.5,w-.51,.32,l,0x87876a,5);
 for(let s of [-1,1])box(s*(w*.5-.51),h/2,-d-l/2,.38,h+1,l,0x3e777c,19);
 for(let i=0;i<84;i++){
  let x=r(-w*.48,w*.48),z=-d-r(l*.52,l*.92),size=r(.49,2.58)*(1+.55*abs(x)/w),y=r(.39,2.14)+smooth((abs(x)/w-.23)*5)*3.21;
  if(['manatee','care','beluga'].includes(id)){
   z=-d-l+r(1.08,2.01);size=min(size,1.37);
   if(abs(x)<w*.407)y=min(y,2.391)
  }
  if(i%3===1&&id==='shark'&&abs(x)>9.1){y*=1.66;size*=1.42}
  crag(x,0,z,size,y,size,pick([0x426262,0x486164,0x345456,0x44514b]));
  if(i%5===0&&id!=='beluga')antler(x,y*.843,z,r(.58,1.84),pick([0xc56548,0xc69c74,0xe7b675,0x9a7ba3]),3)
 }
 for(let j=0;j<34;j++){
  let x=r(-w*.46,w*.46),z=-d-r(1.6,l*.36),h=r(.21,.93);
  crag(x,0,z,h,h*.65,h*.75,0x556459);
  if(id==='manatee'||id==='shark')for(let k=0;k<9;k++)spear(x,h*.3,z,id==='manatee'?r(.39,1.13):r(.19,.54),pick([0x719352,0x276751,0x8eaa4e]))
 }
 if(id==='shark'||id==='manatee'||id==='dolphin'){
  for(let j=0;j<(id==='shark'?43:19);j++){
   let x=r(-w*.385,w*.385),z=-d-r(1.1,l*.39);
   if(id==='manatee'){
    for(let k=0;k<10;k++)spear(x,.02,z,r(.53,1.19),pick([0x93a644,0x447a41,0x9ea756]));
   }else{
    let a=r(.23,.97),c=pick([0xc27c61,0xdb9763,0xaa6986,0xb49868,0x897a6f]);
    crag(x,.092,z,a,.54*a,a,0x4a524e);
    if(j%2===0)antler(x,.29*a,z,1.11*a,c,4);
    else for(let i=0;i<10;i++){
     let sz=a*r(.27,.67);orb(x+r(-.45,.45)*a,.42*a+.094*i*a,z+r(-.38,.38)*a,sz,sz*.18,sz,c,5,13)
    }
   }
  }
 }
 const shafts=new T.Mesh(new T.PlaneGeometry(w-1,h+.2),shader(`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,common+`
 varying vec2 v;
 void main(){
 vec2 st=vec2(v.x*2.7-v.y*.17,clock*.011);
 float a=fb(st)*.66+fb(st*4.4)*.22+fb(st*11.3)*.12;
 gl_FragColor=vec4(.42,.82,1.,max(0.,a-.372)*(.16+.67*v.y));
 }`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending}));shafts.position.set(0,h*.5,-d-.27);g.root.add(shafts);
 let part=new T.BufferGeometry().setFromPoints(Array.from({length:id==='shark'?1860:840},()=>V(r(-w*.49,w*.49),r(-.2,h),r(-l*.5,-.36)-d)));
 let dust=new T.Points(part,new T.PointsMaterial({size:.016,color:0xa7deef,transparent:true,opacity:.26,depthWrite:false}));
 g.root.add(dust);g.frames.push(t=>{dust.position.y=.34*sin(t*.47);dust.position.x=.32*sin(t*.36)})
}
function iceFloes(g){
 const {w,d,h,l}=g;
 box(0,h*.5,-d-l+.48,w-.31,h+2,.58,ice,23);
 box(0,h+.27,-d-l*.5,w-.33,.29,l,0x718695,18);
 for(let j=-4;j<=4;j++){
  let x=j*3.84;
  box(x,h-.03,-d-l*.5,.182,.32,l,0x627c89,15);
  for(let i=0;i<4;i++){
   box(x,h-.165,-d-1.98-i*3.46,1.03,.18,1.71,0x617587,15);
   box(x,h-.259,-d-1.98-i*3.46,.95,.049,1.67,0xccecf9,3)
  }
 }
 winterCoast(g)
}
function outdoors(g){
 let {w,d,l,h,kind,id}=g,stage=kind==='stage',touch=kind==='touch',hw=w*.5;
 box(0,-.19,-d*.5,w,.39,d+.75,stage?0x9e9387:0x946f4d,stage?6:14);
 for(let j=0;j<floor(d*4);j++)box(0,.013,-j*.25,w,.006,.011,0x3c3125,14);
 fence(V(-hw+.51,0,-d+.33),V(hw-.51,0,-d+.33),0,touch||id==='bird'?.78:.99);
 for(let s of [-1,1]){
  fence(V(s*(hw-1.06),0,-d+.39),V(s*(hw-1.06),0,-.12));
  fence(V(s*3.16,0,.037),V(s*(hw-1),0,.037));
  for(let j=0;j<9;j++)tree(s*(hw+.27),-d-j*l/9,r(5,10)); 
 }
 if(id==='dolphin'){island(g);return}
 if(id==='bird'){heronLagoon(g);return}
 if(id==='ray')shoalWater(g);
 const level=touch?.279:.23;
 if(id!=='ray')box(0,level-.31,-d-l*.5,w,.62,l,0x0f7281,9);
 if(!touch&&(!stage||id==='lshow')){
  box(0,.105,-d-l*.5-1.6,w,.82,l-3.1,0xb3a38e,5);
  for(let j=0;j<41;j++){
   let x=(j/40-.5)*(w-.36),depth=3.38+.4*sin(x*1.18);
   crag(x,.279,-d-depth,r(.41,1.23),r(.17,.311),r(.49,1.11),pick([0x857867,0x908071,0x847264]));
   if(!stage&&abs(x)>(id==='walrus'?10.34:id==='lion'?9.19:7.09)){
    crag(x,.52,-d-r(4.92,7),r(.69,1.63),r(.61,1.92),r(.56,1.12),0x766953);
    for(let i=0;i<13;i++)spear(x,.42,-d-r(3.5,5.84),r(.54,1.64),pick(trees))
   }
  }
 }
 if(id==='lshow'){
  box(0,.46,-d-6.42,21,.54,3.9,0x866847,14);
  let ss=seed;coveStage(g);seed=ss
 }
 if(id==='touch'){
  // Shallow view into a pool with a clear rippling water skin.
  box(0,.29,-d-l*.5,w,.11,l,0x83b6a2,29);
  translucent(g.root,()=>box(0,.916,-d-l*.5,w,.012,l,0x52c6e8),0x61cada,.139);
  for(let j=0;j<50;j++)crag(r(-9,9),.345,-d-r(1,l-.5),.29,.136,.22,0x97907d);
 }
 for(let i=0;i<28;i++){
  let x=(i/27-.5)*(w-1);
  crag(x,.15,-d-l+(id==='ray'?.15:1.28),2.13,r(1.7,4.98),id==='ray'?1.29:2.23,pick([0x735c45,0x8d7663,0x907d6c]));
  if(!stage){
   for(let k=0;k<5;k++)spear(x,.48,-d-l+(id==='ray'?1.47:id==='otter'?2.27:4.11),r(.8,2.56),pick(trees));
   bush(x,2.22,-d-l+1.86,1.47);
   if(i%4===1)palm(x,-d-l+1,r(6,13))
  }
 }
 if(stage){
  for(let j=0;j<12;j++){
   let w1=hw-1.49;
   for(let s of [-1,1]){
    let z=-d*.4-j*.65;
    box(s*(w1*.5+2),.35+.36*j,z,w1-4,.67,.86,0x526c85,18);
    for(let i=0;i<w1-5;i+=.86){
     box(s*(i+4.74),.77+.36*j,z,.71,.134,.65,0x265677);
     box(s*(i+4.74),.97+.36*j,z+.3,.71,.57,.18,0x34688c)
    }
   }
  }
  for(let j=0;j<=12;j++){
   let z=-j*(d+l)/12;
   pipe([[-hw,5,z],[-hw*.71,14,z],[0,18,z],[hw*.71,14,z],[hw,5,z]],.16,white,15,30,8);
   if(j%4===0)for(let s of [-1,1])cyl(s*hw,3,z,.41,.41,6,iron,15)
  }
  grid(82,20,(u,v)=>V((u-.5)*w,5.6+13*pow(sin(PI*u),.59),-v*(d+l)),0x487597,13);
  for(let j=-4;j<=4;j++){
   let x=j*5.7,H=6+2.14*cos(j*2.3);
   if(id==='bshow'){
    for(let k=-2;k<=2;k++){
     let h=H*(1.07+.245*sin(k*3+j*7)),p=x+k*1.23;
     crag(p,1.88,-d-l+6.53,1.52,h,1.77,0x9db9cf,23);
     crag(p,h+1.31,-d-l+6.56,1.39,1.26,1.59,ice,23);
     crag(p,.62,-d-l+8.79,2.12,r(.78,1.86),1.77,0xa7c4cf,23)
    }
    continue
   }
   let zz=-d-l+8.13;
   for(let y of [1.36,H-2.14,H+.13])box(x,y,zz,5.86,.24,.47,0xe9d4ac,18);
   for(let s of [-1,1]){
    box(x+2.73*s,H/2,zz,.25,H,.31,0xe0cab8,18);
    if(j%2===0)palm(x+2.15*s,zz+1.27,r(6.66,9.36))
   }
   for(let s of [-1,0,1]){
    box(x+1.53*s,2.84,zz,1.025,1.32,.25,0x284253,1);
    box(x+1.53*s,2.84,zz+.151,.066,1.32,.06,white,15);
    box(x+1.53*s,3.52,zz,1.17,.17,.51,0xdbddc2,18)
   }
   for(let k=0;k<=15;k++)box(x-2.65+k*.353,H+.28,zz,.37,.26,1.23,0xac5d3d,14);
   crag(x,.147,zz+1.57,3.45,.69,2.09,0x9e866d);
   box(x,H/2,-d-l+6,5.9,H,4,pick([0xb7744e,0xe3c69c,0x6e9aa9,0x975c45]),18);
   for(let k of [-1.53,0,1.53])box(x+k,H-.96,-d-l+8,.97,1.56,.12,glass,1)
  }
 }
}
