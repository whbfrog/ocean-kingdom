// The station uses the tangent of the last brake straight as its local axis.
const wingPlatform=wing.frame(-10);
const depotYaw=atan2(-wingPlatform.d.x,-wingPlatform.d.z);
const depotXZ=(x,z)=>[wingPlatform.p.x+x*cos(depotYaw)+z*sin(depotYaw),wingPlatform.p.z-x*sin(depotYaw)+z*cos(depotYaw)];
const boarding=depotXZ(-19.7,0);
const rampStart=depotXZ(-30,0);
const rideSite={id:'coaster',kind:'ride',name:'鹦鹉过山车',zone:'雨林飞翔',animal:'宽翼过山车 · 第一视角',icon:'coaster',x:boarding[0],z:boarding[1],view:boarding,gate:rampStart,a:depotYaw-PI/2,type:3};
const wingRegion=(x,z)=>{
 const dx=x-wingPlatform.p.x,dz=z-wingPlatform.p.z;
 return [dx*cos(depotYaw)-dz*sin(depotYaw),dx*sin(depotYaw)+dz*cos(depotYaw)]
};
function wingStation(){
 let o=wingPlatform.p,h=o.y,dark=0x493126,old=0x855934,warm=0xbe864d;
 local(o.x,0,o.z,depotYaw,()=>{
  // Elevated timber platforms with a recessed track pit.
  box(0,.16,0,16.8,1.01,30,0x998878,18);
  for(let s of [-1,1]){
   box(s*6.22,1.84,0,4.63,4.33,29.8,0x624837,14);
   box(s*6.22,4.051,0,4.77,.23,29.84,0xd4bd96,18);
   box(s*3.993,4.186,0,.16,.046,29.68,0xe5bb39);
   // Service grilles beneath the suspended seats. Keep the marked outer
   // edge and the panel joints visible at a shallow angle from the platform.
   box(s*2.58,2.746,0,2.71,.18,28.57,0x282a29,60);
   for(let j=-7;j<=7;j++){
    box(s*2.58,2.856,j*2.018,2.692,.052,.046,0x6a6d68,57);
    for(let side of [-1,1]){
     const x=s*2.58+side*1.292;
     box(x,2.856,j*2.014,.091,.048,2.006,0xc99f3b,56);
     cyl(x,2.89,j*2.014,.033,.033,.041,0x545c5b,57,6)
    }
   }
   for(let k of [1.42,2.58,3.75])box(k*s,2.442,0,.102,.58,28.68,0x434749,57);
   for(let j=-3;j<=3;j++)beam(V(1.32*s,2.542,4.46*j),V(3.984*s,.51,4.46*j),.142,0x565857,57)
   for(let j=-5;j<=5;j++){
    const z=j*2.45;
    box(6.45*s,4.156,z,4.22,.064,.046,old,14);
    // Boarding gates, latches, spring hinges.
    for(let x of [4.27,6.3]){
     cyl(s*x,4.743,z,.058,.058,1.19,0x484b43,57,7);
     cyl(s*x,5.35,z,.081,.081,.071,0x978268,57,8)
    }
    for(let k of [4.54,5.24]){
     beam(V(4.28*s,k,z),V(6.32*s,k,z),.04,0xb9ac91,57);
     beam(V(4.28*s,k,z),V(4.28*s,k,z+2.36),.052,0xc4b9a6,57)
    }
    for(let k=0;k<6;k++)box(4.28*s,4.89,z+.33*k+.284,.028,.7,.028,0x4e5850,57);
    box(4.28*s,5.07,z+.44,.082,.22,.49,0xc28738,56)
   }
   for(let j=-3;j<=3;j++){
    let z=j*4.91;
    cyl(s*7.96,5.13,z,.367,.28,11.1,old,14);
    for(let y of [4.5,6.89,8.06,8.32])cyl(s*7.96,y,z,.383,.383,.21,dark,14);
    beam(V(7.91*s,6.28,z),V(5.23*s,8.57,z),.155,old,14,.147,8);
    beam(V(s*8.1,8.32,z),V(0,12.94,z),.214,old,14,.19,8);
    beam(V(s*5.6,8.45,z),V(0,12.82,z),.124,dark,14,.109,8);
    beam(V(s*3.8,8.45,z),V(s*3.8,10.71,z),.109,dark,14,.11,8);
    if(s<0)box(0,8.47,z,17.22,.38,.32,dark,14);
    if(j<3){
     const q=z+2.455;
     box(7.98*s,4.69,q,.186,1.1,4.91,old,14);
     box(7.98*s,5.26,q,.28,.092,5.1,warm,14);
     for(let l of [-1,1])beam(V(7.94*s,8.04,q-2.44*l),V(7.94*s,6.76,q-1.43*l),.107,old,14);
     for(let l=0;l<9;l++)box(s*8.12,2.02,z+.533*l,.205,4.2,.43,shade(old,.71+.27*rand()),14)
    }
    if(j%2===0){
     cyl(s*4.93,7.89,z,.038,.038,1.01,dark,14,7);
     cyl(s*4.93,7.32,z,.246,.204,.62,0xffdfa0,3,8);
     cyl(s*4.93,7.69,z,.384,.128,.251,dark,14,8);
     cyl(s*4.93,6.99,z,.245,.27,.073,dark,14,8)
    }
   }
   for(let i=0;i<21;i++){
    let x=s*(.231+i*.455),y=13.19-abs(x)*.555;
    box(x,y,0,.537,.325,33.42,shade(0x69402b,r(.8,1.14)),14);
    box(x,y+.203,0,.536,.176,33.41,shade(0x967048,r(.82,1.13)),14);
    for(let end of [-1,1])box(x,y-.08,16.72*end,.47,.518,.18,dark,14)
   }
   for(let k of [-1,1]){
    for(let x of [1,3,5,7])box(s*x,10.49-.27*x,15.18*k,1.999,4.39-.537*x,.113,old,14);
    box(s*6.71,5.928,15.07*k,3.52,4.39,.168,dark,14)
   }
   box(s*4.38,7.88,0,.342,.32,31.44,old,14);
   for(let j=0;j<17;j++)box(s*4.38,7.725,-14.9+j*1.86,.107,.08,.92,0xffde94,3)
  }
  // Steps and a feather-shaped timber portal facing the park.
  for(let j=0;j<23;j++){
   let x=-17.854+j*.403,H=(j+1)*.181;
   box(x,(H-.29)*.5,0,.42,H+.29,5.98,0xa49378,18);
   box(x,H-.023,0,.451,.062,6.28,0xd4b692,18)
  }
  for(let s of [-1,1]){
   for(let i=0;i<=6;i++)cyl(-17.98+1.56*i,1.12+.69*i,s*2.981,.108,.114,2.17,old,14,8);
   for(let h of [.692,1.25])beam(V(-18.18,h,s*2.98),V(-8.46,h+4.27,s*2.98),.087,dark,14);
   for(let x of [-18,-16]){
    cyl(x,3.18,s*3.47,.36,.246,7.07,old,14);
    for(let y of [.33,.63,2.31,4.96,5.42])cyl(x,y,s*3.47,.381,.382,.141,dark,14);
    for(let j=0;j<4;j++){
     let p=V(x-.213,5.35,s*3.47),q=V(x-.186,6.75+.461*j,s*(5.31-.52*j));
     beam(p,q,.312,[0xb64420,0xed9037,0x43837a,0x24625c][j],56,.029,11)
    }
   }
   for(let i=0;i<8;i++)beam(V(-18.5,6+i*.04,s*4.53),V(-18.5,7.6+i*.04,0),.159,i%2?dark:warm,14);
   for(let k=0;k<3;k++)box(-17.11,5.594+.146*k,0,2.971,.154,8.2,k===1?dark:old,14);
   cyl(-18.55,4.02,s*3.44,.28,.277,.72,0xffdd8c,3,8)
  }
  for(let j=0;j<6;j++){
   let z=16.6+j*4.7;
   box(15,4.31,z,15.04,9.61,4.78,0xbd8c54,14);
   box(15,9.22,z,16.18,.444,4.78,0x674839,14);
   for(let k=0;k<4;k++)box(7.48,4.71,z-1.76+k*1.12,.17,9.36,.102,0x765139,14);
   box(7.34,6.812,z,.127,1.134,3.511,0x374949,1);
   for(let k=-2;k<=2;k++)box(7.22,6.81,z+k*.804,.069,1.26,.044,0x57462b,14)
  }
 });
 flush()
}
function rideTunnels(){
 for(let [mid,width,depth] of [[wing.tags.under1,5.12,20],[wing.tags.under2,4.79,23]]){
  // Vault profiles stay in the fixed world up frame where the train banks below the bridge.
  const arch=(s,x,y)=>{
   let f=wing.frame(s),right=f.d.clone().cross(up).normalize();
   return f.p.addScaledVector(right,x).addScaledVector(up,y)
  };
  for(let side of [-1,1]){
   grid(32,2,(u,v)=>arch(mid+(u-.5)*depth,side*width,-7+v*10.46),0x856e56,64);
   grid(34,8,(u,v)=>arch(mid+(u-.5)*depth,side*width*cos(v*PI/2),3.39+2.46*sin(v*PI/2)),0x604a36,63);
   grid(32,4,(u,v)=>arch(mid+(u-.5)*depth,side*(width+2.91*v),3.29-11.38*v),0x736352,5);
   for(let i=0;i<=8;i++){
    let s=mid-depth*.5+depth*i/8;
    const end=i===0||i===8;
    let a=arch(s,width*side,-7),b=arch(s,width*side,3.44);
    beam(a,b,end?.552:.191,end?0x94704e:0x493932,14,undefined,9);
    let last=b;
    for(let j=1;j<=11;j++){
     let angle=j*PI/22,q=arch(s,width*side*cos(angle),3.4+2.46*sin(angle));
     beam(last,q,end?.517:.162,end?0xb1946d:0x5e5342,14);last=q
    }
    if(i%2===0){
     let p=arch(s,side*(width-.297),2.22);
     orb(p.x,p.y,p.z,.176,.272,.169,0xffdf9d,3,10);
     for(let v of [-1,1])cyl(p.x,p.y+.244*v,p.z,.215,.19,.099,0x3f362c,57,9)
    }
    if(end){
     for(let j=0;j<16;j++){
      let x=width+r(1.64,3.81),p=arch(s+r(-1.22,1.22),side*x,r(-5,1.841));
      stone(p.x,p.y,p.z,1.45,1.91,1.68,pick([0x866950,0x68564c,0x9b8468]));
      if(j%3===0)bush(p.x,p.y+1.12,p.z,1.78,0x527335,6)
     }
    }
   }
  }
  let a=wing.frame(mid),yaw=atan2(-a.d.x,-a.d.z);
  local(a.p.x,a.p.y,a.p.z,yaw,()=>{
   box(0,6.72,0,24.3,.739,7.55,0x695340,14);
   for(let x=-11;x<=11;x++)box(x,7.121,0,.979,.122,7.389,0x988063,14);
   for(let s of [-1,1]){
    box(0,8.232,s*3.51,24.31,.107,.128,0x523b2d,14);
    for(let x=-12;x<=12;x++)box(x,7.667,s*3.51,.123,1.31,.124,0x483f34,14);
    for(let x of [8.5,11.49]){
     cyl(x*s,(6.72-a.p.y-.51)/2,0,.589,.483,6.72+a.p.y+.51,0x80674b,14,9);
     bush(x*s,7.17,1.17,1.821);
     box((x+3)*s,.0,0,6.2,13.49,7.36,0x907d6a,5)
    }
   }
  })
 }
 flush()
}
function wingWater(){
 const m=shader(`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,common+`
 varying vec3 p;uniform sampler2D refTex;uniform mat4 refVP;
 void main(){
  vec3 v=normalize(cameraPosition-p);float t=clock*.043;
  vec2 d=texture2D(nois,p.xz*.017+t).ba+texture2D(nois,p.zx*.076-t*.41).ab-1.;
  vec3 n=normalize(vec3(d.x*.17,1.,d.y*.17));float f=pow(1.-sat(dot(v,n)),4.);
  vec4 uv=refVP*vec4(p,1.);
  vec3 w=texture2D(refTex,clamp(uv.xy/uv.w*.5+.5+.026*d,.004,.996)).rgb;
  float rip=fb(p.xz*.39+d*.37);
  vec3 c=mix(vec3(.045,.223,.189),vec3(.086,.618,.55),.65*fb(p.xz*.031)+.235*rip);
  float valid=smoothstep(.0,.05,min(.5-abs(uv.x/uv.w*.5),.5-abs(uv.y/uv.w*.5)))*step(0.,uv.w);
  w=mix(vec3(.46,.647,.779),w,valid);
  c=mix(c,w,.275+.53*f);
  c+=.123*vec3(.81,1.,.94)*smoothstep(.64,.89,rip+.08*d.x);
  c+=pow(sat(dot(reflect(-v,n),lit)),280.)*.95;
  gl_FragColor=vec4(mist(c*mix(vec3(1.),vec3(.3,.41,.64),night),length(cameraPosition-p),0.),1.);
 }`);
 const ribbon=(u,y,r)=>{let x=mix(135,227,u);return V(x-r*.707,y,x-206+r*.707+2*sin(u*8))};
 const pond=(u,y,r)=>circ(183,y,20,12+r,27+r,TAU*u);
 batch(waterPlane,()=>{
  grid(64,1,(u,v)=>ribbon(u,.013,(v-.5)*23.1),0x387e70);
  disc(183,.011,20,12,27,0x326952,9,80)
 },m);
 for(let s of [-1,1]){
  grid(64,1,(u,v)=>ribbon(u,-.243+.64*v,s*(11.41+.22*v)),0x86755f,5);
  for(let i=0;i<32;i++){
   let p=ribbon(i/31,0,s*12.3);
   if(!clearanceWing(p.x,p.z,4.8,-1,1.91)||passable(p.x,p.z))continue;
   stone(p.x,.05,p.z,r(.87,2.34),r(.61,1.17),r(.96,2.16),0x776a5c);
   bush(p.x,.56,p.z,r(1.17,2.78))
  }
 }
 for(let i=0;i<47;i++){
  let p=pond(i/47,0,r(.12,.55));
  if(abs(p.x-p.z-206)<18||!clearanceWing(p.x,p.z,5.1,-1,2.16))continue;
  stone(p.x,.28,p.z,1.61,.91,1.74,0x877969);
  if(i%2)bush(p.x,1.04,p.z,2.5)
 }
 // Emit a curtain of water at successive track positions as the leading car passes.
 let count=lean?825:1536,vertices=new Float32Array(count*3),ids=new Float32Array(count*3);
 const prior=seed;
 for(let i=0;i<count;i++){
  let offset=r(-19,10),a=wing.frame(wing.tags.splash+offset),side=i%2?-1:1;
  let q=railPoint(a,side*4.18);vertices.set([q.x,.163,q.z],i*3);
  ids.set([offset,rand(),side*(.34+rand())],i*3)
 }
 seed=prior;
 for(let i=0;i<(lean?462:945)*3;i++)rand();
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(vertices,3));geo.setAttribute('spray',new T.BufferAttribute(ids,3));
 let timer={value:0};
 let spray=new T.Points(geo,shader(`
  uniform float train,pix;
  attribute vec3 spray;varying float fade,shape;varying vec2 axis;
  void main(){
   float t=clamp((train-spray.x)*.038-.418*spray.y,0.,1.38);
   vec3 q=position+vec3(-1.,0.,1.)*spray.z*t*2.83;
   q.y+=max(0.,t*(13.+8.*spray.y-12.*t));
   fade=smoothstep(0.,.07,t)*(1.-smoothstep(.48,1.26,t));
   gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
   shape=fract(spray.y*49.413);
   vec3 velocity=vec3(-spray.z*2.83,13.+8.*spray.y-24.*t,2.83*spray.z);
   vec4 vec=projectionMatrix*viewMatrix*vec4(velocity,0.);
   axis=normalize(vec.xy-vec.w*gl_Position.xy/max(.81,gl_Position.w)+.0001);
   gl_PointSize=clamp((.029+.34*shape*shape)*pix/max(gl_Position.w,.8),1.,75.);
  }`,`varying float fade,shape;varying vec2 axis;uniform float night;
  void main(){
   vec2 uv=(gl_PointCoord-.5)*vec2(1.,-1.);
   float r=length(vec2(dot(uv,axis),dot(uv,vec2(-axis.y,axis.x))*(1.3+3.1*(1.-shape))));
   gl_FragColor=vec4(vec3(.84,.971,1.)*(1.-.48*night),fade*(.82-.48*shape)*(1.-smoothstep(.05,.5,r)));
  }`,
  {depthWrite:false,transparent:true},{train:timer,pix:uni('ridePixels',innerHeight)}));
 spray.frustumCulled=false;motion.add(spray);
 aviary.spray=spray;aviary.jetTime=timer;
 flush()
}
function wingLandscape(){
 wingStation();wingWater();rideTunnels();
 // Forest edge, climbing vines and a dense understory along the return.
 for(let tile=0;tile<30;tile++){
  for(let i=0;i<36;i++){
   let x=108+(tile%5+rand())*52,z=-182+(floor(tile/5)+rand())*51;
   const [a,b]=wingRegion(x,z);
   if(x<151&&z>23||z>100&&x<212||passable(x,z)||a>-26&&a<19&&b>-17&&b<48)continue;
   if(abs(x-z-206)<17&&x<238&&x>128||hu((x-183)*2,z-20)<29)continue;
   if(abs(z+93)<8&&x<202||x<132&&z>-82&&z<22)continue;
   let h=r(6.48,16.5);
   if(!clearanceWing(x,z,4.2+h*.58,0,h*1.27)){
    if(!clearanceWing(x,z,6.88,0,2.9))continue;
    bush(x,.61,z,r(1.1,2.26),pick(trees),6);continue
   }
   if(i%12===2&&abs(z)<91&&x<331)palm(x,z,h);
   else{
    let c=pick(trees);
    cyl(x,h*.328-.27,z,h*.025,.128,h*.71,0x614732,14,6);
    for(let j=0;j<4;j++){
     let p=circ(x,h*r(.57,.81),z,h*.183,h*.183,j*2.4+i);
     beam(V(x,h*.416,z),p,.136,0x675138,14,.046,5);
     bush(p.x,p.y,p.z,h*.272,shade(c,r(.86,1.29)),5)
    }
   }
   if(i%3)bush(x,1.1,z,r(1.2,2.43))
  }
  flush()
 }
 for(let i=0;i<3;i++){
  let x=126+15*i,z=-112-i*1.4;
  for(let j=0;j<3;j++){
   let p=V(x+(j-1)*2.43,21+8*i,z+(j%2)*1.8);
   beam(V(x,-.31,z),p,.54,0x27745a,56,.403,10);
   for(let k=0;k<6;k++)orb(p.x+1.34*cos(k),p.y+1.43*sin(k),p.z,.95,1.34,1.12,[gold,coral,turq][k%3],2,8)
  }
  footing('tower',x,z,1.13,-.57,2.68,1.93,0x908b83);
  animated(x,2,z,()=>{cyl(0,0,0,4.2,4.19,.924,coral,2,16);ring(0,.65,0,3.61,3.61,.39,gold,2)},(g,t)=>{g.position.y=3+(13+8*i)*(.5+.5*sin(t*.542+i))**.71})
 }
 // Rainforest service roofs beyond the ride, visible from the lift.
 for(let i=0;i<8;i++){
  let x=310-i*19,z=-146-4*cos(i*1.41),h=7+1.31*cos(i);
  box(x,h*.5-.31,z,18,h+1.1,20,0xb89876,18);
  box(x,h+.46,z,18.99,.43,21.21,i%2?0x9c7447:0x76786c,57);
  for(let j=0;j<4;j++)box(x-7+j*4.2,h+.8,z-5,2.4,.62,3.6,0x9e9e8f,57)
 }
 for(let i=0;i<4;i++)lodge(272+21*i,-73-21*(i%2),.96,0x94653d);
 // Old-growth fig with radial buttresses.
 let x=271,z=18;
 for(let i=0;i<22;i++){
  let a=i*2.4,h=r(13,23),R=r(4.2,8.3);
  let p=circ(x,h,z,R,R,a);
  pipe([circ(x,-.53,z,6.11,6.11,a),circ(x,3.5,z,2.58,2.58,a),circ(x,9,z,1.6,1.6,a),p],t=>1.75-1.46*t,0x6b5037,14,12,7);
  for(let j=0;j<4;j++){
   let b=circ(p.x,h+r(.1,2.56),p.z,3.1,3.1,j*2.4);
   beam(p,b,.34,0x684e38,14,.14,6);bush(b.x,b.y,b.z,4.91,pick(trees),10);
   if(!j)beam(b,b.clone().add(V(.1,-r(3,8),.16)),.069,0x49552b,7,.046,5)
  }
 }
 flush()
}
