(()=>{
'use strict';
const T=THREE, PI=Math.PI,TAU=PI*2,{sin,cos,sqrt,pow,abs,floor,min,max,exp,atan2}=Math,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),up=V(0,1,0);
let seed=731613;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),r=(a,b)=>a+(b-a)*rand(),pick=a=>a[floor(rand()*a.length)],sat=x=>min(max(x,0),1),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>sat(x)**2*(3-2*sat(x)),bell=x=>exp(-x*x),unit=(x,z)=>V(x,0,z).normalize(),circ=(x,y,z,rx,rz,a)=>V(x+rx*cos(a),y,z+rz*sin(a));
const canvas=document.querySelector('canvas'),R=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:location.search.includes("film")});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(47,1,.16,2600),land=new T.Group(),motion=new T.Group(),exhibit=new T.Group(),tankScene=new T.Scene();
scene.add(land,motion);tankScene.add(exhibit);
const fx=[],fishFX=[],C=c=>Array.isArray(c)?c:[(c>>16)/255,((c>>8)&255)/255,(c&255)/255],shade=(c,v)=>C(c).map(x=>x*v),blend=(c,k,t)=>C(c).map((x,i)=>mix(x,C(k)[i],t));
const foam=0xfff7dd,gold=0xffbc52,steel=0x214561,turq=0x16bfc7,aqua=0x82e5e6,blue=0x1071b7,deep=0x103554,ochre=0xb36939,wood=0x73452e,coral=0xff6057,leaf=0x4d943f,glass=0x22627a,ice=0xe5f9ff;
let target=land,mat,positions=[],colors=[],uv=[],ix=[],W=new T.Matrix4(),chunk=0;
function flush(){
 if(!ix.length)return;
 const g=new T.BufferGeometry();
 for(let [key,n,arr] of [['position',3,positions],['paint',4,colors],['uv',2,uv]])g.setAttribute(key,new T.Float32BufferAttribute(arr,n));
 g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
 let m=new T.Mesh(g,mat);target.add(m);positions=[];colors=[];uv=[];ix=[];chunk++;
 return m
}
function batch(parent,fn,m=mat){flush();let old=target,om=mat;target=parent;mat=m;fn();flush();target=old;mat=om}
function local(x,y,z,yaw,fn,s=1,rx=0,rz=0){
 const old=W;W=old.clone().multiply(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,yaw,rz,'YXZ')),typeof s==='number'?V(s,s,s):s));fn();W=old
}
function point(p,c,style=0,u=0,v=0){
 p.applyMatrix4(W);positions.push(p.x,p.y,p.z);let rgb=C(c);colors.push(rgb[0],rgb[1],rgb[2],style);uv.push(u,v)
}
function grid(n,m,f,c,style=0){
 if(positions.length>120000)flush();
 let base=positions.length/3;
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  let a=i/n,b=j/m,p=f(a,b,i,j);
  point(p,typeof c==='function'?c(a,b,p):c,style,a,b);
  if(i*j){let t=base+j*(n+1)+i;ix.push(t-n-2,t-n-1,t,t-n-2,t,t-1)}
 }
}
function quad(a,b,c,d,col,style=0){
 let t=positions.length/3;
 point(a.clone(),col,style);point(b.clone(),col,style,1);point(c.clone(),col,style,1,1);point(d.clone(),col,style,0,1);ix.push(t,t+1,t+2,t,t+2,t+3)
}
const cache={};
function place(g,x,y,z,w,h,d,c,k=0,q=null){
 if(positions.length>120000)flush();
 let n=positions.length/3,p=g.attributes.position,t=g.attributes.uv,idx=g.index,base=V(x,y,z);
 for(let i=0;i<p.count;i++){
  let a=V(p.getX(i)*w,p.getY(i)*h,p.getZ(i)*d);
  if(q)a.applyQuaternion(q);a.add(base);point(a,typeof c==='function'?c(a,i):c,k,t?.getX(i),t?.getY(i))
 }
 for(let i=0;i<(idx?idx.count:p.count);i++)ix.push(n+(idx?idx.getX(i):i))
}
const cube=new T.BoxGeometry(),ico=new T.IcosahedronGeometry(1,0),rockGeo=new T.DodecahedronGeometry(1,0);
function box(x,y,z,w,h,d,c,k,q){place(cube,x,y,z,w,h,d,c,k,q)}
function orb(x,y,z,w,h,d,c,k=0,n=10,q=null){place(cache['s'+n]??=new T.SphereGeometry(1,n,max(4,floor(n*.62))),x,y,z,w,h,d,c,k,q)}
function stone(x,y,z,w,h,d,c,k=5){place(rockGeo,x,y,z,w,h,d,c,k,new T.Quaternion().setFromEuler(new T.Euler(r(-.25,.25),r(0,6),r(-.24,.24))))}
function cyl(x,y,z,rb,rt,h,c,k=0,n=12,q=null){
 let ratio=rt/rb,key='c'+n+'_'+ratio.toFixed(2);
 place(cache[key]??=new T.CylinderGeometry(ratio,1,1,n),x,y,z,rb,h,rb,c,k,q)
}
function beam(a,b,rb,c,k=0,rt=rb,n=7){
 let d=b.clone().sub(a),l=d.length();if(l<.0001)return;
 cyl((a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5,rb,rt,l,c,k,n,new T.Quaternion().setFromUnitVectors(up,d.normalize()))
}
function spline(ps,loop=false){return new T.CatmullRomCurve3(ps.map(p=>p.isVector3?p:V(...p)),loop)}
function pipe(ps,w,c,k=0,n=16,m=7,loop=false){
 let s=ps.isCurve||ps.getPoint?ps:spline(ps,loop),f=s.computeFrenetFrames(n,loop),p=s.getSpacedPoints(n);
 grid(m,n,(u,v,i,j)=>{let t=typeof w==='function'?w(v):w;return p[j].clone().addScaledVector(f.normals[j],t*cos(u*TAU)).addScaledVector(f.binormals[j],t*sin(u*TAU))},c,k)
}
function ring(x,y,z,rx,rz,w,c,k=0,n=36){
 grid(n,6,(u,v)=>circ(x,y+w*sin(TAU*v),z,rx+w*cos(v*TAU),rz+w*cos(v*TAU),u*TAU),c,k)
}
function disc(x,y,z,rx,rz,c,k=0,n=48){grid(n,1,(u,v)=>circ(x,y,z,rx*v,rz*v,u*TAU),c,k)}
function lathe(x,y,z,ar,c,k=0,n=24){
 grid(n,ar.length-1,(u,v,i,j)=>circ(x,y+ar[j][1],z,ar[j][0],ar[j][2]??ar[j][0],u*TAU),c,k)
}
function animated(x,y,z,fn,callback,parent=motion){
 let g=new T.Group();parent.add(g);g.position.set(x,y,z);batch(g,fn);(parent===motion?fx:fishFX).push(t=>callback(g,t));return g
}
// Seamless value noise for relief, clouds, and small ripples
function noiseMap(){
 let size=512,data=new Uint8Array(size*size*4),values=new Float32Array(size*size);
 for(let n=4;n<=512;n*=2){
  let a=Float32Array.from({length:n*n},rand),at=(x,y)=>a[(y%n)*n+(x%n)];
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
   let x=i*n/size,y=j*n/size,h=floor(x),g=floor(y),u=smooth(x-h),v=smooth(y-g);
   values[j*size+i]+=mix(mix(at(h,g),at(h+1,g),u),mix(at(h,g+1),at(h+1,g+1),u),v)*.45*pow(4/n,.8)
  }
 }
 for(let i=0;i<size*size;i++){data[4*i]=255*sat(values[i]);data[4*i+1]=255*rand();data[4*i+2]=255*sat(.5+(values[i]-values[(i+1)%values.length])*12);data[4*i+3]=255*sat(.5+(values[i]-values[(i+size)%values.length])*12)}
 let t=new T.DataTexture(data,size,size);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t
}
const U={},uni=(k,v)=>U[k]={value:v};uni('nois',noiseMap());uni('clock',0);uni('night',0);uni('sunset',0);uni('reflPass',0);uni('inside',0);
const light=V(-.56,.87,.35).normalize();uni('lit',light);
function shader(vs,fs,opt={}){return new T.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs,side:T.DoubleSide,...opt})}
const common=`
uniform float clock,night,sunset,reflPass,inside;
uniform vec3 lit;
uniform sampler2D nois;
float fb(vec2 p){return texture2D(nois,p).r;}
float hash(vec2 p){vec3 v=fract(p.xyx*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
vec3 horizon(){return mix(mix(vec3(.84,.94,1.),vec3(1.,.63,.42),sunset),vec3(.115,.15,.31),night);}
vec3 mist(vec3 c,float d,float h){
 float m=1.-exp(-pow(d*.00147,1.68)*clamp(1.-h*.002,.47,1.));
 return mix(c,horizon(),m*(1.-night*.53));
}
`;
const vertex=`
attribute vec4 paint;
varying vec4 col;
varying vec3 pos,norm;
varying vec2 st;
uniform float clock;
void main(){
 col=paint;st=uv;vec3 p=position;
 if(paint.w==11.){p.z+=sin(clock*2.22+p.x*.88)*pow(max(0.,-p.x*.175),1.6)*.68;}
 if(paint.w==12.){p.y+=sin(clock*2.1+p.x*.7)*pow(abs(p.z)*.47,1.65)*.57;}
 pos=(modelMatrix*vec4(p,1.)).xyz;norm=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;
const fragment=common+`
varying vec4 col;
varying vec3 pos,norm;
varying vec2 st;
uniform mat4 sunMat,aoMat;
uniform sampler2D shad,occ,led;
float shadeAt(vec3 p){
 vec3 v=(sunMat*vec4(p,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(v.xy-.5),vec2(.499))))return 1.;
 float res=0.;
 for(int i=0;i<7;i++){
  float a=float(i)*2.4;
  res+=smoothstep(-.00012,.00008,textureLod(shad,v.xy+vec2(cos(a),sin(a))*.00024,0.).r-v.z+.00011);
 }
 return res/7.;
}
float cavity(vec3 p,vec3 n){
 vec3 q=(aoMat*vec4(p+n*.32,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(q.xy-.5),vec2(.49))))return 1.;
 float factor=0.;
 for(int i=0;i<8;i++){
  float a=float(i)*2.4;
  float s=.65+.052*float(i*i);vec2 delta=vec2(cos(a),sin(a));
  float d=(q.z-textureLod(occ,q.xy+delta*s/620.,0.).r)*400.;
  factor+=smoothstep(.12,s*.84,d)*(1.-smoothstep(7.,26.,d))*(1.+dot(n.xz,delta)*.65);
 }
 return clamp(1.-factor*.051,.59,1.);
}
vec3 spotted(vec3 c,vec2 uv){
 vec2 t=uv*vec2(32.,20.);
 t.y+=sin(t.x*2.02)*.085;
 vec2 off=vec2(hash(floor(t)),hash(floor(t)+22.))-.5;
 float d=length(fract(t)-.5+off*.28);
 float l=abs(fract(t.y)-.5);
 float spot=1.-smoothstep(.096,.147,d);
 return mix(c,vec3(.88,1.,1.),max(spot,smoothstep(.463,.494,l)*.52)*.86);
}
void main(){
 if(reflPass>.5&&pos.y<-.04)discard;
 vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
 vec3 eye=cameraPosition-pos;float dist=length(eye);eye/=dist;
 vec3 c=col.rgb;
 int k=int(col.w+.5);
 vec2 uv=pos.xz+pos.y*vec2(.53,.87);
 float fre=pow(1.-clamp(dot(n,eye),0.,1.),3.);
 if(inside>.5){
  if(k==11)c=spotted(c,fract(st.yx*vec2(.91,.82)));
  float q=clamp((pos.y+1.)*.09,0.,1.);
  float caust=abs(fb(uv*.085+clock*.028)-fb(uv*.12-clock*.018));
  c*=vec3(.49,1.,1.18)*(.49+.69*max(n.y,0.)+.29*(1.-smoothstep(.004,.042,caust)));
  c+=vec3(.05,.38,.45)*fre*.73;
  c=mix(c,mix(vec3(.018,.18,.31),vec3(.038,.65,.83),q),1.-exp(-max(0.,-pos.z-1.)*.048));
  if(k==15)c=col.rgb*(.54+q*.54);
  gl_FragColor=vec4(c,1.);return;
 }
 if(k==8){vec3 a=texture2D(led,vec2(st.x,fract(st.y+clock*.013))).rgb;gl_FragColor=vec4(a,1.);return;}
 float grain=texture2D(nois,uv*.027).g;
 if(k==4){c=spotted(c,st);c*=.9+fb(uv*.18)*.23;}
 if(k==5)c*=.56+fb(uv*.064)*.46+grain*.36;
 if(k==6){
  vec2 g=pos.xz/1.85;g.x+=.5*floor(g.y);
  vec2 a=abs(fract(g)-.5);
  c*=.93+hash(floor(g))*.06+grain*.065-.1*smoothstep(.478,.504,max(a.x,a.y));
 }
 if(k==7)c*=.72+fb(uv*.28)*.34+grain*.23;
 if(k==10)c*=.47+fb(uv*.019)*.58+grain*.45;
 if(k==9){float w=fb(pos.xz*.18+clock*.035)-fb(pos.zx*.16-clock*.047);
  float w2=fb(pos.xz*vec2(.11,.39)+clock*.033)-fb(pos.zx*vec2(.24,.11)-clock*.055);
  c*=.94+.34*w2+.22*(1.-smoothstep(.002,.041,abs(w)));
  c=mix(c,mix(vec3(.16,.43,.33),vec3(.59,.88,1.),smoothstep(-.092,.25,w2)),fre*.66);
  c+=smoothstep(.26,.41,w2)*.48;}
 float ndl=max(0.,dot(n,lit)),hemi=.5+n.y*.5;
 float sh=(k==10||k==3)?1.:shadeAt(pos+n*.205);
 float ao=(k==10||k==3||reflPass>.5)?1.:cavity(pos,n);
 float spec=pow(max(0.,dot(n,normalize(lit+eye))),k==1||k==4?54.:17.);
 vec3 ambient=mix(vec3(.48,.39,.39),vec3(.67,.82,1.01),hemi);
 vec3 diff=ambient*.78+vec3(.68,.585,.438)*ndl*sh;
 vec3 day=c*diff*ao+vec3(1.,.98,.85)*spec*sh*(k==1||k==4?.39:.055)+vec3(.12,.17,.2)*fre*hemi;
 day=mix(day,day*vec3(1.13,.79,.68)+vec3(.075,.012,.08)*hemi,sunset);
 vec3 dusk=c*vec3(.19,.29,.53)*(.36+hemi*.46+ndl*.34)*ao;
 if(k==1){day+=vec3(.06,.12,.17)*(.55+fre);dusk=mix(dusk,vec3(1.,.62,.22),.72);}
 if(k==2||k==3){dusk=c*(k==3?1.7:1.03);if(k==3)day=c*1.06;}
 if(k==4||k==13){float t=.5+.5*sin(pos.y*.19-clock*1.15+pos.x*.14);dusk=(c+.06)*mix(vec3(1.67,.57,1.4),vec3(.35,1.18,1.58),t)*(.82+.3*ndl);}
 if(k==9)dusk+=vec3(.033,.217,.31);vec3 color=mix(day,dusk,night);
 gl_FragColor=vec4(mist(color,dist,pos.y),1.);
}`;
mat=shader(vertex,fragment);
function bake(tag,size,span,eye,dist,aim){
 const rt=new T.WebGLRenderTarget(size,size);rt.depthTexture=new T.DepthTexture(size,size,T.UnsignedIntType);
 const ortho=new T.OrthographicCamera(-span,span,span,-span,.1,dist);ortho.position.copy(eye);ortho.lookAt(aim);ortho.updateMatrixWorld();
 uni(tag?'occ':'shad',rt.depthTexture);uni(tag?'aoMat':'sunMat',new T.Matrix4().multiplyMatrices(ortho.projectionMatrix,ortho.matrixWorldInverse));
 R.setRenderTarget(rt);land.overrideMaterial=new T.MeshBasicMaterial({side:T.DoubleSide});const temp=new T.Scene();temp.add(land);temp.overrideMaterial=land.overrideMaterial;R.render(temp,ortho);temp.overrideMaterial.dispose();scene.add(land);R.setRenderTarget(null)
}
function bakeLights(){
 let size=R.capabilities.maxTextureSize>=4096?4096:2048;
 bake(false,size,315,light.clone().multiplyScalar(430),900,V());bake(true,2048,310,V(0,300,.001),400,V())
}
const sky=new T.Mesh(new T.SphereGeometry(1750,48,24),shader(`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,common+`
varying vec3 dir;
void main(){
 vec3 d=normalize(dir);float h=max(d.y,0.);
 vec3 c=mix(horizon(),mix(mix(vec3(.065,.47,.87),vec3(.37,.32,.62),sunset),vec3(.009,.012,.068),night),1.-exp(-h*3.95));
 vec2 uv=d.xz/(h+.095)*.144+vec2(clock*.002,0.);
 float f=fb(uv)*.74+fb(uv*3.7)*.26;
 vec3 cloud=mix(mix(vec3(.99,1.,1.),vec3(1.,.78,.63),sunset),vec3(.11,.095,.23),night);
 c=mix(c,cloud,smoothstep(.516,.691,f)*smoothstep(.0,.21,h)*.91);
 vec3 sun=normalize(mix(vec3(-.56,.87,.35),vec3(-.38,.111,-1.),min(1.,night+sunset)));
 if(clock>=46.&&clock<52.5&&sunset>.38)sun=normalize(vec3(-.38,.22-.027*(clock-46.),-1.));
 float l=length(d-sun);
 c+=vec3(1.,.78,.49)*(1.-night)*(exp(-l*4.)*.43+exp(-l*28.)*.74+.7*(1.-smoothstep(.031,.034,l)));
 c+=night*step(.9991,hash(floor(d.xz/(.5+h)*810.)))*h;
 gl_FragColor=vec4(c,1.);
}`,{depthWrite:false}));sky.renderOrder=-12;sky.frustumCulled=false;scene.add(sky);
