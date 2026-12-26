// The same continuous section runs from the tail notch, across both flukes,
// through the peduncle and up to the beak. No tail objects or overlapping parts.
function swimmer(dolphin=false){
 if(!dolphin)return whaleBody();
 const slate=0x546c7c,light=0xc6d2d0;
 const profile=[
 // x, centre height, half thickness, half span
 [-1.507,-.078,.002,.003],[-1.495,-.077,.009,.165],[-1.472,-.073,.017,.359],
 [-1.422,-.07,.028,.535],[-1.36,-.066,.034,.507],[-1.293,-.063,.04,.376],[-1.247,-.061,.044,.218],
 [-1.206,-.058,.06,.093],[-1.15,-.056,.081,.055],[-1.02,-.043,.107,.067],
 [-.82,-.027,.144,.097],[-.56,-.008,.181,.146],[-.22,.011,.226,.197],
 [.18,.023,.274,.252],[.533,.026,.287,.268],[.82,.013,.252,.242],
 [.993,-.005,.197,.197],[1.081,-.025,.142,.155],[1.136,-.078,.066,.108],
 [1.211,-.086,.051,.086],[1.385,-.087,.043,.054],[1.449,-.076,.031,.039],[1.473,-.068,.003,.003]];
 const A=spline(profile.map(([x,y,r,w])=>[x,y,r])),B=spline(profile.map(([x,y,r,w])=>[x,y,w]));
 grid(64,109,(u,t)=>{
  let a=u*TAU,p=A.getPoint(t),z=B.getPoint(t).z*sin(a),tip=abs(z)/.54*(1-smooth(t*12-4));
  return V(p.x-.268*tip**2+.034*bell(z*29)*bell(t*24),p.y+p.z*cos(a)+.05*tip**2,z)
 },(u,t,p)=>{
  let flank=cos(u*TAU)+.128*sin(4*p.x-.47);
  let back=blend(0x374a59,0x96a6ae,smooth(.838-flank));
  return blend(back,light,.948*smooth((-flank-.421)*3.8)*smooth(5*t-1.72))
 },28);
 for(let s of [-1,1]){
  grid(19,24,(u,v)=>{
   let h=pow(1-v,.61);
   return V(.526-.557*v+.174*h*cos(TAU*u),-.102-.278*v+.047*h*sin(TAU*u),s*(.139+.493*v-.057*sin(v*PI)))
  },(u,v)=>shade(slate,.91-.341*v),28);
  orb(.957,-.012,.205*s,.038,.027,.014,0x27383a,28,14);
  eye(.963,-.006,.212*s,.013);
  pipe([[1.001,-.072,.181*s],[1.095,-.103,.128*s],[1.237,-.091,.079*s],[1.438,-.079,.044*s]],t=>.006-.003*t,0x22333d,28,17,6)
 }
 grid(26,25,(u,v)=>V(-.104-.298*v+.083*sin(v*PI)+.268*pow(1-v,.93)*cos(u*TAU),.183+.386*v,.069*sin(u*TAU)*(1-v)),(u,v)=>shade(slate,.984-.331*v),28);
 orb(.722,.286,0,.043,.009,.056,0x394851,28,12)
}
// Closed shallow-water circuit with long glides on either side. Spacing is
// set by arc length so the animals cannot bunch up in the bends.
function shallowRays(g){
 let route=spline([[-8.03,0,-3.32],[-6,0,-1.84],[-2,0,-1.54],[4,0,-1.58],[7,0,-1.84],[8,0,-3.18],[7,0,-4.61],[1,0,-4.87],[-6,0,-4.72]],true);
 for(let j=0;j<6;j++){
  const scale=[.406,.378,.432,.356,.401,.37][j];
  let shadow=contact(g.root,0,.208,0,.765,.932);shadow.renderOrder=-2;
  shadow.material=shader(contactMap.vertexShader,contactMap.fragmentShader.replace('.73*pow','.528*pow'),{transparent:true,depthWrite:false});
  let o=life(g,ray,(a,t)=>{
   let pet=a.userData.critter,u=pet?lifeTime(pet,t):99;
   let response=envelope(u,.86,2.47,1.29);
   let v=(t*.027+j/6+.246+1000)%1;
   let p=route.getPointAt(v),d=route.getTangentAt(v);
   a.position.set(p.x,.581+.025*sin(2*TAU*v+.6*j)+.027*response,p.z-g.d);
   a.scale.setScalar(scale);
   shadow.position.x=p.x-.09;shadow.position.z=p.z-g.d+.094;shadow.rotation.y=atan2(-d.z,d.x);shadow.renderOrder=-2;
   a.rotation.set(0,atan2(-d.z,d.x)+response*.17*sin(u*2.19),.007*sin(v*TAU*4),'YXZ')
  });
  creature(g,o,'鳐鱼',()=>V(.019,.01,0),.765,3.185)
 }
}
function shoalWater(g){
 const {d,w,l}=g;
 box(0,-.036,-d-l*.5,w,.476,l,0x619098,29);
 // A rippled, translucent surface and a second moving pattern on the sand.
 for(let j=0;j<58;j++){
  let x=r(-w*.45,w*.45),z=-d-r(.34,6.7);
  crag(x,.181,z,r(.07,.28),r(.027,.09),r(.091,.266),pick([0x899289,0x627669,0x977e65]))
 }
 let top=new T.Mesh(new T.PlaneGeometry(w-.04,l),shader(`
 varying vec3 p;
 void main(){vec4 a=modelMatrix*vec4(position,1.);p=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,common+`
 varying vec3 p;
 uniform sampler2D caus;
 void main(){
  vec2 u=p.xz*.193;
  vec3 v=normalize(cameraPosition-p);
  float ripple=fb(u+clock*.042)-fb(u.yx*.67-clock*.05);
  vec3 n=normalize(vec3(.19*ripple,1.,.044*sin(u.x*73.+ripple*12.+clock)));
  vec3 mirror=reflect(-v,n);
  float f=pow(1.-max(0.,dot(n,v)),3.);
  float glint=pow(max(0.,dot(mirror,normalize(lit))),96.);
  float tree=smoothstep(.32,.68,fb(mirror.xz+.33*u));
  vec3 c=mix(vec3(.03,.32,.33),vec3(.48,.74,.77),tree);
  c+=.18*texture2D(caus,u*.86-clock*.012).r+.64*glint;
  gl_FragColor=vec4(c*(1.-.69*night),.182+.207*f+.047*ripple);
 }`,{transparent:true,depthWrite:false}));
 top.position.set(0,.967,-d-l*.5);top.rotation.x=-PI*.5;g.root.add(top);
 let edge=new T.Mesh(new T.PlaneGeometry(w,.804),top.material);
 edge.position.set(0,.565,-d);g.root.add(edge);
 box(0,.145,-d-.006,w,.401,.088,0x3a5f5b,5);
 box(0,.636,-d-l+.257,w,.978,.58,0x4d6e6a,5);
 for(let i=-24;i<=24;i++){
  let x=i*w/48,y=sin(x*2.34)*.139+.276;
  crag(x,.278,-d-7.846+.28*sin(x*1.71),1.224,.857+y,.717,0x56706b,5)
 }
 
 for(let s of [-1,1])box(s*(w/2-.19),.552,-d-l/2,.418,1.002,l,0x846e5a,5)
}
