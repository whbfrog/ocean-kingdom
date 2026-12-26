// Snow banks, rock opening, deep water and laminated observation panels.
function winterCoast(g){
 let {d,h,w,l,id}=g,bear=id==='bear',level=bear?.612:.57,shore=bear?.907:1.017;
 let sand=bear?0xc8dedc:0xf1f3ee;
 box(0,level-.42,-d-2.52,w-.42,.84,4.97,0x166883,9);
 if(bear){
  // The walkable shelf and the exposed rounded snow lip share the same vertices.
  grid(224,13,(u,v)=>{
   let x=(u-.5)*(w-.28),a=clamp((13*v-1)/12,0,1)*PI*.713;
   let wave=.068*sin(x*3.61)+.139*sin(x*1.54)+.041*cos(x*8.14);
   let edge=3.87+wave,radius=.264+.052*sin(x*2.75)+.022*cos(x*7.73);
   return V(x,shore-(1-cos(a))*(.285+.153*wave),-d-(v===0?l:edge-radius*sin(a)))
  },(u,v)=>blend(sand,0x9fc1cb,v*v*.69),23)
 }else box(0,shore-.7,-d-l*.5-1.88,w-.28,1.4,l-3.76,sand,23);
 for(let j=0;j<48;j++){
  let x=(j/47-.5)*(w-.33),span=r(.58,1.46);
  crag(x,bear?.676:.72,-d-4.23,span,shore-.713+r(-.058,.034),r(.367,.941),0xc1dce2,23);
  if(abs(x)>2.02&&j%4===0)crag(x,shore,-d-r(6.82,9.33),1.38,r(.21,.94),1.11,sand,23)
 }
 // A shallow arched cave rim frames the glass of the rear enclosure.
 let Z=-d-(bear?9.67:11.02),hw=bear?6.28:7.59;
 let border=(u,t)=>{
  let a=PI*u,x=hw*cos(a),y=1.03+4.24*pow(sin(a),.55);
  let n=.115*cos(71*u)+.16*sin(27*u)+.079*sin(51*u+.87*t);
  return V(x+cos(a)*(t*4.18+n),y+sin(a)*(t*4.31+n)+.16*cos(26*u),Z+.32*sin(u*19)+.184*cos(91*u+t*5)+1.26*sin(PI*t))
 };
 grid(133,24,border,(u,t)=>blend(0x6a9eb2,0xe5f3f3,.49+.27*sin(30*u)+.165*cos(t*21)),23);
 for(let i=0;i<62;i++){
  let t=r(.12,.9),p=border(t,0),size=r(.21,1.05);
  cyl(p.x,p.y-size*.38,p.z,.009,r(.039,.129),size,0xaccbd7,23,10)
 }
 for(let s of [-1,1]){
  for(let j=0;j<9;j++){
   let x=s*(hw+.75+j*1.31);
   crag(x,3.36,Z+r(-.64,.59),1.68,r(3.36,5.06),1.46,pick([0x95b4c3,0x96c1cc,0x69869e,0x728e9d]),23,2);
   crag(x,1.62,Z+1.15,1.26,1.389,1.17,sand,23)
  }
 }
 box(0,3.317,Z-.79,w-.52,6.58,.52,bear?0x17323f:0x5d818f,43);
 for(let j=-4;j<=4;j++){
  box(j*2.23,3.34,Z-.462,.051,6.43,.111,0x3a5058,15);
  let x=2.23*j;
  crag(x,.82,Z+.38,1.52,r(.39,.94),.874,sand,23);
  if(!bear)crag(x,2.156,Z-.36,1.476,r(1.49,2.46),.711,0x7395a8,23)
 }
 if(bear){
  for(let i=0;i<15;i++){
   let x=r(-6.23,-1.72);
   crag(x,1.162,Z+r(.04,1.864),1.64,r(.41,1.06),1.411,sand,23);
  }
 }else{
  for(let i=0;i<5;i++)crag(r(-9,9),.592,-d-r(1.033,3.121),.469,.123,.364,ice,23)
 }
 for(let i=0;i<440;i++){
  let x=r(-9.9,9.9),z=-d-r(3.89,7.64),s=r(.018,.094);
  orb(x,shore-.016,z,s,s*.39,s*.74,0xf1f2ed,23,6)
 }
 for(let i=-3;i<=3;i++)crag(i*2.8,7.04,Z,2.7,r(1.2,1.71),2.61,0x87adbe,23)
}
function heronLagoon(g){
 let {w,d,l}=g;
 box(0,-.186,-d-2.81,w,.44,5.59,0x617765,29);
 box(0,.18,-d-l*.5-1.79,w,1.30,l-3.63,0x9e9379,5);
 for(let i=-19;i<=19;i++){
  let x=i*.81,u=-d-3.83+.36*sin(i*.591);
  crag(x,.39,u,r(.55,1.3),r(.31,.52),r(.443,.916),pick([0x7f6955,0x857b65,0x716958,0x656050]));
  if(i%2===0){
   for(let j=0;j<14;j++){
    let y=r(1.1,3.64);spear(x+r(-1.05,1.05),.83,-d-r(7.04,9.36),y,pick(trees))
   }
   bush(x,1.631,-d-r(8.021,11.341),2.452)
  }
  if(i%5===0)palm(x,-d-8.13,r(6.71,10.46));
  if(abs(x)>2.7&&i%3===1){
   crag(x,.956,-d-6.2,1.75,r(.71,2.14),1.13,0x746e63)
  }
 }
 for(let i=0;i<105;i++){
  let x=r(-14.767,14.767),z=-d-r(.14,3.36);
  if(abs(x)>.862&&i%2===1)crag(x,.066,z,.226,.088,.218,0x7c7162)
 }
 const surf=new T.Mesh(new T.PlaneGeometry(w,3.71),shader(`
 varying vec3 p;void main(){vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,common+`
 varying vec3 p;uniform sampler2D caus;
 void main(){
  vec2 uv=p.xz*vec2(.353,.146);
  vec3 obs=normalize(cameraPosition-p);
  float w=fb(uv+clock*.048)-fb(uv.yx-clock*.043);
  vec3 n=normalize(vec3(.17*w,1.,.064*sin(uv.y*63.+w*12.+clock)));
  vec3 ref=reflect(-obs,n);float f=pow(1.-max(.0,dot(n,obs)),3.);
  float d=fb(ref.xz*1.16+uv*.16);
  vec3 c=mix(vec3(.028,.341,.253),vec3(.59,.822,.877),smoothstep(.48,.697,d));
  c+=vec3(.49,.647,.731)*smoothstep(.804,.926,fb(uv*3.16+clock*.075));
  gl_FragColor=vec4(c*(1.-night*.71),.239+f*.485+.092*w);
 }`,{transparent:true,depthWrite:false}));
 surf.position.set(0,.751,-d-1.86);surf.rotation.x=-PI/2;g.root.add(surf)
}
