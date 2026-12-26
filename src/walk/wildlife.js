const jetBlack=0x111920,ivory=0xf5efda;
function ray(){
 const blueBlack=0x1c3241;
 for(let sign of [-1,1]){
  grid(34,29,(u,t)=>{
   let h=pow(1-t,.63),c=cos(u*TAU);
   let leading=1.16-.633*t-.96*t*t+.141*bell((t-.31)*6);
   let trailing=-1.19+.65*t+.301*sin(PI*t)-.142*bell((t-.028)*9);
   return V(mix(trailing,leading,(1+c)*.5),(.276*exp(-t*4.7)+.071*h)*sin(TAU*u)+.216*t*t+.064*c*h,sign*t*2.42)
  },(u,t,p)=>{
   let b=smooth((-sin(TAU*u)-.016)*4.9);
   let stripes=.39*bell((t-.23)*8)*bell((p.x-.49)*3.34);
   let marks=bell((p.x+.44)*8)*bell((t-.18)*14);
   return blend(blend(blueBlack,0x9abfc8,stripes),blend(0xc7d8d4,0x2e4154,.64*marks),b)
  },12);
  pipe([[.937,.057,sign*.295],[1.224,.04,sign*.366],[1.448,.216,sign*.446],[1.64,.212,sign*.317]],t=>.164-.118*t,0x365261,12,15,9);
  eye(1.049,.114,.402*sign,.053);
  for(let j=0;j<5;j++){
   let x=.141+j*.121;
   pipe([[x,-.258,.21*sign],[x+.047,-.238,.34*sign],[x-.026,-.19,.45*sign]],.013,0x345564,12,7)
  }
 }
 pipe([[-1,0,0],[-1.86,.063,0],[-2.52,.133,-.105],[-3.382,.1,-.29]],v=>.061-.052*v,0x172e40,0,19);
 grid(12,12,(u,v)=>V(-.97-.22*v+.266*(1-v)*cos(TAU*u),.22*v+.076,.056*(1-v)*sin(TAU*u)),blueBlack,12)
}
function schoolFish(x,y,z,L,c){
 const sec=[[1,.049],[.77,.276],[.29,.378],[-.18,.327],[-.69,.137],[-.89,.056]];
 let base=positions.length/3;
 for(let [a,h] of sec)for(let i=0;i<=6;i++){
  let k=TAU*i/6;point(V(x+a*L,y+h*cos(k)*L,z+.55*h*sin(k)*L),shade(c,1.-.19*cos(k)),30)
 }
 for(let j=0;j<5;j++)for(let i=0;i<6;i++){let n=base+j*7+i;ix.push(n,n+1,n+7,n+7,n+1,n+8)}
 for(let s of [-1,1]){
  let tail=blend(c,0xb2984e,.45);
  quad(V(x-.76*L,y,z),V(x-1.28*L,y+.424*L*s,z),V(x-1.16*L,y+.157*L*s,z),V(x-L,y,z),tail,30);
  quad(V(x+.22*L,y+.34*s*L,z),V(x-.13*L,y+.52*s*L,z),V(x-.27*L,y+.32*s*L,z),V(x-.37*L,y+.26*s*L,z),c,30)
 }
}
const contactMap=shader(`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`varying vec2 v;void main(){gl_FragColor=vec4(.025,.049,.085,.73*pow(max(0.,1.-dot(v,v)),2.));}`,{transparent:true,depthWrite:false});
const shadowPlane=new T.PlaneGeometry(2,2).rotateX(-PI/2);
function contact(parent,x,y,z,rx,rz){
 const m=new T.Mesh(shadowPlane,contactMap);m.position.set(x,y,z);m.scale.set(rx,1,rz);m.renderOrder=1;parent.add(m);return m
}
function star(g,o){(g.stars??=[]).push(o);return o}
function life(g,draw,animate){
 const a=new T.Group();g.root.add(a);batch(a,draw,g.m);
 g.frames.push(t=>animate(a,t));animate(a,0);return a
}
function body(points,color,style=24,detail=30){
 // axial rings: X, elevation, half-height, half-width
 const v=spline(points.map(([x,y,h])=>[x,y,h])),w=spline(points.map(([x,y,h,z])=>[x,y,z]));
 grid(detail,detail*2,(u,t)=>{
  let p=v.getPoint(t),width=w.getPoint(t).z;return V(p.x,p.y+p.z*cos(TAU*u),width*sin(TAU*u))
 },color,style)
}
function eye(x,y,z,size){
 orb(x,y,z,size*.92,size,size,jetBlack,15,12);
 orb(x+size*.36,y+size*.38,z+Math.sign(z)*size*.75,size*.22,size*.22,size*.18,0xeff7fe,3,7)
}
function beluga(manatee=false){
 const hide=manatee?0x858278:0xecefed,k=21;
 body(manatee?[[1.61,-.14,.04,.05],[1.49,-.094,.192,.21],[1.28,.0,.26,.26],[.81,.04,.356,.38],[.27,.02,.49,.46],[-.33,0,.453,.458],[-.93,-.03,.241,.264],[-1.39,-.13,.091,.15],[-1.61,-.13,.02,.02]]:[[2.28,-.07,.02,.034],[2.14,-.057,.126,.22],[1.91,.125,.33,.347],[1.66,.14,.39,.36],[1.13,.04,.34,.359],[.57,.01,.511,.515],[.1,0,.535,.525],[-.67,-.02,.399,.4],[-1.56,-.06,.169,.165],[-2.16,-.05,.054,.105],[-2.21,-.05,.02,.02]],hide,k);
 for(let s of [-1,1]){
  if(manatee){
   eye(1.29,.069,s*.241,.024);orb(1.52,-.14,s*.101,.147,.18,.133,0x726f63,21,19);
   orb(1.56,.024,s*.052,.041,.018,.026,jetBlack,21);
   for(let j=0;j<16;j++)beam(V(1.57,-.12,s*.19),V(1.68+r(-.04,.04),r(-.25,-.073),s*r(.14,.29)),.002,0xf7eacd,21);
  }else{
   eye(1.815,.013,s*.326,.032);
   pipe([[2.212,-.09,.128*s],[2.078,-.13,.235*s],[1.85,-.081,.255*s]],.011,0x786967,21,14);
   grid(18,22,(u,v)=>V(-2.04-.43*v+cos(TAU*u)*.29*sqrt(1-v),-.037+sin(TAU*u)*.084*(1-v),s*(.045+v*.85)),hide,k)
  }
  let f=manatee?.28:.58;
  grid(20,20,(u,v)=>V(f+.05-.38*v+cos(TAU*u)*.186*sqrt(1-v),-.19-.52*v+sin(TAU*u)*.084*(1-v),s*(.32+v*(manatee?.27:.54))),hide,k)
 }
 if(manatee)orb(-1.61,-.119,0,.46,.076,.38,hide,k,28)
}
function penguin(small){
 let black=0x192431;

 const points=[[.01,.04,.04],[.105,.126,.149],[.218,.182,.207],[.42,.182,.226],[.57,.158,.181],[.74,.116,.13],[.81,.108,.109],[.91,.115,.113],[.984,.082,.087],[1.02,.003,.003]];
 let spine=spline(points);
 grid(38,40,(u,t)=>{
  let p=spine.getPoint(t);return V(sin(TAU*u)*p.y,p.x,cos(TAU*u)*p.z+.064*smooth((t-.45)*2))
 },(u,t)=>{
  let a=cos(TAU*u),mask=smooth((a-.005-.18*cos(t*8))*32);
  if(t>.708)mask*=1-smooth((t-.709)*41);
  let patch=small?0:bell((t-.679)/.112)*bell((a-.19)/.6);
  return blend(blend(black,0xf3f2ec,mask),0xf6b240,patch)
 },24);
 for(let i of [-1,1]){
  orb(i*.102,.923,.113,.017,.021,.02,small?ivory:black,24,12);
  eye(i*.107,.925,.119,.013);
  grid(12,12,(u,t)=>V(i*(.138+.083*sin(PI*t*.94)+.064*t+.034*cos(TAU*u)*(1-t)),.683-.467*t,.083*sin(TAU*u)*sqrt(1-t)-.104*t),black,24);
  orb(i*.073,.041,.067,.06,.035,.133,0x312d28,24,14);
  for(let j=-1;j<=1;j++)orb(i*.075+.029*j,.026,.175,.018,.018,.06,0x3a3632,24)
 }
 beam(V(0,.905,.151),V(0,.868,.348),.041,black,24,.005,12);
 beam(V(0,.88,.159),V(0,.861,.32),.028,small?black:0xe2852d,24,.002,9)
}
function mustelid(walrus,otter){
 if(otter){
  const pelt=0x583e2c,throat=0xb59b79;
  body([[-.93,.19,.02,.02],[-.72,.245,.211,.241],[-.45,.28,.269,.273],[.06,.308,.227,.219],[.32,.356,.19,.18],[.532,.433,.179,.175],[.753,.465,.211,.218],[.871,.469,.174,.194],[1.002,.431,.083,.089],[1.05,.428,.028,.025]],pelt);
  pipe([[-.81,.19,0],[-1.234,.102,.036],[-1.56,.069,.13],[-1.83,.041,.31]],v=>.128*(1-v*.89),pelt,24,22,9);
  orb(.698,.333,0,.228,.104,.176,throat,24,18);
  for(let s of [-1,1]){
   orb(.928,.413,.081*s,.114,.081,.091,throat,24,16);
   orb(.603,.556,.165*s,.061,.061,.05,0x39271d,24,13);
   eye(.873,.532,s*.161,.03);
   for(let i=0;i<17;i++)beam(V(1,.436+r(-.051,.025),s*.121),V(1.076+r(0,.062),.41+r(-.114,.077),s*r(.203,.344)),.0029,0xe3d1ac,24,.001,4);
   for(let x of [-.57,.358]){
    orb(x,.178,s*.179,.117,.168,.085,pelt,24,16);
    orb(x+.057,.059,s*.192,.16,.064,.089,0x372b23,24,15);
    for(let j=-2;j<=2;j++)orb(x+.187,.049,.185*s+.027*j,.052,.029,.022,pelt,24,7)
   }
  }
  orb(1.02,.463,0,.041,.038,.074,0x1d1a19,24,15);return
 }
 seaStatue(walrus)
}
function polar(fox=false){
 let c=fox?0xdadcd8:0xf0e7cf;
 body([[-1.23,.96,.04,.04],[-1.05,.89,.32,.318],[-.73,.863,.477,.465],[-.28,.86,.47,.416],[.268,.921,.452,.4],[.62,1.056,.454,.406],[.822,1.17,.34,.32],[1.055,1.237,.259,.238],[1.241,1.294,.236,.219],[1.394,1.287,.184,.18],[1.612,1.219,.121,.116],[1.718,1.228,.074,.109]],c);
 for(let s of [-1,1]){
  for(let x of [-.789,.673]){
   let d=x*s*.066,k=fox?24:x*s<0?31:32;
   orb(x+d,.642,s*.249,.22,.506,.191,c,k,21);
   beam(V(x+d,.63,.24*s),V(x+d*2,.158,.261*s),.198,c,k,.119,16);
   orb(x+.067+2*d,.105,s*.267,.23,.123,.161,c,k,22);
   for(let j=-1;j<=2;j++)beam(V(x+.251+d*2,.11,s*.247+j*.054),V(x+.284+2*d,.071,s*.251+j*.054),.018,0x433931,k,.007,6)
  }
  if(fox)cyl(1.14,1.581,.158*s,.144,.016,.321,c,24);
  else orb(1.16,1.49,.16*s,.073,.102,.081,c,24,16);
  eye(1.396,1.35,.167*s,.029);
  pipe([[1.425,1.153,.105*s],[1.56,1.132,.127*s],[1.716,1.21,.091*s]],.011,0x50423e,24,14)
 }
 if(fox)pipe([[-1.11,.9,0],[-1.48,.527,0],[-1.92,.285,-.13],[-2.47,.29,-.16]],v=>.214*sin(PI*v)+.04,white,24,22);
 orb(1.68,1.254,0,.081,.071,.115,jetBlack,24,18)
}
function pelican(){
 orb(0,.69,0,.61,.283,.32,white,24,22);
 for(let s of [-1,1]){
  beam(V(-.03,.67,.103*s),V(.016,.046,.167*s),.027,0xb97755,24);
  orb(.11,.036,.169*s,.144,.042,.056,0xc47958,24);
  orb(-.1,.745,.228*s,.5,.218,.146,0xd6d9d5,24,16)
 }
 pipe([[.38,.61,0],[.461,.97,0],[.32,1.266,0],[.461,1.41,0]],v=>.129-.024*v,white,24,28,12);
 orb(.472,1.457,0,.171,.14,.146,white,24,18);
 for(let i of [-1,1])eye(.57,1.482,.101*i,.026);
 beam(V(.533,1.434,0),V(1.293,1.34,0),.084,0xf0ac6a,24,.018,12);
 local(.821,1.333,0,0,()=>orb(0,0,0,.35,.104,.08,0xe5b052,24,18),1,0,-.097)
}
function tidePool(g){
 let {d}=g;
 for(let j=0;j<56;j++){
  local(r(-8.8,8.8),.39,-d-r(.35,4.5),r(0,TAU),()=>{
   if(j%3){
    let c=pick([0xdf602c,0xbf4636,0xe18242]);
    for(let k=0;k<5;k++)local(0,0,0,k*TAU/5,()=>{
     beam(V(0,.011,0),V(.238,0,0),.067,c,24,.012,9);
     for(let i=0;i<4;i++)orb(.06+i*.039,.055-.009*i,0,.009,.009,.009,ivory,24,6)
    })
   }else{
    orb(0,.08,0,.103,.104,.103,0x281c32,24);
    for(let k=0;k<83;k++){let h=rand(),s=sqrt(1-h*h);beam(V(0,.05,0),V(.168*s*cos(k*2.4),.08+h*.149,.168*s*sin(k*2.4)),.008,0x2e1439,24,.001,4)}
   }
  },r(.64,1.38))
 }
}
function spray(g,x,y,z,phase,period,scale){
 const geometry=new T.BufferGeometry();
 let v=[];
 for(let j=0;j<316;j++)v.push(rand(),rand(),rand());
 geometry.setAttribute('position',new T.Float32BufferAttribute(v,3));
 let s=new T.Points(geometry,shader(`
 uniform float clock,startTime,period;
 varying float alpha;
 void main(){
  float t=mod(clock-startTime,period)-position.z*.145;
  float a=6.28318*position.x;
  vec2 d=vec2(cos(a),sin(a))*(.21+position.y*t*3.1);
  float h=(2.14+position.z*4.)*t-4.91*t*t;
  vec4 p=modelViewMatrix*vec4(d.x,h,d.y,1.);
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(35./max(.001,-p.z),.81,7.);
  alpha=step(0.,t)*step(0.,h)*(.7-.43*position.z);
 }`,`varying float alpha;void main(){gl_FragColor=vec4(.75,.93,1.,alpha*(1.-smoothstep(.25,.5,length(gl_PointCoord-.5))));}`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending},{startTime:{value:phase},period:{value:period}}));
 s.position.set(x,y,z);s.scale.setScalar(scale);s.frustumCulled=false;g.root.add(s);
}
function residents(g){
 let {d,w,id,kind,h}=g;
 const circle=(fn,i,s,y,z,rx,rz,speed,offset=0)=>{
  return life(g,fn,(a,t)=>{
   let k=speed*t+i*2.4+offset;
   a.position.set(rx*sin(k),y+(id==='manatee'||id==='care'?.12:.27)*cos(2.4*k+i),z+rz*cos(k));
   a.scale.setScalar(s);a.rotation.set((id==='care'||id==='manatee'?0:.037*sin(k*4)),atan2(rz*sin(k),rx*cos(k))+(speed<0?PI:0),.054*sin(t*.91+i),'YXZ')
  })
 };
 if(id==='shark'){
  star(g,circle(()=>swimmer(),0,1.04,3.94,-d-8.83,13.83,5.99,.106));
  star(g,circle(()=>swimmer(),0,.83,5.64,-d-10.04,14.63,4.93,-.106,1.571));
  for(let i=0;i<3;i++)circle(ray,i,.79,1.78+i*2.41,-d-8.94,15.3,4.19,-.151,1.22+i*.46);
  circle(ray,0,.78,4.93,-10,10,2.38,.27,1.88);
  circle(()=>swimmer(),0,.65,6.28,-12.6,13,1.82,-.119,-1.11)
 }
 if(id==='dolphin'){
  for(let i=0;i<4;i++){
   star(g,life(g,()=>swimmer(true),(o,t)=>{
    let a=t*.31+i*PI*.5,u=a*4.01;
    let v=(u-4.1+TAU*100)%(TAU*4)-PI*.5;
    let jump=i%2===1?0:max(0,1-v*v*.48);
    o.position.set(8.73*sin(a),.086+.224*sin(u)+1.46*jump,-d-6.99+4.71*cos(a));
    o.rotation.set(.04*cos(u),atan2(4.71*sin(a),8.73*cos(a)),.168*cos(u)-.67*v*sqrt(jump),'YXZ');
    o.scale.setScalar(i===2?.976:1.1)
   }))
  }
 }
 if(['manatee','beluga','care'].includes(id)){
  let size=id==='manatee'?1.16:id==='beluga'?1.13:1.02;
  for(let i=0;i<3;i++){
   let small=id==='care'&&i===1;
   star(g,circle(()=>id==='dolphin'||id==='care'?swimmer(true):beluga(id==='manatee'),small?0:i,size*(small?.59:1-i*.073),small?1.75:2.32+i*.83,-d-5.34-small*1.17,w*.33,3.08-i*.32,id==='manatee'?.123:.228,small?-.068:0))
  }
 }
 if(['shark','manatee','care'].includes(id)){
  for(let i=0;i<(id==='shark'?13:5);i++){
   let z=-d-r(3,10),y=r(1.3,h-.6),L=w*.3,v=r(.09,.184),a=i*2.42;
   life(g,()=>{
    for(let j=0;j<34;j++){
     let x=r(-3,3);schoolFish(x,.34*sin(x)+r(-.62,.61),r(-.68,.68),v*r(.83,1.34),pick([0xe0e7ed,0x96bfd4,0xc8c6ae,0x60909c]))
    }
   },(o,t)=>{let k=a+t*.128;o.position.set(L*sin(k),y+.38*cos(k*3),z+1.27*cos(k));o.rotation.y=atan2(1.27*sin(k),L*cos(k))})
  }
  if(id==='shark')for(let i=0;i<4;i++)circle(()=>{for(let j=0;j<55;j++)schoolFish(r(-3.8,3.8),r(-.75,.75),r(-.72,.72),r(.064,.222),pick([0xadc6ca,0xb7af52,0xfce367]))},i,1,5.4,-9,11,4,.167)
 }
 if(id==='penguin')colony(g);
 if(id==='bear')northernBear(g);
 if(id==='walrus'||id==='lion')haulout(g);
 if(id==='otter')smallOtters(g);
 if(id==='bird')waterfront(g);
 if(id==='ray')shallowRays(g);
 if(id==='touch')tidePool(g);
 if(id==='lshow'){lionAct(g);return}
 if(kind==='stage'){
  for(let i=0;i<4;i++){
   if(id!=='lshow'){
    let origin=(i-1.5)*4.36,delay=i*.27,center=2.25+delay;
    for(let s of [-1,1])spray(g,origin+s*5.88,.236,-d-7.3-i,center+s*.983,4.9,s===1?1.17:.64)
   }
   life(g,()=>id==='bshow'?beluga():swimmer(true),(o,t)=>{
    let v=((t+10-i*.27)%4.9)-2.45;
    o.position.set(v*6+(i-1.5)*4.36,5-4.905*v*v,-d-7.3-i);o.rotation.z=atan2(-9.81*v,6);o.visible=o.position.y>-2.68;o.scale.setScalar(id==='bshow'?1.07:1.3)
   })
  }
 }
}
