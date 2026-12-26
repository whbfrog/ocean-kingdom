function swimmer(dolphin=false){
 // Body axis +X, belly -Y. A tapering peduncle drives the tail.
 let profile=spline(dolphin?[[1.45,.025,.032],[1.32,.066,.078],[1.14,.076,.089],[.96,.219,.22],[.54,.297,.287],[0,.255,.26],[-.74,.16,.14],[-1.2,.065,.069],[-1.38,.018,.044]]:[[5.28,.024,.09],[5.16,.32,.87],[4.6,.61,1.13],[3,.851,1.21],[1.56,.94,1.04],[0,.87,.834],[-1.88,.61,.543],[-3.94,.285,.229],[-4.87,.153,.134],[-5.48,.061,.054]]);
 let skin=dolphin?0x538bb1:0x497b97;
 grid(52,62,(u,v)=>{
  let p=profile.getPoint(1-v),a=u*TAU;
  return V(p.x,p.y*cos(a)+(dolphin?-.061*p.x*p.x:0),p.z*sin(a))
 },(u,v)=>blend(skin,0xe3f7f1,smooth((-cos(u*TAU)-.29)*3)),dolphin?1:11);
 for(let s of [-1,1]){
  if(dolphin){
   orb(.97,0,s*.191,.037,.034,.038,0x07142a,1);
   grid(16,10,(u,v)=>V(.56-v*.62+cos(TAU*u)*.191*(1-v),-.1-v*.22+sin(TAU*u)*.066*(1-v),s*(.17+.38*v)),skin);
   grid(18,12,(u,v)=>V(-1.27-.34*v+.24*cos(TAU*u)*sqrt(1-v),-.093+sin(TAU*u)*.054*(1-v),s*v*.53),skin)
  }else{
   orb(4.51,.08,s*1.108,.075,.074,.082,0x08131f,1);
   for(let i=0;i<5;i++){
    let x=3.19-i*.19;pipe([[x,.43,s*1.004],[x+.079,0,s*(1.216-i*.014)],[x,-.37,s*1.04]],.031,0x092f49,11,12,5)
   }
   grid(24,26,(u,v)=>V(2.13-2.42*v+.84*cos(TAU*u)*pow(1-v,.69),-.31-.43*v+sin(TAU*u)*.178*(1-v),s*(.65+2.04*v)),0x6093a2,11);
   grid(24,22,(u,v)=>V(-5.01-v*(s>0?1.17:1)+cos(TAU*u)*(.47-.24*sin(v*PI))*sqrt(1-v),s*v*(s>0?1.91:1.18),sin(TAU*u)*.146*(1-v)),skin,11);
   grid(14,8,(u,v)=>V(-1.74-v+.47*cos(TAU*u)*(1-v),-.35-.3*v+.08*sin(TAU*u),s*(.37+v*.63)),skin,11)
  }
 }
 if(!dolphin)pipe([[5.054,-.15,-.85],[5.24,-.12,0],[5.054,-.15,.85]],.047,0x12394c,0,18);
 grid(26,20,(u,v)=>dolphin?V(-v*.47+cos(TAU*u)*.31*(1-v),.2+v*.47,sin(TAU*u)*.077*(1-v)):V(-.35-1.16*v+cos(TAU*u)*1.12*pow(1-v,1.19),.52+1.4*v,sin(TAU*u)*.186*(1-v)),skin,dolphin?1:11)
}
function ray(){
 for(let s of [-1,1]){
  grid(30,25,(u,v)=>V(.032-v*.48+cos(u*TAU)*(1.31-v*1.31),sin(u*TAU)*.285*(1-v)+.17*v*v,s*v*2.41),(u,v)=>sin(TAU*u)>0?0x193754:0xbadbe3,12);
  pipe([[.91,0,s*.31],[1.45,.09,s*.49],[1.71,.23,s*.38]],t=>.131-.09*t,0x456074,12,12);
  orb(.967,.082,.46*s,.062,.061,.059,0x030f14)
 }
 pipe([[-1,0,0],[-2,.082,0],[-3.07,.17,-.31]],t=>.081-.075*t,deep,0,14)
}
function schoolFish(x,y,z,l,c){
 place(ico,x,y,z,l,l*.43,l*.22,c);
 let n=positions.length/3;for(let a of [[-.5,0],[-1.49,.49],[-1.49,-.49]])point(V(x+l*a[0],y+l*a[1],z),0xffcf52);ix.push(n,n+1,n+2)
}
function reef(){
 const bg=new T.Mesh(new T.PlaneGeometry(255,96),shader(`varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,common+`
 varying vec2 q;
 void main(){
 float y=clamp(.52+q.y*.032,0.,1.);
 vec2 uv=vec2(q.x*.029+q.y*.007,.016*clock);
 float caust=fb(uv)*.88+.12*fb(uv*7.);
 vec3 c=mix(vec3(.009,.085,.24),vec3(.017,.753,.9),y*y);
 c+=vec3(.026,.28,.31)*pow(caust,2.)*y;
 gl_FragColor=vec4(c,1.);
 }`));bg.position.set(0,5,-35);tankScene.add(bg);
 const rays=new T.Mesh(new T.PlaneGeometry(59,16),shader(`varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,common+`
 varying vec2 q;
 void main(){
 vec2 uv=vec2(q.x*.056-q.y*.012,.016*clock);
 float a=fb(uv)*.83+.17*fb(uv*8.);
 float x=max(0.,a-.383)*(.67+.13*q.y);
 gl_FragColor=vec4(.19,.69,.82,x*.48);
 }`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending}));rays.position.set(0,5,-.32);tankScene.add(rays);
 batch(exhibit,()=>{
  for(let i=0;i<103;i++){
   let x=r(-33,33),z=r(-19,-6),h=1.28+r(0,1.59)+5*smooth((abs(x)-10)/12);
   stone(x,.32,z,r(1,4),h,r(1,4),pick([0x265368,0x275773,0x126075]));
   if(i%3===0)antler(x,h,z,r(.7,2.34),pick([coral,0xcb626e,0xe6bd71,turq]),3)
  }
  for(let i=0;i<17;i++){
   let x=r(-22,22),z=r(-5,-1.62);
   stone(x,-.58,z,1.76,r(.5,1.19),1.67,0x40888c);
   if(abs(x)>7)antler(x,.42,z,r(.49,1.76),pick([coral,0xce9254,turq]))
  }
  box(0,-.061,9,56,.12,24,0x0a233d,15);
  for(let s of [-1,1])box(s*38.85,5,0,38,11,.8,0x061124,15);
  box(0,10.71,0,121,4.11,.82,0x091928,15);
  for(let i=0;i<7;i++)box(0,8.81+i*.41,i*1.86,55,.49,2.06,i%2?0x0d365e:0x0b213b,15);
  box(0,.169,.1,49,.33,.6,0x042034,15);
  for(let i=0;i<43;i++){
   let x=r(-18.5,18.5),z=r(1.36,3.15);if(abs(x)<3.54)continue;
   let s=r(.68,1.16),y=0;let col=0x041226;
   local(x,0,z,r(-.7,.7),()=>{
    for(let k of [-1,1]){
     beam(V(k*.108,.86,0),V(k*.167,.046,.06*k),.092,col,15,.065);
     orb(.16*k,.051,k*.06-.088,.082,.06,.16,col,15);
     let lift=i%6===0;
     beam(V(k*.2,1.32,0),V(k*.27,lift?1.43:.83,-.13),.082,col,15,.06);
     if(lift)beam(V(k*.27,1.43,-.13),V(.09*k,1.66,-.37),.058,col,15,.045)
    }
    orb(0,1.098,0,.245,.48,.147,col,15);orb(0,1.589,-.05,.146,.201,.179,col,15);
    if(i%4===0)orb(0,1.48,.074,.19,.29,.13,col,15);
    orb(0,.024,2,.32,.017,2.5,0x031226,15)
   },s)
  }
 });
 animated(0,0,0,()=>swimmer(),(g,t)=>{let a=(t-36)*.106;g.position.set(17*sin(a),5.2+.35*cos(a*3),-12+8*cos(a));g.rotation.set(0,a,.038*cos(3*a))},exhibit);
 for(let j=0;j<7;j++)animated(0,0,0,ray,(g,t)=>{
  let a=-(t-35)*.18+2.4*j+.46;
  g.position.set(16*sin(a),3.9+2.44*sin(j*2.8+a),-10+6.7*cos(a)+j*.22);g.rotation.set(.15*sin(a*4),a+PI,.082*cos(a));g.scale.setScalar(.68+.22*cos(j*1.38))
 },exhibit);
 for(let i=0;i<17;i++){
  let y=r(1.63,8.17),z=r(-19,-5.11),a=r(0,TAU),w=r(.093,.26);
  animated(0,0,0,()=>{
   for(let j=0;j<68;j++){let x=r(-5,5);schoolFish(x,bell((x-1)*.51)*.52+r(-.64,.64),r(-1.8,1.8),r(.54,1.09)*w,pick([0xa8eaff,0x78c8e7,0xffe585,0x1a486b]))}
  },(o,t)=>{let b=a+t*.119;o.position.set(19*sin(b),y+sin(b*3)*.67,z+cos(b)*3);o.rotation.y=cos(b)>0?0:PI},exhibit)
 }
 let particles=new T.BufferGeometry().setFromPoints(Array.from({length:3200},()=>V(r(-23,23),r(-.6,9.5),r(-12,-.68))));
 let motes=new T.Points(particles,new T.PointsMaterial({size:.023,color:0x94ebff,transparent:true,opacity:.34,depthWrite:false}));tankScene.add(motes);fishFX.push(t=>motes.position.y=.6*sin(t*.72));
 // Dolphin Cove
 pool(115,87,30,23);
 for(let i=0;i<25;i++){
  let a=PI*(1+i/24),p=circ(115,0,87,31,23,a);
  stone(p.x,1,p.z,3.5,r(3,7),3,0x886953);
  if(i%3===0)palm(p.x,p.z-3,r(8,15))
 }
 for(let i=0;i<3;i++)animated(0,0,0,()=>swimmer(true),(o,t)=>{
  let dt=((t-43.54-i*.24+61.25)%4)-1.25,vy=-9.81*dt;
  o.position.set(110+dt*7.7+i*5.1,6.88-i*.56-4.905*dt**2,87+2.28*i);o.rotation.z=Math.atan2(vy,7.7);o.scale.setScalar(1.46);o.visible=o.position.y>.57
 });
 flush()
}
