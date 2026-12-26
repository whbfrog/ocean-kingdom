function emperor(g,o,small,front){
 const black=0x20242d,cream=0xf9f2de;
 let middle=joint(g,o,0,.116,0,()=>{
  let outline=spline([[.018,.041,-.112],[.094,.164,-.062],[.265,.241,-.008],[.415,.226,.021],[.57,.193,.045],[.714,.144,.062],[.804,.118,.063],[.907,.112,.068],[.953,.021,.066]]);
  grid(front?48:23,front?44:21,(u,t)=>{
   let b=outline.getPoint(t),a=u*TAU;
   return V(b.z+b.y*1.1*cos(a),b.x-.116,b.y*sin(a))
  },(u,t)=>{
   let a=cos(TAU*u),front=smooth((a-.131+.069*cos(t*9.61))*24),throat=smooth((t-.576)*9);
   let q=blend(0x373d45,0x171c23,throat);
   let belly=blend(0xf3f0de,small?0xe3e9e9:0xffcc68,.79*throat*front);
   return blend(q,belly,front*(1-smooth((t-.736)*8)))
  },38);
  for(let j=-2;j<=2;j++)featherLeaf(V(-.195,.062,j*.032),V(-.339,-.077,j*.038),.05,.006,black,38,4)
 });
 let head=joint(g,middle,.062,.682,0,()=>{
  let skull=spline([[-.04,.058,0],[.046,.124,.009],[.131,.145,.016],[.221,.103,.012],[.261,.057,.007],[.287,.002,.005]]);
  grid(front?52:27,front?34:22,(u,t)=>{
   let a=u*TAU,b=skull.getPoint(t);
   return V(b.z+b.y*1.09*cos(a),b.x,b.y*sin(a))
  },(u,t)=>{
   let a=cos(TAU*u);
   let side=bell((a+.135+.291*(t-.32))/.51)*bell((t-.272)/.24);
   let patch=max(smooth((side-.39)*3.9),smooth((a-.03)*4)*smooth((.23-t)*9));
   return blend(0x171a1d,0xffc14a,small?0:patch*.98)
  },38);
  body([[.076,.133,.015,.018],[.13,.117,.036,.044],[.236,.101,.021,.024],[.318,.084,.015,.013],[.342,.062,.003,.001]],0x2d2927,37,12);
  for(let s of [-1,1])pipe([[.136,.101,s*.042],[.197,.095,s*.032],[.275,.082,s*.019],[.316,.071,s*.015]],.006,small?black:0xe08844,39,12,5)
 });
 let bill=joint(g,head,.106,.093,0,()=>{
  body([[0,.01,.018,.033],[.069,-.009,.018,.026],[.183,-.017,.011,.022],[.222,-.025,.003,.008]],small?0x282522:0xbe6a39,39,9)
 });
 let blink=glintEyes(g,head,.101,.154,.119,small?.021:.018,small?0xe7e5e1:0x292427,0x514637);
 let fins=[],feet=[];
 for(let s of [-1,1]){
  fins.push([s,joint(g,middle,.008,.547,s*.137,()=>{
   grid(14,16,(u,v)=>{
    let k=sin(PI*(.071+v*.929))**.61;
    return V(-.111*v*v+.083*k*cos(TAU*u),-.493*v,s*(-.017+.133*v+.046*sin(v*PI)+.042*k*sin(TAU*u)))
   },(u,t)=>sin(TAU*u)<-.61?0xe9e6db:0x282e36,38)
  })]);
  feet.push([s,joint(g,o,-.017,.031,s*.082,()=>{
   orb(.055,.004,0,.107,.038,.069,0x3a3536,24,11);
   for(let i=-1;i<=1;i++){
    let x=.172-.017*abs(i);
    beam(V(.024,.016,.011*i),V(x,-.004,i*.052),.026,0x413a34,24,.019,8);
    beam(V(x-.017,.004,i*.052),V(x+.029,-.014,i*.058),.014,0x1e1c1b,37,.003,6)
   }
  })])
 }
 return (t,j,phase,mode)=>{
  let react=envelope(phase,.44,2.44,1.29),u=t*1.47+j*2.68;
  let attention=react*(.5+.5*cos(phase*2.76));
  let natural=bell((sin(t*.39+j*1.31)-.953)*9)*(1-react);
  let stride=(j%3===0?.19:0)+react*(mode===1?.56:.83);
  let walk=sin(7.37*t+2*j)*stride;
  middle.rotation.x=.028*cos(u)+.151*walk;
  middle.rotation.z=-.044-.12*natural+.063*react;
  middle.position.y=.116+.034*abs(walk)+.006*cos(u*1.39);
  head.rotation.y=.42*sin(u*.58)+.59*natural+react*.137*sin(phase*6.12);
  head.rotation.x=.095*sin(.84*u)+.36*attention;
  head.rotation.z=.09*sin(u*1.137)-.58*natural+.165*attention+.494*react*bell((phase-.92)*3);
  bill.rotation.z=-.29*react*(bell((phase-.74)*9)+bell((phase-1.16)*10));
  for(let [s,q] of fins){
   q.rotation.x=-s*( .165+.066*sin(u)+.142*s*walk+react*(.49+.31*sin(phase*9.42)));
   q.rotation.z=-.103+.218*s*walk
  }
  for(let [s,q] of feet){q.position.x=-.017+.082*s*walk;q.position.y=.031+.061*max(0,s*cos(t*7.37+2*j))*stride}
  blink(lid(t,j*.616))
 }
}
function colony(g){
 let seed0=seed;seed=13453;
 for(let j=0;j<24;j++){
  let front=j<9,a=front?[.34,-.42,.89,-.95,-.19,.69,-.71,.45,-.46][j]:r(-1.79,1.49);
  let x=front?[.15,-.716,1.13,-1.575,2.614,3.61,-2.73,-3.76,4.07][j]:(j-16)*1.68+r(-.34,.34);
  let z=-g.d-(front?[4.68,4.96,5.22,5.72,4.74,5.9,4.87,5.28,4.89][j]:r(6.42,8.8)),small=front?j===2||j===6:j%3===0;
  let root=joint(g,g.root,x,1.018,z),size=small?.712:r(1.061,1.181);
  root.scale.setScalar(size);let act=emperor(g,root,small,front);
  let a0=creature(g,root,small?'阿德利企鹅':'帝企鹅',()=>V(.028,.61,0),.493,front?2.68:3.31);
  contact(root,0,.01,0,.462,.354);
  g.frames.push(t=>{
   let u=lifeTime(a0,t),q=envelope(u,.54,2.51,1.14);
   let y=-PI/2+a+.108*cos(.673*t+j);
   let [X,Z]=g.from(cam.position.x,cam.position.z),b=atan2(z-Z,X-x);
   root.rotation.y=y+q*atan2(sin(b-y),cos(b-y));
   root.position.z=z+.055*cos(t*.677+j)+q*.27;
   root.position.x=x+.043*cos(t*1.92+j)+q*.069*sin(t*7.37+2*j);
   act(t,j,u,a0.variant)
  })
 }
 for(let i=0;i<3;i++)life(g,()=>penguin(true),(o,t)=>{
  let u=t*.223+i*2.096;
  o.position.set(9.7*sin(u),.592+.058*cos(6*u),-g.d-2.05+.77*cos(u));
  o.rotation.set(-.11,atan2(sin(u),10*cos(u)),-PI*.5+.09*sin(t*3.1),'YXZ');o.scale.setScalar(.713)
 });
 seed=seed0
}
function northernBear(g){
 let t0=seed;seed=16523;
 const pose=new T.Vector4(0,0,0,0),gait=new T.Vector4(0,0,0,0);
 let coat=shader(vertex,fragment,{}, {...g.m.uniforms,bearPose:{value:pose},bearGait:{value:gait}});
 let bear=joint(g,g.root,0,.911,-g.d-5.73);batch(bear,bearCoat,coat);
 let b=creature(g,bear,'北极熊',()=>V(.29,.936,.0),1.13,4.76);
 contact(bear,0,.023,0,1.625,.69);
 let pads=[];
 for(let s of [-1,1])for(let x of [-.742,.761])pads.push([contact(bear,x,.024,s*.229,.37,.207),x,s]);
 bear.scale.setScalar(1.116);
 const pos=t=>{
  let k=t*.153+.117*sin(.306*t)-.29;
  return [4.52*sin(k),-g.d-5.49+1.21*cos(k),atan2(1.21*sin(k),4.52*cos(k)),k]
 };
 g.frames.push(t=>{
  let u=lifeTime(b,t),e=envelope(u,.615,2.85,1.46);
  let now=pos(t),then=pos(b.stamp+.31),x=mix(now[0],then[0],e),z=mix(now[1],then[1],e),heading=now[2];
  let [X,Z]=g.from(cam.position.x,cam.position.z);
  let facing=atan2(z-Z,X-x);
  let turn=atan2(sin(facing-heading),cos(facing-heading));
  let natural=bell((sin(.762*t+1.4)-.891)*5);
  let neck=clamp(turn,-1.79,1.79);
  bear.rotation.y=heading+e*neck*.479;
  bear.rotation.z=0;
  bear.position.set(x,.885,z);
  let walk=.36+.64*abs(cos(now[3]));
  pose.set(neck*(.107+.219*natural+.516*e)+.054*sin(t*1.7),-.087+.079*cos(t*1.47)+.216*e*sin(u*3.71)+.069*natural,.048*sin(.92*t)+e*.262*sin(u*2.71),e);
  gait.set(3.92*t,walk*(1-e),lid(t,.94),e*(b.variant===1?.45:1));
  for(let [pad,X,S] of pads){
   const ph=gait.x+(X*S<0?PI:0),paw=X>0&&S>0?gait.w:0;
   pad.position.x=X+.214*sin(ph)*gait.y+.231*paw;
   const strength=1-.46*max(paw,max(0,cos(ph))*gait.y);
   pad.scale.set(.37*strength,1,.226*strength)
  }
 });
 local(6.97,.905,-g.d-4.78,3.72,()=>polar(true),.45);contact(g.root,6.97,.921,-g.d-4.78,1.12,.58);
 seed=t0
}
function waterfront(g){
 let s0=seed;seed=146;
 for(let j=0;j<7;j++){
  let x=[-.372,-2.48,2.513,-3.87,4.23,6.19,-5.5][j],z=-g.d-[4.26,5.074,4.62,4.05,5.66,4.59,4.6][j];
  let a=[-1.156,-1.88,-1.234,-.16,-2.81,-.79,.43][j],root=joint(g,g.root,x,.833,z);
  let act=pelicanModel(g,root),p=creature(g,root,'白鹈鹕',()=>V(.162,.815,0),.91,2.96);
  root.scale.setScalar(r(.958,1.128));contact(root,0,.014,0,.76,.492);
  g.frames.push(t=>{
   let phase=lifeTime(p,t),e=envelope(phase,.55,2.66,1.49);
   root.rotation.y=a+.069*sin(t*.98+j)+e*clamp(-1.05-a,-.566,.566);
   act(t,j*2.468,e,phase,p.variant)
  })
 }
 for(let j=0;j<3;j++){
  let root=joint(g,g.root,0,.47,0),act=turtleModel(g,root);
  let a=creature(g,root,'绿海龟',()=>V(.071,.088,0),.92,2.65);
  let k0=j*2.094-.697;
  let positionAt=t=>{let k=.174*t+k0;return [5.33*sin(k),-g.d-2.29+.719*cos(k),atan2(.719*sin(k),5.33*cos(k))]};
  g.frames.push(t=>{
   let phase=lifeTime(a,t),e=envelope(phase,1.05,3.05,1.99);
   let now=positionAt(t),stop=positionAt(a.stamp+.619);
   let z=mix(now[1],-g.d-1.69,e),x=mix(now[0],stop[0],e);
   root.position.set(x,.391+.022*sin(.88*t+j)+e*.093,z);
   let [X,Z]=g.from(cam.position.x,cam.position.z),f=atan2(z-Z,X-x);
   root.rotation.set(.131*sin(t*2.47+j),now[2]+e*atan2(sin(f-now[2]),cos(f-now[2])),.035*sin(1.51*t)+e*.169,'YXZ');
   root.scale.setScalar(j===0?1.09:.916);
   act(t,j*2.47,e)
  })
 }
 seed=s0
}
