function show(){
 uni('pix',innerHeight);
 const streams=[],pk=[],jet=[],tails=[],splashes=[];
 for(let [x,z,rad,qty,height] of [[0,63,14,39,13],[0,-7,22,56,12],[0,-7,9,33,22],[0,-71,15,44,12]]){
  ring(x,.062,z,rad,rad,.175,steel,0,80);
  for(let j=0;j<qty;j++){
   let a=TAU*j/qty,p=circ(x,0,z,rad,rad,a);
   streams.push([p.x,0,p.z,a,height]);for(let k=0;k<127;k++)jet.push(p.x,0,p.z,a,rand(),rand(),height)
  }
 }
 for(let s of [-1,1])for(let j=0;j<48;j++){
  let z=-90+j*3.54,x=s*(34+12*cos(z*.021));
  streams.push([x,0,z,s>0?PI:0,-1]);for(let k=0;k<96;k++)jet.push(x,0,z,s>0?PI:0,rand(),rand(),-1)
 }
 for(let i=0;i<112;i++){
  let a=i*2.4,l=sqrt(rand())*15;
  stone(l*cos(a),.18,l*sin(a)-7,r(1,3.1),r(.45,1.57),r(1,2.5),pick([0xb99979,0xb5a092,0xd8baa5]))
 }
 for(let i=0;i<3;i++)for(let s of [-1,1]){
  for(let k=0;k<620;k++){
   let a=TAU*rand(),v=r(.8,4.54);
   splashes.push(110+i*5.1+s*8.22,1.35,87+2.28*i,cos(a)*v,sin(a)*v,rand(),43.54+i*.24+s*1.06)
  }
 }
 for(let k=0;k<4500;k++){
  let s=rand()<.5?1:-1;
  splashes.push(-151,1.4,-142,r(1,13)*s,r(3,14),rand(),-22.58)
 }
 const colors=[0xffc468,0xff538d,0x62deff,0xe789ff,0xffeb99,0x33f7e8];
 const program=[[0,-48,72,33,1],[.58,38,85,32,2],[1.11,6,98,40,4],[2.4,-77,60,25,3],[2.48,74,60,29,1],[3.3,-21,79,38,2],[3.64,29,91,36,0],[4.61,-59,73,31,5],[4.67,55,72,28,3],[5.58,4,110,44,1],[6.24,-32,70,31,4],[6.31,32,70,31,4],[7.15,-74,81,28,2],[7.16,70,81,32,1],[7.68,0,96,51,0],[8.47,-47,63,28,3],[8.62,45,67,32,5],[9.01,0,86,39,4]];
 for(let [time,x,y,size,id] of program){
  let z=-201+r(-26,19),color=C(colors[id]);
  for(let j=0;j<219;j++){
   let a=TAU*j*.6180339,ny=j/109.5-1,rx=sqrt(1-ny*ny),scale=size*1.31*(j%5===0?rand():r(.89,1.05));
   let vx=rx*cos(a)*scale,vy=ny*scale,vz=rx*sin(a)*scale;
   for(let h=0;h<14;h++)pk.push(x,y+6,z,vx,vy,vz,time,h/14,(j%4)/4,...color)
  }
  for(let k=0;k<120;k++)pk.push(x,y,z,0,0,0,time,k/120,2,1,.73,.25)
 }
 const opts={transparent:true,depthWrite:false,blending:T.AdditiveBlending};
 function dots(data,attrs,vs,fs,add=true){
  let g=new T.BufferGeometry(),stride=attrs.reduce((a,b)=>a+b,0),ib=new T.InterleavedBuffer(new Float32Array(data),stride),i=0;
  attrs.forEach((l,j)=>{g.setAttribute(['position','v','dt','tint'][j],new T.InterleavedBufferAttribute(ib,l,i));i+=l});
  let o=new T.Points(g,shader(common+'uniform float pix;varying vec4 pointColor;'+vs,'varying vec4 pointColor;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;'+fs+'}',add?opts:{transparent:true,depthWrite:false}));o.frustumCulled=false;motion.add(o);return o
 }

 let coords=[],params=[],index=[];
 for(let [x,y,z,a,h] of streams)for(let i=0;i<=28;i++){
  let b=coords.length/3;
  for(let s of [-1,1]){
   coords.push(x,0,z);params.push(a,h,i/28,s)
  }
  if(i)index.push(b-2,b-1,b,b-1,b,b+1)
 }
 let jets=new T.BufferGeometry();
 jets.setAttribute('position',new T.Float32BufferAttribute(coords,3));jets.setAttribute('data',new T.Float32BufferAttribute(params,4));jets.setIndex(index);
 let flow=new T.Mesh(jets,shader(common+`
 attribute vec4 data;varying vec4 colorJ;
 void main(){
  float angle=data.x;float t=data.z*.79;bool fan=data.y<0.;
  float power=.69+.31*sin(clock*2.46+angle*3.+position.z*.071);
  float h=fan?(1.3+night*7.)*(1.1+.8*sin(position.z*.138+clock*3.)):(data.y*power*(1.+night*.12)*(position.z>30.?.55:1.));
  float u=(t-.5)*2.;
  vec3 p=position+vec3(cos(angle),0.,sin(angle))*t*(fan?14.:4.);
  p.y=h*(1.-u*u);
  vec4 q=modelViewMatrix*vec4(p,1.);
  q.x+=data.w*(.104+.48*t*t);gl_Position=projectionMatrix*q;
  vec3 c=.62+.55*cos(vec3(0.,2.,4.)+clock*2.+position.z*.041);
  colorJ=vec4(mix(vec3(.81,.94,1.),c,night),(.6+night*.36)*(1.-smoothstep(.06,.79,t))*(fan?.69:1.));
 }`,`varying vec4 colorJ;void main(){gl_FragColor=colorJ;}`,opts));flow.frustumCulled=false;motion.add(flow);
 const soft='gl_FragColor=pointColor*vec4(vec3(1.),(1.-r*r));';
 const glow='gl_FragColor=pointColor*vec4(vec3(1.),pow(1.-r,2.)*.57+exp(-r*r*36.));';
 dots(jet,[3,4],`attribute vec4 v;
 void main(){
  float t=fract(v.y+clock*(.44+.12*v.z));
  float angle=v.x;bool fan=v.w<0.;
  float power=.69+.31*sin(clock*2.46+v.x*3.+position.z*.071);
  float h=fan?(1.3+night*7.)*(1.1+.8*sin(position.z*.138+clock*3.)):(v.w*power*(1.+night*.12)*(position.z>30.?.55:1.));
  float u=(t-.5)*2.;
  vec3 p=position+vec3(cos(angle),0.,sin(angle))*t*(fan?14.:4.);
  p.y=h*(1.-u*u)*(.9+v.z*.21);
  p.xz+=vec2(sin(v.y*325.),cos(v.z*241.))*(.04+t*.63);
  vec4 q=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*q;gl_PointSize=clamp(pix*(.075+.16*t+.014*night)/(-q.z),.75,22.);
  vec3 c=.6+.4*cos(vec3(0.,2.,4.)+clock*2.+position.z*.041);
  pointColor=vec4(mix(vec3(.88,.99,1.),c,night),(.43-.21*t)*(fan?.78:1.));
 }`,soft,false);
 dots(splashes,[3,4],`attribute vec4 v;
 void main(){
 bool ice=v.w<0.;
 float dt=mod(clock-abs(v.w)+.24,ice?12.65823:4.)-.34*v.z;
 float h=ice?14.5:5.4;
 vec3 p=position+vec3(v.x*dt,(h*(v.z+.25)-dt*(ice?9.1:10.))*dt,v.y*dt);
 vec4 q=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*q;gl_PointSize=clamp(pix*(ice?.32:.083)/(-q.z),.8,15.);
 pointColor=vec4(.85,.95,1.,p.y>1.32&&dt>0.?.72:0.);
 }`,soft,false);
 let fire=dots(pk,[3,3,3,3],`attribute vec3 v,dt,tint;
 void main(){
  float t=mod(clock-dt.x+1.1,10.)-1.1-dt.y*.29;
  vec3 p=position;float a=0.;
  if(dt.z>1.){
   p.y*=1.+t;p.x+=sin(3.*t)*3.;a=step(-1.,t)*(1.-step(.0,t))*(1.-dt.y);
  }else{
   p+=v*(1.-exp(-1.94*t));p.y-=4.76*t*t;
   a=step(0.,t)*(1.-smoothstep(.49,2.26-dt.z*.55,t))*(1.-dt.y)*(.76+.24*cos(t*33.+v.x));
  }
  vec4 q=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*q;gl_PointSize=clamp((a*2.36+1.14)*pix/(-q.z),1.5,32.);
  pointColor=vec4(tint+.22*a,a*night);
 }`,glow);
 let lamps=dots(lights.flatMap(a=>[...a.slice(0,4),...C(a[4])]),[3,1,3],`attribute float v;attribute vec3 dt;
 void main(){
  vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
  gl_PointSize=clamp(4.7*pix*v/(-q.z),2.,112.);
  float c=dt.x;pointColor=vec4(1.,.55,.16,.74*night);
 }`,glow);
 fx.push(t=>fire.visible=lamps.visible=U.night.value>.04)
}
