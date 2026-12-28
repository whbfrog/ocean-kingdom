const film=location.search.includes('film'),eyeHeight=1.63,white=0xf2efe5,bronze=0xbb9861,iron=0x36424a;
const lights=[],adorn=[],rooms3D=[];
uni('worldLocal',new T.Matrix4());uni('hall',new T.Vector4(0,0,0,0));uni('lampPulse',0);
function shader(vs,fs,opt={},custom={}){
 return new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:{...U,...custom},side:T.DoubleSide,...opt})
}
// The density of refracted rays on a flat receiver forms the caustic texture.
function sunPool(){
 const N=512,n=N*2,a=new Float32Array(N*N),out=new Uint8Array(N*N);
 let waves=Array.from({length:17},(_,i)=>[Math.round(3.1*cos(i*2.4)+i*.51*cos(1.76*i)),Math.round(3.3*sin(i*2.4)+i*.44*sin(1.76*i)),i*8.67,1/(1+i*.17)]);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  let x=0,y=0;
  for(let [dx,dy,t,g] of waves){
   let v=g*sin(TAU*(i*dx+j*dy)/n+t);
   x+=v*dx;y+=v*dy
  }
  let X=(i*.5+x*1.74+N)%N,Y=(j*.5+y*1.74+N)%N,l=floor(X),p=floor(Y),u=X-l,v=Y-p;
  a[p*N+l]+=(1-u)*(1-v);a[p*N+(l+1)%N]+=u*(1-v);
  a[(p+1)%N*N+l]+=(1-u)*v;a[(p+1)%N*N+(l+1)%N]+=u*v
 }
 for(let i=0;i<out.length;i++)out[i]=255*sat((a[i]-1.4)/16);
 let t=new T.DataTexture(out,N,N,T.RedFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t
}
uni('finishMap',seatLink?null:makeFinish());uni('caus',seatLink?null:sunPool());uni('floorTex',null);uni('floorPass',0);uni('floorMix',0);uni('floorVP',new T.Matrix4());
const common=`
uniform float clock,night,sunset,reflPass;
uniform vec3 lit;
uniform sampler2D nois;
float fb(vec2 uv){return texture2D(nois,uv).r;}
float hash(vec2 p){vec3 v=fract(p.xyx*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float sat(float x){return clamp(x,0.,1.);}
vec3 horizon(){return mix(mix(vec3(.88,.92,.945),vec3(1.,.65,.41),sunset),vec3(.095,.156,.275),night);}
vec3 mist(vec3 c,float d,float h){
 return mix(c,horizon(),(1.-exp(-pow(d*.00172,1.52)))*(.88-.36*night));
}
`;
uni('forePose',new T.Vector2());uni('seaPose',new T.Vector4());uni('swimMode',0);uni('bearPose',new T.Vector4());uni('bearGait',new T.Vector4());
const vertex=`
attribute vec4 paint;uniform vec4 bearPose,bearGait;
uniform float swimMode;
uniform vec4 seaPose;
uniform vec2 forePose;
uniform mat4 worldLocal;
uniform float clock;
varying vec4 col;
varying vec3 pos,norm,room,org;
varying vec2 st;
void main(){
 col=vec4(paint.rgb/193.,paint.w);st=uv;vec3 p=position,nn=normal;
 if(paint.w==44.){
  float a=6.2831853*(uv.x-.5),b=3.14159265*uv.y;
  nn=vec3(cos(a)*sin(b),cos(b),sin(a)*sin(b));
 }
 if(paint.w==54.||paint.w==55.){
  bool w=paint.w==55.;
  float s=sign(p.z),k=s>0.?forePose.x:forePose.y;
  float angle=k*(w?.782:1.59)*smoothstep(.015,.646,uv.y);
  mat2 rx=mat2(cos(angle),-s*sin(angle),s*sin(angle),cos(angle));
  mat2 turn=mat2(cos(.327*angle),-s*sin(.327*angle),s*sin(.327*angle),cos(.327*angle));
  vec3 pivot=w?vec3(.39,.455,.713*s):vec3(.23,.416,.382*s);
  p-=pivot;p.yz=rx*p.yz;p.xz=turn*p.xz;p+=pivot;
  nn.yz=rx*nn.yz;nn.xz=turn*nn.xz;
  col.w=w?49.:48.;
 }else if(seaPose.x>.5){
  bool walrus=seaPose.x==2.,otter=seaPose.x==3.;
  float w=walrus?smoothstep(.46,1.26,p.x+.03*p.y):otter?smoothstep(.295,.614,p.x)*smoothstep(.165,.355,p.y):smoothstep(.546,1.128,p.y);
  vec3 pivot=walrus?vec3(.645,1.061,0.):otter?vec3(.428,.387,0.):vec3(.183,.723,0.);
  float ax=w*seaPose.y,ay=w*seaPose.z;
  mat2 pitch=mat2(cos(ax),sin(ax),-sin(ax),cos(ax));
  mat2 yaw=mat2(cos(ay),-sin(ay),sin(ay),cos(ay));
  if(!otter&&p.x>(walrus?1.246:.797)&&p.x<(walrus?1.369:.891)&&abs(p.z)>(walrus?.27:.136)&&abs(p.y-(walrus?1.459:1.33))<.052&&(paint.w==52.||paint.w==3.)){
   float center=walrus?1.459:1.33;
   p.y=center+(p.y-center)*seaPose.w;
  }
  p-=pivot;p.xy=pitch*p.xy;p.xz=yaw*p.xz;p+=pivot;
  nn.xy=pitch*nn.xy;nn.xz=yaw*nn.xz;
  p.z*=1.+.011*sin(2.293*clock+modelMatrix[3].z)*smoothstep(.26,.49,p.y)*(1.-w);
 }
 if(bearGait.z>0.){
  float w=smoothstep(.682,1.208,p.x)*smoothstep(.64,1.,p.y);
  vec3 a=bearPose.xyz*w;
  mat2 yaw=mat2(cos(a.x),-sin(a.x),sin(a.x),cos(a.x));
  mat2 nod=mat2(cos(a.y),sin(a.y),-sin(a.y),cos(a.y));
  mat2 roll=mat2(cos(a.z),sin(a.z),-sin(a.z),cos(a.z));
  vec3 c=vec3(.86,1.072,0.);
  if(p.x>1.299&&p.x<1.464&&p.y>1.218&&p.y<1.302&&paint.w!=36.)p.y=1.258+(p.y-1.258)*bearGait.z;
  p-=c;p.yz=roll*p.yz;p.xy=nod*p.xy;p.xz=yaw*p.xz;p+=c;
  nn.yz=roll*nn.yz;nn.xy=nod*nn.xy;nn.xz=yaw*nn.xz;
  float paw=smoothstep(.31,.64,p.x)*(1.-smoothstep(.25,.87,p.y))*smoothstep(.014,.173,p.z)*bearGait.w;
  p.x+=.231*paw;p.y+=.153*paw;
  p.y+=smoothstep(.39,.89,p.y)*smoothstep(-.42,.96,p.x)*(.051*bearPose.w+.01*sin(clock*3.77));
  p.z*=1.+.009*sin(clock*2.37)*smoothstep(.652,.89,p.y);
 }
 if(swimMode>.5){
 if(paint.w==11.)p.z+=sin(clock*2.13+p.x*.85)*pow(max(0.,-p.x*.18),1.73)*.86;
 if(paint.w==12.)p.y+=sin(clock*2.03+p.x*.73)*pow(abs(p.z)*.47,1.63)*(swimMode>1.5?.143:.61);
 if(paint.w==21.)p.y+=sin(clock*2.64+p.x*1.79)*.14*max(0.,-p.x);
 if(paint.w==28.){
  float tail=clamp((-p.x+.09)/1.69,0.,1.);
  float phase=clock*4.18+p.x*2.019+modelMatrix[3].x*.061;
  p.y+=sin(phase)*.29*tail*tail;
  nn.x-=nn.y*(.583*tail*tail*cos(phase)-.344*tail*sin(phase));
 }
 }
 if(paint.w==34.||paint.w==35.){
  float a=5.19*clock+(paint.w-34.)*3.141592;
  if(abs(p.x)>.183){
   p.z-=.227*sin(a)*clamp((1.33-p.y)/.55,0.,1.);
  }else{
   float f=clamp(1.-p.y/.88,0.,1.);
   p.z+=.248*sin(a)*f;
   p.y+=.109*max(0.,-cos(a))*f;
  }
  col.w=0.;
 }
 if(paint.w==36.||paint.w==44.){
  float gait=bearGait.x+(p.x*p.z<0.?3.141593:0.);
  float influence=(1.-smoothstep(.12,.91,p.y))*smoothstep(.127,.49,abs(p.x))*smoothstep(.0,.1,abs(p.z))*bearGait.y;
  p.x+=.214*sin(gait)*influence;
  p.y+=.109*max(0.,cos(gait))*influence;
  
  col.w=paint.w==44.?44.:24.;
 }
 if(paint.w==31.||paint.w==32.){
  float stride=clock*4.13+(paint.w-31.)*3.141593;
  float bend=clamp(1.-p.y/.91,0.,1.);
  p.x+=.227*sin(stride)*bend;
  p.y+=.097*max(0.,cos(stride))*bend*bend;
  col.w=24.;
 }
 org=position;
 pos=(modelMatrix*vec4(p,1.)).xyz;
 norm=mat3(modelMatrix)*nn;
 room=(worldLocal*vec4(pos,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;
const fragment=common+`
varying vec4 col;
varying vec2 st;
varying vec3 pos,norm,room,org;
uniform mat4 sunMat,aoMat;
uniform vec4 hall;
uniform sampler2D shad,occ,led,leaves,caus,floorTex,finishMap;
uniform mat4 floorVP;
uniform float floorPass,floorMix;
float shadeAt(vec3 p){
 vec3 v=(sunMat*vec4(p,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(v.xy-.5),vec2(.497))))return 1.;
 float tot=0.;
 for(int i=0;i<6;i++){
  float a=float(i)*2.4;
  tot+=smoothstep(-.000167,.000186,textureLod(shad,v.xy+vec2(cos(a),sin(a))*.000333,0.).r-v.z+.00014);
 }
 return tot/6.;
}
float cavity(vec3 p,vec3 n){
 vec3 q=(aoMat*vec4(p+n*.18,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(q.xy-.5),vec2(.49))))return 1.;
 float factor=0.;
 for(int i=0;i<8;i++){
  float a=float(i)*2.4;
  float s=.47+.067*float(i*i);vec2 delta=vec2(cos(a),sin(a));
  float d=(q.z-textureLod(occ,q.xy+delta*s/660.,0.).r)*400.;
  factor+=smoothstep(.08,s*.85,d)*(1.-smoothstep(5.,18.,d))*(1.+dot(n.xz,delta)*.42);
 }
 return clamp(1.-factor*.055,.6,1.);
}
vec3 spotted(vec3 c,vec2 uv){
 vec2 t=uv*vec2(32.,20.);
 t.y+=sin(t.x*1.94)*.093;
 vec2 off=vec2(hash(floor(t)),hash(floor(t)+22.))-.5;
 float d=length(fract(t)-.5+off*.28);
 float spot=1.-smoothstep(.093,.142,d);
 return mix(c,vec3(.88,.965,.996),max(spot,smoothstep(.461,.498,abs(fract(t.y)-.5))*.5)*.9);
}
float turb(vec2 p){return .52*fb(p)+.29*fb(p*3.84)+.19*fb(p*13.98);}
vec3 coating(vec3 c){
 c=max(c,vec3(.0));
 c=mix(vec3(dot(c,vec3(.25,.66,.09))),c,.92);
 return c/(1.+max(vec3(0.),c-.81)*.58);
}
void main(){
 if(reflPass>.5&&pos.y<(reflPass>1.5?.014:-.435))discard;
 if(floorPass>.5&&(col.w==17.||pos.y<.031||hall.x==3.&&(col.w==9.||pos.y<.604)))discard;
 vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
 vec3 eye=cameraPosition-pos;float dist=length(eye);eye/=max(.001,dist);
 vec3 c=col.rgb;
 int k=int(col.w+.5);
 if(k==44){n=normalize(norm);k=24;}
 vec2 uv=abs(n.y)>.61?pos.xz:vec2(abs(n.x)>.65?pos.z:pos.x,pos.y);
 vec2 stoneUV=pos.xz+pos.y*vec2(.42,1.07);
 float fre=pow(1.-sat(dot(n,eye)),4.);
 float random=hash(floor(gl_FragCoord.xy));
 if(k==8){
  vec3 a=texture2D(led,vec2(st.x,fract(st.y+clock*.008))).rgb;
  vec2 d=abs(fract(st*vec2(43.,116.))-.5);
  a*=1.-.117*smoothstep(.468,.498,max(d.x,d.y));
  gl_FragColor=vec4(a*.91+.042,1.);return;
 }
 if(k==25||k==26){
  vec4 leaf=texture2D(leaves,st);
  if(leaf.a<.39)discard;
  c*=mix(.34,1.3,leaf.g);
 }
 vec4 map=texture2D(nois,uv*.88);float grain=map.g;
 float t=fb(uv*.086),alt=fb(uv*.56),m=fb(uv*.024);
 float spec=.056,gloss=19.,bump=.0;
 if(k==4){
  vec2 q=st*vec2(45.,35.);
  float joint=1.-smoothstep(.004,.024,min(abs(fract(q.x)-.5),abs(fract(q.y)-.5)));
  float marks=hash(floor(q))*.137;
  c=mix(c,spotted(c,st*vec2(1.41,1.39)),.58)*(.794+marks+.264*alt-.093*joint);
  c*=vec3(.944,1.012,1.115);
  c+=vec3(.029,.07,.102)*smoothstep(.47,.74,fb(vec2(st.x*19.,st.y*7.)));
  gloss=53.;spec=.229;bump=.111;
 }
 if(k==45||k==46){
  vec2 q=vec2(pos.x+.142*pos.z,pos.y-.009*pos.x);
  float stria=turb(q*vec2(.617,.074)+fb(q*.047)*.16);
  float drip=turb(q*vec2(1.53,.076)+.02*alt);
  float salt=smoothstep(.43,.718,drip)*.51+smoothstep(.6,.77,stria)*.3;
  c*=.61+.54*stria+.31*drip+.077*grain;
  c=mix(c,k==46?vec3(.774,.911,.839):vec3(.143,.53,.511),salt*.49);
  c*=.67+.33*smoothstep(-.1,3.2,pos.y);
  spec=k==46?.23:.325;gloss=39.;bump=.279;
 }
 if(k==47){
  float gap=1.-smoothstep(.04,.081,abs(fract(st.x*3.05)-.5));
  c*=1.-.904*gap;
 }
 if(dist<92.&&(k==4||k==5||k==6||k==14||k==17||k==18||k==23||k==27||k==45||k==46)){
  vec2 q=uv*(k==5?.298:k==6?.775:.451);
  vec4 mineral=texture2D(finishMap,q+vec2(.15,.71)*t);
  float grit=mineral.r-.421,vein=mineral.g-.5;
  float relief=(k==17?.168:k==23?.411:k==5?.771:k==6?.534:.358);
  vec3 normdetail=abs(n.y)>.61?vec3(mineral.b-.5,0.,mineral.a-.5):vec3(mineral.b-.5,mineral.a-.5,vein*.4);
  n=normalize(n+normdetail*relief*(1.-smoothstep(19.,73.,dist)));
  c*=1.+(grit*.729+vein*.436)*relief;
  c=mix(c,c*vec3(1.062,1.,.911),smoothstep(.5,.756,mineral.g));
 }
 if(k==5||k==23){
  float f=turb((pos.xy+pos.z*vec2(.296,.074))*vec2(.182,.326));
  float bands=sin(stoneUV.y*7.+f*6.4);
  float cracks=1.-smoothstep(.005,.044,abs(f-.47));
  c*=.64+f*.68+grain*.107-.16*cracks+.042*bands;
  if(k==23){
   float b=turb(uv*.28+fb(uv*.29)*.1);
   c=mix(col.rgb,c,.38)*(.792+.43*b);
   c*=1.-.27*exp(-abs(pos.y-.55)*4.);
   bump=.39;spec=.38;
  }else{
   float warp=fb(uv*.25)*.31+fb(uv*1.16)*.11;
   float fracture=abs(sin((pos.y+pos.x*.07+pos.z*.053+warp)*9.64));
   c*=.94+.15*alt-.12*(1.-smoothstep(.013,.094,fracture));
   bump=.86;spec=.126;
  }
 }
 if(k==6||k==17||k==18){
  vec2 a=k==18?uv*vec2(.8,1.46):uv*(k==17?vec2(1.13,1.13):vec2(1.14,2.19));
  if(k!=17)a.x+=.5*floor(a.y);
  vec2 v=abs(fract(a)-.5);
  float aw=max(.001,min(.245,.68*fwidth(max(v.x,v.y))));
  float joint=smoothstep(.491-aw,.493+aw,max(v.x,v.y))*(1.-smoothstep(.018,.137,aw));
  float worn=hash(floor(a));
  c*=.758+.16*worn+.13*alt+.117*grain+.09*(t-.5)+.082*(m-.5)-.29*joint;
  c=mix(c,c.bgr,.087*hash(floor(a)+31.7));
  float scuff=turb(uv*.153+t*.173);
  c*=.79+.388*scuff;
  if(k==6&&pos.z>200.&&pos.z<303.&&abs(pos.x)<12.3)c*=vec3(.508,.547,.601);
  if(k==6&&pos.z<-137.)c*=vec3(.895,.839,.773);
  bump=.202;spec=.17;gloss=41.;
  if(k==17){spec=.45;gloss=82.;bump=.065;}
 }
 if(k==14||k==27){
  vec2 w=uv*vec2(.13,1.84);
  if(k==27)w=w.yx;
  float v=sin(w.y*39.+fb(uv*.35)*8.+t*3.);
  c*=.77+fb(w)*.32+grain*.106+v*.082;
  bump=.35;
 }
 if(k==58){
   vec2 cell=fract(uv*vec2(.281,.321));
   float pane=step(.158,cell.x)*step(.21,cell.y)*step(cell.y,.85);
   c=mix(c,vec3(.31,.45,.52)+.071*hash(floor(uv*vec2(.281,.321))),pane);
   c+=night*pane*vec3(.92,.694,.43)*step(.49,hash(floor(uv*vec2(.281,.321))));
  }
  if(k==56||k==57){
   // Coated box sections and polished running bands.
   float alloy=k==57?1.:0.;
   spec=.32+.48*alloy;gloss=67.+66.*alloy;bump=.028;
   c*=.928+.068*grain+.052*t;
  }
  if(k==15){bump=.038;gloss=123.;spec=.82;c*=.8+grain*.24;}
 if(k==1||k==2||k==13){gloss=69.;spec=.53;bump=.075;}
 if(k==7||k==10)c*=.51+.46*t+.12*alt+.4*grain;
 float face=abs(n.y);
 if(k==9){
  vec2 a=texture2D(nois,pos.xz*vec2(.089,.177)+clock*.019).ba-.5;
  float w=fb(pos.xz*.31+clock*.062)-fb(pos.zx*.243-clock*.043);
  vec3 rn=normalize(vec3(a.x*.63+w*.32,1.,a.y*.65));
  if(face>.6)n=rn;fre=pow(1.-sat(dot(eye,n)),3.);
  c=mix(c*(.84+.74*w+.3*t),vec3(.69,.88,.96),fre*.8);
  c+=.08*(1.-smoothstep(.001,.017,abs(w+.08)));
  if(face<.6)c=vec3(.043,.32,.43);
  spec=.87;gloss=121.;
 }
 if(k==11&&col.b<.82)c=spotted(c,fract(st.yx*vec2(1.38,.78)));
 if(k>=37&&k<=42){
  vec2 tc=vec2(org.x+org.z*.602,org.y+org.z*.286);
  float grain2=texture2D(nois,tc*1.836).g;
  if(k==37){gloss=119.;spec=.37;}
  if(k==38){
   vec2 shaft=vec2(tc.x*1.92+fb(tc*2.)*.075,tc.y*.291);
   float down=texture2D(nois,shaft).g;
   c*=.795+.206*down+.139*grain2+.071*fb(tc*1.37);
   c*=.806+.194*(.5+.5*n.y);
   c+=vec3(.09,.091,.103)*fre;
   spec=.18;gloss=36.;
  }
  if(k==39){
   c*=.891+.109*grain2+.021*sin(tc.x*170.+.41*tc.y);
   c+=vec3(.071,.035,.018)*fre;spec=.36;
  }
  if(k==40){
   float d=fb(tc*2.76)+.45*fb(org.xz*5.77);
   float rings=sin(23.*st.y+fb(org.xz*2.75)*8.+d*3.+st.x*4.);
   float rays=fb(vec2(st.x*4.42+d*.29,st.y*.41+d*.118)+.123*org.xz);
   c*=.53+.47*d+.018*rings+.077*grain2+.326*rays;
   c=mix(c,vec3(.714,.57,.323),.24*smoothstep(.91,.997,st.y));
   c*=.85+.28*texture2D(caus,pos.xz*.41+clock*.03).r;spec=.145;gloss=32.;bump=.071;
  }
  if(k==41){
   vec2 p=(abs(n.y)>.5?org.xz:tc)*vec2(16.,20.);
   p+=.392*vec2(fb(p*.184)-.42,fb(p.yx*.218)-.42);
   p.y+=.5*floor(p.x);
   vec2 q=abs(fract(p)-.5);
   float e=smoothstep(.385,.475,max(q.x,max(q.y,.64*(q.x+q.y))));
   c=mix(c*(.54+.66*hash(floor(p))),vec3(.819,.731,.517),e*.73)*(.926+.144*grain2);
   spec=.24;bump=.13;
  }
  if(k==42)c*=.76+.38*grain2;
 }
 if(k==28){spec=.241;gloss=68.;c+=vec3(.058,.079,.097)*fre;}
 if(k==48||k==49){
  vec2 q=vec2(org.x+.319*org.y+org.z*.144,org.y+.568*org.z);
  float pores=texture2D(nois,q*2.41).g;
  float band=fb(q*2.823+fb(q*3.5)*.36);
  vec2 wet=q*vec2(.321,2.184)+.126*band;
  float hair=texture2D(nois,wet).g;
  vec3 dim=vec3(.62,.73,.81);
  c*=.851+.244*fb(q*.619)+.13*pores;
  if(k==48){
   c*=.748+.283*hair+.192*band;
   float damp=fb(q*1.39+.22*band);
   spec=.32+.23*band;gloss=51.+damp*31.;bump=.103;
   c=mix(c,c*dim,.423*damp);
  }else{
   float folds=sin(24.*q.x+6.*band+fb(q*.31)*9.);
   c*=.656+.276*band+.227*pores+.139*hair+.026*folds;
   c=mix(c,c*vec3(1.073,.861,.79),.51*smoothstep(.53,.78,band));
   spec=.291;gloss=31.;bump=.173;
  }
 }
 if(k==50){spec=.018;c*=.763;gloss=17.;}
 if(k==51){
  float lines=sin(st.x*169.+sin(st.y*6.+2.*st.x))*.017;
  c*=.841+.169*grain+.057*fb(vec2(st.x*8.,st.y*.231))+lines;spec=.152;gloss=45.;
 }
 if(k==52){spec=.48;gloss=92.;}
 if(k==24||k==21||k==11||k==28)c*=.863+.123*grain+.158*t;
 if(k==24){
  vec2 fur=vec2(uv.x*4.+.09*alt,uv.y*.47);
  float hairs=texture2D(nois,fur).g;
  c*=.884+.211*hairs;
  if(hall.x==3.&&org.x>1.176){
   float muzzle=smoothstep(1.27,1.71,org.x)*(1.-smoothstep(1.12,1.29,org.y))*smoothstep(.99,1.11,org.y);
   c*=vec3(1.)-vec3(.266,.309,.33)*muzzle*(.65+.63*hairs);
  }
  c*=.812+.188*smoothstep(-.7,.8,n.y);
  c+=vec3(.116,.083,.047)*fre;
  bump=.19;
 }
 if(k==18){
  float salt=fb(uv*.36+.4*t);float seam=1.-smoothstep(.002,.012,abs(salt-.458));
  c*=.87+grain*.077+.151*salt-.077*seam;
  c*=.73+.27*smoothstep(0.,.85,pos.y+salt*.18);
 }
 if(bump>.0&&dist<55.){
  vec3 variation=vec3(map.b-.5,map.a-.5,texture2D(nois,uv*.68).b-.5);
  n=normalize(n+variation*bump*(1.-smoothstep(22.,55.,dist)));
 }
 float z=room.z,front=hall.z+z;
 bool indoor=hall.x>.5&&hall.x<3.5&&z<.02&&k!=13&&k!=4;
 bool tunnel=hall.x==1.&&z<-1.5&&z>-18.15;
 bool wet=indoor&&(front<.1||tunnel&&(abs(room.x)>2.62||room.y>3.3));
 vec3 body=hall.x==2.?vec3(.073,.39,.335):hall.x==3.?vec3(.156,.57,.72):vec3(.022,.45,.687);
 float ca=abs(fb(stoneUV*.079+clock*.018)-fb(stoneUV*.096-clock*.022));
 float caustic=.09*(1.-smoothstep(.003,.051,ca));
 if(wet||k==9||k==29||k==12){
  vec2 co=(pos.xz+pos.y*vec2(.37,.72))*.146;
  caustic+=texture2D(caus,co+vec2(.019,.012)*clock+fb(uv*.1+clock*.01)*.12).r+
        .78*texture2D(caus,co.yx*1.34-vec2(.015,.024)*clock).r;
 }
 if(k==29)c*=.81+.49*caustic+.19*t;
 float height=sat(room.y/max(1.,hall.w));
 float depth=wet?max(.01,-front):0.;
 float hemi=.5+.5*n.y,nd=max(0.,dot(n,lit));
 float shine=pow(max(0.,dot(n,normalize(lit+eye))),gloss);
 if(indoor){
  float ingress=exp(z*.73)*.64;
  float ambient=sat(.78+room.y*.32);
  vec3 base=vec3(.033,.063,.089);
  if(wet){
   float sunshaft=fb(vec2((room.x-.28*room.y)*.106,clock*.016+z*.03));
   vec3 back=body*(.4+.97*height+.17*sunshaft);
   float q=max(0.,dot(n,normalize(vec3(-.35,.93,.18))));
   vec3 tint=hall.x==2.?vec3(.62,.93,.78):vec3(.49,.88,1.11);
   float h=clamp(.62+room.y*.15,.3,1.24);
   if(hall.x==2.)h*=1.14;
   base=c*tint*(.29+q*.57+.247*caustic+.09*sunshaft)*h*ambient;
   base+=tint*(fre*.14+shine*.29);
   base=mix(base,back,1.-exp(-depth*.066));
   if(k==19)base=back*(.67+sunshaft*.42);
   if(k==23||k==24||k==9||hall.x==3.&&k!=19){
    base=c*vec3(.87,.95,1.02)*(.64+.5*q+.081*caustic)*(.86+.14*height);
    base+=vec3(.07,.09,.11)*fre;
    if(k==24||k>=37)base+=.048*shine;
    if(k==24&&hall.x==3.)base=mix(base,c*vec3(.85,.919,.998)*(.583+.503*q+.139*sunshaft)+.093*fre,.68);
    if(k==5)base*=.63+.24*q+.14*sunshaft;
    if(k==23)base*=.75+.21*sunshaft+.19*q;
    if(k==23&&room.y>hall.w-.12)base*=.73;
    
    if(k==43){
     float glow=exp(-length((room.xy-vec2(-1.2,2.93))*vec2(1.75,1.31)));
     base=c*(.44+.72*alt+.23*grain)+vec3(.32,.45,.43)*turb(uv*.55)*t;
     base+=vec3(1.,.746,.382)*glow*1.41;
    }
    if(k==9&&floorMix>.0&&face>.61){
     vec4 uvw=floorVP*vec4(pos,1.);
     vec2 xy=uvw.xy/uvw.w*.5+.5+vec2(n.x*.012,n.z*.029);
     vec3 ref=texture2D(floorTex,clamp(xy,.005,.995)).rgb;
     base=mix(vec3(.054,.343,.528)*(.832+.216*caustic),ref,.26+.45*fre);
    }
    if(k==9){base+=.06*caustic;if(face<.6)base=body*(.41+.54*room.y)+caustic*.029+.018*alt;}
   }
  }else{
   float glow=exp(-abs(front)*.154);
   float strip=exp(-pow((abs(room.x)-hall.y+.46)*1.33,2.));
   float pool=.21+.52*glow+ingress+.19*strip;
   base=c*(vec3(.42,.62,.88)+ingress)*pool*(.52+.46*hemi)+body*glow*.13;
   if(tunnel)base+=body*.19;
   if(k==17){
    vec3 lightSpill=body*(.16+.57*fre)*(.82+.2*alt)*(.61+.43*sin(room.x*1.12+fb(uv*.75)));
    base+=lightSpill*(tunnel?.58:glow*1.6);
    base+=vec3(.075,.104,.12)*smoothstep(.67,.98,fre);
    if(floorMix>.0&&hall.x!=3.){
     vec4 pr=floorVP*vec4(pos,1.);
     vec2 s=pr.xy/pr.w*.5+.5;
     if(pr.w>0.&&all(lessThan(abs(s-.5),vec2(.5)))){
      float blur=.001+.004*t+.003*alt;
      vec3 rgb=vec3(0.);
      for(int i=0;i<6;i++){
       float a=float(i)*2.4;
       vec2 v=s+vec2(cos(a),sin(a))*blur*vec2(.6,2.2)+.005*(map.ba-.5);
       rgb+=texture2D(floorTex,v).rgb/6.;
      }
      base=mix(base,rgb*(.71+.23*alt),(.37+.34*fre)*floorMix);
     }
    }
   }
   if(k==15)base+=vec3(.11,.175,.24)*(.5+.5*sin(n.y*14.))+.24*shine;
  }
  if(k==19){
   vec2 v=abs(n.y)>.51?room.xz:vec2(room.x+room.z,.4*room.y);
   float scatter=fb(v*.19+clock*.016)+fb(v*.46-clock*.018)*.47;
   float streak=turb(vec2((room.x+room.z-room.y*.19)*.09,.022*clock));
   base=body*(.097+height*.82+.23*scatter+.12*streak);
   if(room.y>hall.w-.22||tunnel&&room.y>7.56){
    base+=vec3(.153,.297,.264)*caustic+vec3(.065,.123,.133)*smoothstep(.51,.89,scatter);
   }
   base+=vec3(.12,.26,.25)*max(.0,streak-.3)*height;
  } if(k==3)base=c*1.175;
  if(k==22)base=c*.31;
  gl_FragColor=vec4(coating(base)+.009*(random-.5),1.);return;
 }
 float sh=1.,ao=1.;
 if(k!=3&&k!=10&&k!=19){
  sh=shadeAt(pos+n*.188);
  if(reflPass<.5&&dist<109.)ao=mix(cavity(pos,n),1.,smoothstep(69.,109.,dist));
 }
 vec3 skyLight=mix(vec3(.43,.365,.32),vec3(.617,.72,.817),hemi);
 float lambert=nd*sh;
 vec3 skyTerm=c*skyLight*(.94*ao);
 vec3 sunTerm=c*vec3(.625,.557,.467)*lambert;
 vec3 day=skyTerm+sunTerm+vec3(.96,.91,.78)*shine*spec*sh;
 if((k==24||k==28||k>=37&&k<=42)&&hall.x>3.5&&front<.0)day+=c*vec3(.22,.204,.178)+vec3(.061,.08,.094)*fre;
 if(k==48||k==49||k==51||k==52){
  float sheen=pow(max(0.,dot(n,normalize(eye+vec3(-.38,.88,.32)))),22.);
  day+=c*vec3(.349,.313,.268)+vec3(.13,.17,.199)*fre+
   vec3(.118,.142,.161)*sheen*(k==48?1.:.59);
 }
 if(k==53){
  vec2 w=room.xy*.039+fb(room.xy*.12)*.035;
  float ca=texture2D(caus,w+.018*clock).r;
  day=c*vec3(.793,.816,.838)*(.86+.18*alt+.084*ca)+vec3(.047,.064,.061)*t;
 }
 if(k==50)day=c*vec3(.849,.818,.731)*(.91+.208*hemi);
 if((k==48||k==52)&&hall.x==4.&&hall.z==15.&&front<.0)
   day+=c*vec3(.446,.38,.319)+vec3(.039,.042,.047)*hemi+.052*fre;
 if(k==12&&hall.x==4.&&front<.0)day+=c*vec3(.126,.196,.224)+vec3(.029,.054,.062)*caustic;
 if(k==45||k==46||k==4)day+=c*vec3(.039,.144,.218)+vec3(.069,.159,.206)*fre;
 if(k==5&&pos.z>196.&&pos.z<306.&&abs(pos.x)<18.)day+=c*vec3(.32,.236,.16);
 if(k==7||k==10){
   vec2 v=pos.xz+pos.y*.42;
   float rich=fb(v*.007)+.44*fb(v*.037)+.19*fb(v*.27);
   day=mix(day,day*(.55+.61*rich)*vec3(.85,.932,.993),.92);
   if(k==10)day+=vec3(.043,.051,.047)*smoothstep(70.,139.,pos.y);
  }
  if(k==25||k==26||k==7)day+=c*vec3(.264,.285,.103)*sh;
 if(k==56||k==57){
   vec3 refl=reflect(-eye,n);
   float hi=smoothstep(-.22,.16,refl.y);
   vec3 env=mix(vec3(.09,.11,.052),vec3(.57,.738,.89),hi);
   day+=env*(.05+.266*fre+(k==57?.125:0.))*(.32+.68*sh);
   day+=vec3(.18,.144,.08)*pow(sat(dot(refl,lit)),15.)*sh;
  }
  if(k==1||k==15){
  vec3 env=mix(vec3(.19,.147,.122),vec3(.61,.81,1.),smoothstep(-.3,.17,reflect(-eye,n).y));
  day+=env*((k==15?.41:.12)+.41*fre)*(.48+.58*sh);
 }
 if(pos.z>197.&&pos.z<307.&&abs(pos.x)>11.49&&abs(pos.x)<14.15&&pos.y<4.71)
  day+=c*vec3(.51,.319,.13)*(1.-.071*pos.y)+vec3(.092,.048,.008);
 day+=vec3(.079,.098,.105)*fre*hemi;
 if(k==6){
  float lamp=clamp((abs(pos.x)-7.)*.19,0.,1.);
  if(pos.z>201.&&pos.z<307.&&abs(pos.x)<14.)day+=mix(vec3(.038,.084,.135),vec3(.19,.127,.073),lamp)*.8;
  day+=vec3(.074,.073,.061)*fre*ao;
 }
 day=mix(day,day*vec3(1.18,.79,.62)+vec3(.082,.013,.063)*hemi,sunset);
 vec3 dusk=c*vec3(.19,.282,.51)*(.38+hemi*.49+nd*.29)*ao;
 if(k==1)dusk+=vec3(.59,.34,.113);
 if(k==2||k==3||k==13||k==4||k==45||k==46)dusk=c*mix(vec3(.66,.74,1.51),vec3(.74,1.11,1.34),.5+.5*sin(pos.y*.21-clock));
 if(k==3){dusk=c*1.64;day=c*1.04;}
 if(k==58)dusk+=c*vec3(.57,.62,.74);
  if(k==56||k==57)dusk+=c*vec3(.28,.41,.52)*(.38+.61*sh);
  if(k==9)dusk+=vec3(.052,.205,.291);
 vec3 color=mix(day,dusk,night);
 gl_FragColor=vec4(mist(coating(color),dist,pos.y)+.011*(random-.5),1.);
}`;
uni('sunMat',null);uni('aoMat',null);uni('shad',null);uni('occ',null);uni('led',null);uni('leaves',null);
mat=shader(vertex,fragment);
function bake(top){
 const dim=top?(lean?800:1536):(lean?1536:3072),dist=top?400:900,span=top?330:309;
 const rt=new T.WebGLRenderTarget(dim,dim,{format:T.RedFormat,depthTexture:new T.DepthTexture(dim,dim,T.UnsignedShortType)});
 const o=new T.OrthographicCamera(-span,span,span,-span,.1,dist);
 o.position.copy(top?V(32,300,.001):light.clone().multiplyScalar(435).add(V(31,0,0)));o.lookAt(31,0,0);o.updateMatrixWorld();
 U[top?'occ':'shad'].value=rt.depthTexture;U[top?'aoMat':'sunMat'].value=new T.Matrix4().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);
 let tmp=new T.Scene();tmp.add(land);tmp.overrideMaterial=new T.MeshBasicMaterial({side:T.DoubleSide});
 R.setRenderTarget(rt);R.render(tmp,o);scene.add(land);R.setRenderTarget(null);tmp.overrideMaterial.dispose()
}
const sky=new T.Mesh(new T.SphereGeometry(1480,32,22),shader(`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,common+`
varying vec3 dir;
void main(){
 vec3 d=normalize(dir);float h=max(d.y,0.);
 vec3 c=mix(horizon(),mix(mix(vec3(.057,.318,.63),vec3(.28,.25,.49),sunset),vec3(.005,.012,.062),night),1.-exp(-h*3.03));
 vec2 uv=d.xz/(h+.075)*.24+vec2(clock*.0014,0.);
 float f=fb(uv)*.58+fb(uv*3.45)*.25+fb(uv*10.9)*.12+fb(uv*37.)*.05;
 vec3 cloud=mix(mix(vec3(.91,.95,.99),vec3(1.,.76,.64),sunset),vec3(.109,.103,.24),night);
 c=mix(c,cloud*(.944+.09*fb(uv*3.)),smoothstep(.47,.63,f)*smoothstep(.006,.134,h)*.97);
 float l=length(d-normalize(mix(lit,vec3(-.26,.15,-1.),sat(sunset+night))));
 c+=vec3(1.,.81,.59)*(1.-night)*(.38*exp(-l*3.2)+exp(-l*20.)+.63*(1.-smoothstep(.018,.021,l)));
 c+=night*step(.9994,hash(floor(uv*2783.)))*h;
 gl_FragColor=vec4(c,1.);
}`,{depthWrite:false}));sky.renderOrder=-12;sky.frustumCulled=false;scene.add(sky);
function translucent(group,fn,color,opacity){
 const ma=new T.MeshBasicMaterial({color,transparent:true,opacity,side:T.DoubleSide,depthWrite:false});batch(group,fn,ma)
}
