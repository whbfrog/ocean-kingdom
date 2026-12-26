let mirror=new T.PerspectiveCamera(),mirrorRT=new T.WebGLRenderTarget(film?960:lean?352:576,film?540:lean?198:324);
uni('refTex',mirrorRT.texture);uni('refVP',new T.Matrix4());
const waterPlane=new T.Group();scene.add(waterPlane);
function lake(){
 const loopPts=Array.from({length:380},(_,i)=>bank(i/380,-11.5));
 let g=new T.ShapeGeometry(new T.Shape(loopPts.map(p=>new T.Vector2(p.x,-p.z)))).rotateX(-PI/2).translate(0,-.44,0);
 const material=shader(`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,common+`
 varying vec3 p;uniform sampler2D refTex;uniform mat4 refVP;
 void main(){
 vec3 eye=normalize(cameraPosition-p);
 vec4 pr=refVP*vec4(p,1.);
 vec2 uv=pr.xy/pr.w*.5+.5,v=p.xz;float t=clock*.027;
 vec2 a=texture2D(nois,v*vec2(.045,.085)+t).ba+texture2D(nois,v*vec2(.013,.048)-t*.71).ab-1.;
 float rip=fb(v*.13+t)-fb(v.yx*.078-t);
 vec3 n=normalize(vec3(.14*a.x,1.,.24*a.y+rip*.13));
 float f=pow(1.-max(0.,dot(eye,n)),3.);
 vec2 shift=vec2(a.x*.013,(a.y+rip)*.073);
 vec3 refl=texture2D(refTex,clamp(uv+shift,.002,.998)).rgb;
 vec3 body=mix(mix(vec3(.019,.374,.428),vec3(.061,.586,.56),fb(v*.013)),vec3(.009,.056,.133),night);
 float glint=pow(max(0.,dot(reflect(-eye,n),normalize(mix(lit,vec3(-.38,.115,-1.),sunset)))),420.);
 vec3 c=mix(body*(.93+.32*rip),refl,.232+.39*f+night*.24)+glint*vec3(1.,.82,.54)*(1.-night);
 if(night>.0){
  float q=(v.x+3.6*a.x+6.31*rip)*.20;
  vec3 rainbow=.57+.43*cos(vec3(0.,2.,4.)+clock*2.+q*.48);
  float pulse=pow(fb(v*vec2(.118,.65)-clock*.048),3.);
  c+=rainbow*night*exp(-abs(q)*.154)*(.11+pulse*1.17)*(.74+.26*sin(q*3.14));
  c+=night*vec3(.009,.059,.093)*(.6+1.3*rip);
 }
 gl_FragColor=vec4(mist(c,distance(p,cameraPosition),.0),1.);
 }`);
 waterPlane.add(new T.Mesh(g,material));
 for(let [a,b,y,c] of [[-11.51,10.24,-.036,0xc6ab91],[-11.5,-9.85,-.024,0xad9983],[-9.52,-9,-.021,0x805f4c],[-8.82,-7.9,-.02,0xcdbd9e],[7.89,8.57,-.022,0x9b755d]]){
  grid(380,1,(u,v)=>bank(u,mix(a,b,v),y),c,6)
 }
 grid(380,1,(u,v)=>bank(u,-11.52,-.67+.64*v),0x7d6b54,5);
 for(let i=0;i<190;i++){
  let a=bank(i/190,-11),b=bank((i+1)/190,-11);fence(a,b,0,1.06);
  if(i%4===1){let p=bank(i/190,-10.82);lamp(p.x,p.z)}
  if(i%8===2){
   let p=bank(i/190,-7.41);
   plantBed(p.x,p.z,2.12,2.064);palm(p.x,p.z,r(8,13));block(p.x,p.z,2.65)
  }
  if(i%9===5){let p=bank(i/190,-7.26);bench(p.x,p.z,atan2(-p.x,-p.z));block(p.x,p.z,1.26)}
 }
 flush()
}
let reflectionCounter=0;
function reflect(force=false){
 if(!force&&reflectionCounter++%3)return;
 waterPlane.visible=false;mirror.copy(cam);mirror.position.y=-cam.position.y-.88;let dir=cam.getWorldDirection(V());dir.y*=-1;mirror.lookAt(mirror.position.clone().add(dir));mirror.updateMatrixWorld();
 U.refVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
 U.reflPass.value=1;R.setRenderTarget(mirrorRT);R.render(scene,mirror);R.setRenderTarget(null);U.reflPass.value=0;
 waterPlane.visible=true
}
function avenues(){
 let n=0;
 for(let [w,ps] of boulevards){
  let y=-.016+n++*.00036,color=n===1?0xd4bdab:n%3===0?0xd4bda3:0xd1b79f;
  for(let j=0;j<ps.length;j++){
   let [x,z]=ps[j];disc(x,y,z,w*.5,w*.5,color,6,44);
   if(j<1)continue;
   let [a,b]=ps[j-1],len=hu(x-a,z-b);
   if(len<.01)continue;
   let dx=(z-b)*w*.5/len,dz=(a-x)*w*.5/len;
   quad(V(x-dx,y,z-dz),V(x+dx,y,z+dz),V(a+dx,y,b+dz),V(a-dx,y,b-dz),color,6)
  }
 }
 for(let s of [-1,1]){
  disc(0,-.022,173,36,41,0xd0b599,6);
  pathAccent(s);
 }
 disc(0,-.024,-155,39,22,0xd2b596,6);
 for(let j=0;j<4;j++)ring(0,-.016,-151,9+j*1.69,6.4+j*1.33,.042,j%2?bronze:0x8f7561,15,100);
 plantBed(0,171,12.82,15.68);
 for(let i=0;i<34;i++){
  let p=circ(0,0,171,r(5,10),r(9,12),i*2.4);
  if(i%4===0)palm(p.x,p.z,r(6.4,12));else tree(p.x,p.z,r(2.4,5.4));
  crag(p.x,.45,p.z,r(.76,1.66),r(.64,1.41),r(.66,1.54))
 }
 for(let s of [-1,1]){
  for(let j=0;j<4;j++){
   let x=s*(16+j*6.6);plantBed(x,-151,2.7,4);palm(x,-151,r(7,14));
   block(x,-151,3.2,4.49);
  }
 }
 flush()
}
function pathAccent(s){
 for(let x of [5.7,6.47,9.66,9.95]){
  box(x*s,-.009,262,.114,.013,129,x===6.47?0xa56455:0x836755,6)
 }
 for(let j=0;j<3;j++)ring(0,.001,171,14+j*.75,17.01+j*.81,.038,j===2?0x694d37:0xbf8364,15,100)
}
function storeFront(s,z,index){
 let theme=index%4,col=[0x98734d,0x597f7c,0x613e32,0x48647e][theme];
 box(14.14*s,2.71,z,.32,5.58,9.76,0x70543f,14);
 box(12.48*s,4.9,z,3.39,.43,9.73,col,14);
 box(12.48*s,-.066,z,3.39,.456,9.73,0xba9c78,18);
 for(let k of [-1,1]){
  box(12.86*s,2.46,z+k*4.32,3.34,5.01,.91,col,14);
  box(11.08*s,2.46,z+k*4.17,.21,5.02,.4,0xc4a773,15)
 }
 for(let i=-3;i<=3;i++){
  let p=z+i*1.12;
  box(13.69*s,2.26,p,.14,3.67,1.04,i%2?col:0x815638,14);
  if(abs(i)>0){
   for(let shelf=0;shelf<4;shelf++){
    let h=.48+shelf*.778;
    box(13.35*s,h,p,.87,.12,1.11,0xb07644,14);
    box(13.21*s,h-.075,p,.04,.026,.94,0xffda8e,3);
    for(let m=-2;m<=2;m++){
     let color=pick([0xe7d6b8,0x5ba7b3,0xc7785c,0xc9e3da,0xc59739,0xf4ddb3,0xa9522b]),q=r(.14,.51);
     box(13.14*s,h+.066+q*.5,p+.187*m,.275,q,.143,color,0);
     box(12.985*s,h+.085+q*.39,p+.187*m,.035,.054,.093,col,14)
    }
   }
  }
  if(i%2===0){
   cyl(12.87*s,4.05,p,.016,.016,1.12,0x352d28,15);
   cyl(12.87*s,3.65,p,.231,.071,.31,col,15);
   orb(12.87*s,3.499,p,.148,.146,.148,0xffe2a1,3,12)
  }
  if(abs(i)===2){
   box(12.04*s,.72,p,.93,1.33,1.92,col,14);box(12.02*s,1.39,p,1,.108,1.97,0xbb9359,15);
   for(let j=-2;j<=2;j++){
    let c=pick([0x68b7c1,0xdf8368,0xc7c9a4,0x65a0b5]),a=j*.349;
    orb(12*s,1.68,p+a,.153,.24,.156,c,0,9);orb(11.95*s,1.886,p+a,.17,.15,.163,c,0,9)
   }
  }
 }
 for(let k of [-1,1]){
  box(s*11.188,1.39,z+k*.25,.061,.76,.039,bronze,15);
  for(let h of [1.06,1.74])box(s*11.236,h,z+k*.25,.098,.04,.043,bronze,15)
 }
}
function shopGlass(){
 const glassMat=shader(`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,common+`
 varying vec3 p;uniform sampler2D led;
 void main(){
  vec3 look=normalize(cameraPosition-p),d=reflect(-look,vec3(1.,0.,0.));
  float r=pow(1.-abs(d.x),3.);
  vec2 coord=p.zy+d.zy*(16./max(.06,abs(d.x)));
  float sky=smoothstep(6.,19.,coord.y);
  float plant=fb(coord*.046);
  vec3 trans=mix(vec3(.13,.22,.19),vec3(.84,.88,.89),smoothstep(.376,.61,plant))*.72;
  if(coord.y<.01)trans=vec3(.46,.535,.552);
  vec3 color=mix(trans,texture2D(led,vec2(fract(coord.y*.021),fract(coord.x*.011+clock*.008))).rgb,sky);
  gl_FragColor=vec4(color*(1.-night*.54),.23+.55*r);
 }`,{transparent:true,depthWrite:false});
 batch(land,()=>{
  for(let s of [-1,1])for(let j=0;j<11;j++){
   let z=202.7+j*9.78,x=s*11.33;
   quad(V(x,.138,z-3.91),V(x,.138,z+3.91),V(x,4.69,z+3.91),V(x,4.69,z-3.91),white)
  }
 },glassMat)
}
function street(){
 shopGlass();
 ceiling();mat.uniforms.led=U.led;
 let roof=(u,v,h=0)=>V((u-.5)*(32+16*pow(abs(v*2-1),6)),15.9+4.9*sin(PI*u)+1.62*cos(TAU*v)+h,201+102*v-5.8*cos(PI*2*u)*pow(v,9));
 grid(48,82,(u,v)=>roof(u,v),blue,8);grid(48,82,(u,v)=>roof(u,v,1),0x04799c,13);
 for(let j=0;j<2;j++){
  let line=Array.from({length:36},(_,i)=>roof(i/35,j,.34));
  pipe(line,.94,0x056c98,13,60,16);
  pipe(line.map(p=>p.clone().add(V(0,-.855,0))),.121,aqua,2,60)
 }
 for(let s of [-1,1]){
  const wall=(u,v)=>V(s*(14.66+.68*sin(18*v+u*18)+.63*sin(51*u+v*6)+.34*cos(119*v+4*sin(u*29))+1.18*sin(PI*2*v)),5.5+v*12.19+sin(u*42)*.64,198+108*u);
  grid(270,108,wall,(u,v)=>blend(0xbb7146,0xe2aa72,.47+.38*sin(115*v+sin(37*u))),5);
  box(20*s,8.54,252,10.9,17.59,108,0xbc8059,5);
  for(let j=0;j<21;j++){
   let y=.052+j*.0458;
   pipe(Array.from({length:153},(_,i)=>wall(i/152,y).add(V(-s*.28,0,0))),j%5===0?.181:.112,j%5===0?0x167e93:0xeebc95,j%5?5:2,227)
  }
  for(let j=0;j<11;j++){
   let z=202.7+j*9.78;
   storeFront(s,z,j+(s<0?1:0));
   for(let k=-3;k<=3;k++){
    let p=z+k*1.12;
    box(s*11.31,2.48,p+.55,.11,4.84,.062,0xb99562,15);
    for(let l of [1,3.82,4.65])box(s*11.3,l,p,.09,.072,1.13,0x94633d,14);
    if(k%2===0)box(s*11.27,4.17,p,.086,.052,1,0xffe9b6,3)
   }
   // Scalloped awning and slatted fascia
   grid(48,9,(u,v)=>V(s*(11.63-2.14*v),4.84-.99*v+.246*sin(PI*v)-.103*sin(12*PI*u)**2,z+(u-.5)*8.3),[0x256960,0x295681,0x9c5638,0x916332,0x2d6373][j%5],13);
   for(let k=-3;k<=3;k++){
    pipe([[s*11.66,4.78,z+1.3*k],[s*10.38,4.46,z+1.3*k],[s*9.51,3.81,z+1.3*k]],.042,0xffdc96,2,12);
    beam(V(11.48*s,3.14,z+1.3*k),V(9.58*s,3.81,z+1.3*k),.035,bronze,15)
   }
   for(let k=0;k<7;k++){
    let x=r(10.64,12.44)*s,p=z+4.44+r(-.46,.41),a=r(-.71,.71);
    pipe([[s*11.42,.1,p],[x,3.18,p+a],[s*12,4.45,p-.3],[x,6.85,p-.81],[s*13.7,9.12+k*.34,p+.9]],v=>r(.98,1.02)*(.39-.31*v),pick([0x287455,0x65873a,0x216d63,0x288586]),0,31,10)
   }
   for(let k=0;k<4;k++)antler(12.54*s,6.4,z+r(-3,3),r(1.56,4.2),pick([0xe77751,0xe99943,0xeeae60,0x9f382a]),4);
   for(let k=0;k<16;k++){
    let a=r(.19,.59);orb(12.53*s+r(-.84,.95),r(5.37,7.59),z+r(-4,4),a,a,a,pick([0xc77451,0xf7d284,0xf4b387,0x497f8e]),2,12)
   }
   for(let t=0;t<6;t++){
    let x=s*(10.8+.28*sin(t*1.4)),a=z+4.09+.38*sin(t*2.3);
    beam(V(x,2.3+t*.67,a),V(x-.44*s,3.14+t*.66,a+.31),.19,pick([0xc39359,0xdab686,0x98815d]),5,.237,9)
   }
   if(j%2===0){plantBed(9.22*s,z+3.2,1.35,1.55);lamp(9.97*s,z-3.57);block(9.22*s,z+3.2,1.85,2)}
   else{bench(9.6*s,z+1.34,-s*PI/2);block(9.6*s,z+1.34,.93,1.59)}
  }
  for(let j=0;j<5;j++){
   let p=313+j*5;plantBed(10.2*s,p,1.93,2.34);if(j%2===0)palm(10.2*s,p,12);block(10.2*s,p,2.35,2.77)
  }
  for(let j=0;j<7;j++){let z=211+j*13.74;
   box(11.49*s,2.7,z,.1,5.4,1.24,0x8b6651,5);
   block(11.42*s,z,1)
  }
 }
 for(let j=0;j<7;j++)ring(0,.007,316,3.5+j*.85,3.5+j*.85,.027,j%2?0x665b4b:0x369398,15,94);
 flush()
}
const lodges=[[-152,12],[-163,28],[144,193],[-61,238],[-99,232],[179,35],[176,71],[-135,-40],[-164,-56],[51,-171],[74,-161]];
function greenery(){
 let clear=(x,z,w)=>{
  if(abs(x)<80&&abs(z)<140||passable(x,z))return false;
  for(let s of halls){let [a,b]=s.from(x,z);if(abs(a)<s.w/2+w+1&&b<4+w&&b>-(s.d+s.l+w))return false}
  if(x>28&&x<130&&z>191&&z<286||abs(x)<26&&z>180)return false;
  for(let i=0;i<6;i++)if(passable(x+w*cos(i*1.047),z+w*sin(i*1.047)))return false;
  return true
 };
 for(let j=0;j<10;j++)for(let i=0;i<8;i++){
  for(let k=0;k<21;k++){
   let x=(i-4+rand())*58,z=(j-4+rand())*56;
   if(!clear(x,z,3.5))continue;
   // Relocate a tree clear of the eaves without changing the seeded grove outside the site.
   if(lodges.some(([u,v])=>hu(x-u,z-v)<13.76)){
    let spot=lodges.find(([u,v])=>hu(x-u,z-v)<13.76);
    let a=atan2(z-spot[1],x-spot[0]);
    for(let e=0;e<26;e++){
     let X=spot[0]+15.28*cos(a+e*2.4),Z=spot[1]+15.28*sin(a+e*2.4);
     if(clear(X,Z,3.5)&&!lodges.some(([u,v])=>hu(X-u,Z-v)<13.76)){x=X;z=Z;break}
    }
   }
   if(abs(x)>198||z<-197||z>249){
    let a=r(5,12);footing("grove",x,z,a*.59,-.41,.28,.13,0x695844,14,5);
    for(let t=0;t<5;t++)branchCard(x,a*.69,z,a*.56,a*.59,pick(trees),t*2.4,r(.7,1.9))
   }else if(k%6===0)palm(x,z,r(7,14));else tree(x,z,r(5,12))
  }
  flush()
 }
 for(let i=0;i<120;i++){
  let p=bank(i/120,13.6);
  if(!clear(p.x,p.z,1.6))continue;
  plantBed(p.x,p.z,1.94,2);if(i%2===0)palm(p.x,p.z,r(8,14));else tree(p.x,p.z,6)
 }
 for(let i=0;i<38;i++){
  let p=bank((i+.5)/38,8.5);
  if(halls.some(g=>hu(g.x-p.x,g.z-p.z)<14))continue;
  lamp(p.x,p.z);block(p.x,p.z,.57)
 }
 flush()
}
function exterior(){
 plantAtlas();box(0,-1.13,28,1210,1.04,1200,0x465d39,7);
 // Dry land begins outside the lagoon retaining wall.
 let boundary=Array.from({length:380},(_,i)=>bank(i/380,-11.49));
 let groundRing=new T.Shape([[-535,465],[535,465],[535,-470],[-535,-470]].map(([x,z])=>new T.Vector2(x,z)));
 groundRing.holes.push(new T.Path(boundary.map(p=>new T.Vector2(p.x,-p.z))));
 place(new T.ShapeGeometry(groundRing).rotateX(-PI/2),0,-.127,0,1,1,1,0x51622c,7);flush();
 mountainRange();lake();avenues();street();greenery();
 castle();coaster();flume(-176,-129,true);flume(-188,56,false);
 for(let [x,z] of lodges)lodge(x,z,r(.97,1.44),0x8a643d);
 carousel(-158,90);carousel(108,183);flush()
}
