function polarCliffs(g){
 let {w,id}=g,isRock=id==='bear',isBeluga=id==='beluga';
 if(isRock){
  for(let j=-9;j<=9;j++){
   let x=j*(w/19);
   let cap=12.6+2.51*bell((x-6)/5)+1.81*bell((x+5)/4)+r(-.8,1);
   let col=pick([0x9b856b,0x928274,0x857263,0xb09e86,0x947457]);
   let minY=abs(x)<4.6?4.95+.52*cos(x*.71):-.36;
   let z=r(.49,1.31),b=(cap+minY)*.5;
   crag(x,b,z,1.96,(cap-minY)*.5,r(1.41,2.84),col,5,2);
   for(let k=0;k<7;k++){
    let y=r(minY+.76,cap);
    crag(x+r(-.7,.6),y,z+1.61,r(.42,1.57),r(.33,1.09),r(.61,1.11),shade(col,r(.72,1.16)),5)
   }
   if(j%3!==0)crag(x,cap-.097,z,2.09,.417,1.86,ice,23);
  }
  for(let s of [-1,1])for(let j=0;j<3;j++){
   let x=s*(4.84+j*2.96);
   crag(x,2.26,2.88,1.84,r(3.03,5.46),1.55,0x8c7562,5,2)
  }
  crag(0,6.03,4.03,3.21,.61,1.08,0xb8d9d8,23);
  local(-.47,6.43,4.012,-.58,()=>polar(),1.47);
  return
 }
 for(let j=-11;j<=11;j++){
  let x=j*w/22,low=abs(x)<4.26?5.5:-.4,a=abs(x)/(w*.5);
  let H=11.9+1.19*sin(j*.79)+2.46*a+r(-.74,2.61);
  let z=r(.6,1.61),wid=r(.89,1.69),phi=.41+j*.7;
  let color=pick(isBeluga?[0x9ed1d9,0xb4dce1,0xd5ecec]:[0x91c2cb,0x8ab8cd,0x7ca1b5]);
  grid(7,14,(u,t)=>{
   let angle=TAU*u+phi;
   return V(x+wid*(cos(angle)+.227*t),mix(low,H,t)+t**5*sin(angle+.46)*.79,z+1.69*sin(angle)*(1.13-.21*t))
  },(u,t)=>blend(shade(color,.73+.16*sin(7*u)),ice,smooth(.16+t*1.13)),23);
  if(j%2===0)crag(x,H-.87,z,1.64,1.04,1.75,ice,23);
  if(abs(x)>4.1){
   crag(x,1,2,1.68,r(1.71,3.79),1.19,0x6a6262);
   crag(x,2.94,2.16,1.56,.527,1.24,ice,23)
  }
 }
 for(let j=-9;j<=9;j++){
  let x=j*.52,y=5.23+.91*bell(x/3.14);
  crag(x,y,3.03,.77,.74,.85,ice,23);
  for(let i=0;i<6;i++){
   let len=r(.12,.84);
   cyl(x+r(-.34,.34),y-.57-len*.47,3.31,.017,r(.074,.176),len,0xc1dbe2,23,7)
  }
 }
 if(isBeluga){
  for(let k of [-1,1])local(k*2.285,7.78,3.22,k<0?-.52:3.79,()=>beluga(),1.49,0,.42)
 }else{
  for(let j=-2;j<=2;j++){
   let h=6.91-.52*abs(j)/2;
   local(j*1.32,h-.222,3.14,-j*.36,()=>penguin(abs(j)===2),abs(j)<2?2.14:1.47)
  }
 }
}
function coastHut(x,z,scale,col){
 local(x,0,z,0,()=>{
  const roof=(u,t)=>{
   let a=TAU*u,s=9.32*(1-t)+.154*pow(sin(75*a),2)+.182*sin(a*5);
   return V(s*cos(a),4.88+t*3.67+1.98*t**5+.071*sin(63*a)+.146*sin(3*a),s*.71*sin(a))
  };
  grid(154,21,roof,(u,t)=>shade(0xb18856,.92+.071*sin(271*u)),27);
  for(let i=0;i<510;i++){
   let u=i/510,q=roof(u,0);q.y-=r(.11,.42);q.x*=1.011;q.z*=1.011;
   let b=roof(u,.38);b.y+=.081;
   beam(q,b,.023,pick([0x996a47,0xd1ab71,0xc6986a,0xae7543]),14,.052,4)
  }
  ring(0,4.66,0,8.76,6.24,.181,0x704635,14,68);
  for(let k=0;k<10;k++){
   let t=k/10*TAU;
   if(abs(cos(t))<.47)continue;
   let X=7.23*cos(t),Z=4.79*sin(t);
   lathe(X,0,Z,[[.569,-.54],[.558,.027],[.49,.52],[.326,.67],[.291,2.97],[.458,3.28],[.55,3.76],[.53,4.49],[.64,4.91],[.68,5.99]],0x81523a,14,13);
   for(let y of [3.56,3.86,4.15,4.45])cyl(X,y,Z,.576,.591,.224,y===3.86?0xd3ab69:col,13,16)
  }
  orb(0,9.83,0,1.09,1.24,.989,0xb68858,14,20);
  for(let j=0;j<5;j++)ring(0,9.21+j*.292,0,1.094,.97,.043,0x704634,14,32)
 },scale)
}
function bayBuilding(g){
 let {w,id}=g;
 if(id==='dolphin'){
  coastHut(0,1,1,0x994738);
  for(let s of [-1,1]){
   coastHut(s*11.78,-.5,.76,0x415057);
   for(let i=0;i<5;i++){
    let x=s*(4.67+i*2.31);
    crag(x,.12,1.34,1.21,r(.53,1.16),1.04,0xa79378,5);
    bush(x,.87,.81,.94);
    if(i%2===1)palm(x,1.54,r(7,13))
   }
  }
 }else{
  for(let s of [-1,1]){
   for(let j=0;j<5;j++){
    let x=s*(5.21+j*2.26);
    crag(x,3.97,.53,1.85,r(3.77,6.28),1.49,0x917356);
    for(let i=0;i<4;i++)spear(x,0,2.12,r(.91,2.85),pick(trees));
    if(j%3===2)palm(x,2.01,r(7,13.72));
   }
  }
  for(let j=-9;j<=9;j++){
   let x=j*1.56,y=8.81+.78*cos(x*.37);
   crag(x,y,1.27,2.12,2.06,1.61,0x9d8364);
   bush(x,y+1.56,1.76,1.51)
  }
  for(let [x,y] of [[-.78,7.38],[1.46,6.58]])beam(V(x,y,1.09),V(x,y,4),.178,bronze,15);
  local(-.78,7.38,4.09,-.51,()=>swimmer(true),1.626,0,.27);
  local(1.46,6.58,3.99,-.51,()=>swimmer(true),1.09,0,-.24)
 }
}
function tideTheater(g){
 let {w,id}=g,arctic=id==='bshow',color=arctic?0x59acbf:id==='lshow'?0x9e704b:0x2c839d;
 for(let s of [-1,1]){
  for(let j=0;j<11;j++){
   let x=s*(5.46+j*(w/2-5.3)/10),y=13.1-4*(2*x/w)**2;
   box(x,y*.5,0,2.84,y,.69,color,18);
   if(arctic)crag(x,y,.31,1.9,.685,1.06,ice,23);
   else{
    let z=1+.44*sin(.38*x);
    cyl(x,y*.5,z,.18,.17,y,white,15);
    if(j%3===0)crag(x,1,1,2.67,2.86,1.44,0x86705e);
    if(j%4===3)palm(x,2.64,r(9,14))
   }
  }
 }
 box(0,10.54,0,w*.29,5.24,.84,color,18);
 for(let y of [9.09,10.63,12.38]){
  pipe(Array.from({length:31},(_,j)=>{let x=(j/30-.5)*w;return [x,y-3.21*(2*x/w)**2,.98+.11*y]}),.151,white,13,56,8)
 }
 if(arctic){
  for(let i=-3;i<=3;i++){
   let x=i*6.43,y=9.9-.145*x*sin(x*.07),size=i%2===0?1.86:1.13;
   local(x,y,2.73,0,()=>{
    for(let j=0;j<6;j++)local(0,0,0,0,()=>{
     box(0,.5,0,.077,1,.084,white,15);
     for(let v of [.41,.71])for(let s of [-1,1])beam(V(0,v,0),V(s*.21,v+.269,0),.048,white,15)
    },1,0,j*PI/3)
   },size)
  }
  }else if(id==='dshow'){
  beam(V(0,8.73,.23),V(0,8.73,2.46),.321,bronze,15);
  local(0,8.73,2.57,-.24,()=>swimmer(true),2.51,0,.16)
 }
 else {
  box(0,8.046,2.13,6.65,.34,3.26,bronze,15);
  local(0,8.197,2.98,-.252,()=>mustelid(false,false),2.27)
 }
}
function island(g){
 let {w,d,l}=g;
 box(0,-1.67,-d-l*.5,w,.32,l,0x197c8d,29);
 for(let s of [-1,1]){
  for(let j=0;j<11;j++){
   let z=-d-j*l/11;
   crag(s*(w*.5-.84),.16,z,1.69,r(.63,1.04),1.83,0xb19a80);
   bush(s*(w*.5-.49),1.29,z,1.85);
   if(j%4===1)palm(s*(w*.5-.91),z,r(6,11))
  }
 }
 for(let i=0;i<29;i++){
  let x=(i/28-.5)*w;
  crag(x,.26,-d-l,1.36,r(.61,1.49),1.34,0x857455);
  bush(x,1.69,-d-l-.31,1.65);
  if(i%4===1)tree(x,-d-l-1.59,r(5,9))
 }
 coastHut(6,-d-l-1,.64,0x874338);
 const ma=shader(`varying vec3 p;void main(){vec4 a=modelMatrix*vec4(position,1.);p=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,common+`
 varying vec3 p;uniform sampler2D caus;
 void main(){
  vec2 a=p.xz*.14;float w=fb(a+clock*.08)-fb(a.yx-clock*.043);
  vec2 n=texture2D(nois,a*.65+w*.12-clock*.022).ba-.5;
  vec3 dir=normalize(cameraPosition-p),norm=normalize(vec3(n.x*.41,1.,n.y*.31));
  float glint=pow(max(0.,dot(lit,reflect(-dir,norm))),137.);
  float v=pow(max(0.,1.-dot(norm,dir)),3.);
  float line=texture2D(caus,a+clock*.017).r;
  vec3 color=mix(vec3(.032,.43,.56),vec3(.53,.72,.86),v*.67+w*.41)+vec3(.92,.89,.86)*glint+line*.14;
  gl_FragColor=vec4(color*(1.-.65*night),.31+.46*v);
 }`,{transparent:true,depthWrite:false});
 let sheet=new T.Mesh(new T.PlaneGeometry(w,l),ma);
 sheet.rotation.x=-PI/2;sheet.position.set(0,.12,-d-l/2);g.root.add(sheet)
}
function aprons(g){
 let {id,w}=g;
 for(let s of [-1,1]){
  let x=s*(id==='shark'?8.67:6.93);
  for(let i=0;i<3;i++){
   let p=x+s*i*2.87;
   if(abs(p)>w*.5)continue;
   crag(p,.17,4.72,1.3,.49,1.09,0x8f8378);
   bush(p,.579,4.86,1.21);
   for(let k=0;k<9;k++)spear(p,.19,4.58,r(.67,1.38),pick(trees))
  }
  if(id!=='shark')lamp(s*5.12,5.046)
 }
}
