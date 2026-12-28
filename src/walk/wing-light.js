// A small dedicated outdoor program avoids compiling underwater and animal
// shaders for every section of the steelwork. Colour is kept in display space.
uni('underBridge',0);
const railFinish=shader(`
 attribute vec4 paint;varying vec3 pos,norm;varying vec2 st;varying vec4 col;
 void main(){
  col=vec4(paint.rgb/193.,paint.w);
  st=uv;pos=(modelMatrix*vec4(position,1.)).xyz;norm=mat3(modelMatrix)*normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,common+`
 varying vec3 pos,norm;varying vec2 st;varying vec4 col;
 uniform sampler2D shad,leaves,occ;
 uniform mat4 sunMat,aoMat;
 uniform float underBridge;
 float sunOcclusion(vec3 q){
  vec3 uv=(sunMat*vec4(q,1.)).xyz*.5+.5;
  if(any(greaterThan(abs(uv.xy-.5),vec2(.494))))return 1.;
  float s=0.;
  for(int i=0;i<5;i++){
   float a=float(i)*2.51;
   float z=textureLod(shad,uv.xy+vec2(cos(a),sin(a))*.000286,0.).x;
   s+=smoothstep(-.00021,.00026,z-uv.z+.000154);
  }
  return s*.2;
 }
 void main(){
  if(reflPass>.5&&pos.y<(reflPass>1.5?.014:-.435))discard;
  vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
  vec3 v=cameraPosition-pos;float d=length(v);v/=max(d,.001);
  int k=int(col.w+.5);vec3 c=col.rgb;
  vec2 uv=abs(n.y)>.65?pos.xz:vec2(abs(n.x)>.69?pos.z:pos.x,pos.y);
  vec4 tex=texture2D(nois,uv*.072);
  float grit=texture2D(nois,uv*.62).g;
  float cloud=fb(pos.xz*.017+pos.y*.011);
  float sun=sunOcclusion(pos+n*.172);
  vec2 a=(aoMat*vec4(pos+n*.13,1.)).xy*.5+.5;
  float ao=1.;
  if(d<109.&&all(lessThan(abs(a-.5),vec2(.492)))){
   float depth=(aoMat*vec4(pos+n*.13,1.)).z*.5+.5;
   for(int j=0;j<4;j++){
    float ang=1.57*float(j)+.41;
    float h=(depth-textureLod(occ,a+.002*vec2(cos(ang),sin(ang)),0.).r)*400.;
    ao-=.079*smoothstep(.17,1.15,h)*(1.-smoothstep(3.,17.,h));
   }
  }
  float metal=k==57?1.:.0;float coated=k==56||k==2||k==1?1.:.0;
  if(k==61){
   float w=abs(st.x-.25),edge=.004+min(.075,fwidth(w)*.5);
   float worn=1.-smoothstep(.046-edge,.046+edge,w);
   float seam=abs(fract(st.y*3.+.15)-.5);
   float weld=(1.-smoothstep(.001,.003+fwidth(st.y),seam))*(1.-smoothstep(9.,62.,d));
   vec2 brushing=vec2(st.x*17.,st.y*6.);
   vec3 polished=vec3(.788,.805,.764)*(.882+.139*fb(brushing));
   c=mix(c,polished,worn*.92)*(.972+.088*grit-.285*weld);
   metal=worn;coated=1.-worn;
  }
  float fres=pow(1.-sat(dot(v,n)),4.);
  if(k==25||k==26){
   vec4 tree=texture2D(leaves,st);
   if(tree.a<.415)discard;
   c*=.44+tree.r*.82;
   c*=.81+.22*cloud+.103*smoothstep(.7,3.,pos.y);
   n=normalize(mix(n,vec3(0.,1.,0.),.52));
  }
  if(k==5||k==18||k==64){
   vec2 brick=uv*vec2(.9,2.18);brick.x+=.5*mod(floor(brick.y),2.);
   vec2 mortar=abs(fract(brick)-.5);
   float line=smoothstep(.455,.497,max(mortar.x,mortar.y));
   c*=.485+tex.r*.49+grit*.196+.141*hash(floor(brick))-.176*line;
   n=normalize(n+vec3(tex.b-.5,tex.a-.5,texture2D(nois,uv*.29).a-.5)*.26);
  }
  if(k==14||k==63){
   vec2 u=vec2(uv.x*.56,uv.y*.092);
   float grain=fb(u+tex.r*.038);
   c*=.61+.49*grain+.18*grit+.09*cos(uv.x*132.+grain*12.);
  }
  if(k==7||k==10){
   float rock=fb(uv*.009+pos.y*.007);
   c*=.43+.62*rock+.42*tex.x+.117*grit;
   if(k==10)c=mix(c,vec3(.36,.38,.33),smoothstep(.54,.77,rock*.58+tex.x*.42)*.7);
   c*=vec3(.88,.93,.96);
  }
  if(k==6)c*=.86+.16*tex.x+.09*grit;
  if(k==60){
   vec2 slots=st*vec2(34.,277.);
   vec2 fe=min(vec2(.25),max(vec2(.02),fwidth(slots)*.5));
   vec2 h=smoothstep(vec2(.338,.402)-fe,vec2(.338,.402)+fe,abs(fract(slots)-.5));
   c=mix(c*.47,vec3(.465,.477,.463),max(h.x,h.y));
  }
  if(k==58){
   vec2 tile=uv*vec2(.31,.342);
   vec2 cell=fract(tile);
   vec2 foot=max(.01*vec2(1.),.55*fwidth(tile));
   vec2 paneArea=smoothstep(vec2(.174,.2)-foot,vec2(.174,.2)+foot,cell)
     *(1.-smoothstep(vec2(.98,.86)-foot,vec2(.98,.86)+foot,cell));
   float pane=mix(paneArea.x*paneArea.y,.535,smoothstep(.145,.49,max(foot.x,foot.y)));
   c=mix(c,vec3(.29,.39,.48)+.116*hash(floor(tile)),pane);
   c+=night*vec3(1.,.63,.28)*pane*step(.49,hash(floor(tile)+1.));
  }
  float NdotL=sat(dot(n,lit));
  float hemi=n.y*.5+.5;
  vec3 base=mix(vec3(.379,.339,.278),vec3(.614,.731,.856),hemi);
  vec3 F=reflect(-v,n);
  vec3 paint=c*(.934+.063*tex.r+.052*grit);
  vec3 day=paint*(base*ao+sun*NdotL*vec3(.645,.578,.457));
  if(k==59)day+=c*(.22+.18*hemi)*vec3(1.,.882,.741);
  if(k==56||k==57||k==1||k==2||k==15||k==59||k==61){
   float shine=pow(sat(dot(n,normalize(lit+v))),66.+92.*metal);
   vec3 sky=mix(vec3(.092,.134,.082),vec3(.667,.777,.885),smoothstep(-.17,.34,F.y));
   sky+=.102*smoothstep(-.16,.07,F.y)*(1.-smoothstep(.13,.52,F.y));
   float refl=.033+.105*metal+.336*fres;
   day=mix(day,sky*vec3(.93,.98,1.),refl*(.54+.46*sun));
   day+=sun*(shine*vec3(.86,.79,.65)*(.45+.48*metal)+.11*pow(sat(dot(F,lit)),12.));
   day+=c*vec3(.04,.055,.06)*hemi*coated;
  }
  if(k==25||k==26)day+=c*vec3(.48,.49,.18)*sun*(.3+.7*sat(dot(-v,lit)));
  if(k==7)day+=c*vec3(.23,.201,.111)*sun;
  day*=.81+.19*smoothstep(.0,1.1,pos.y);
  vec3 nightColor=c*vec3(.236,.347,.624)*(.57+.493*hemi)*ao;
  if(k==56||k==57||k==61)nightColor+=c*vec3(.29,.51,.57)*(.411+.58*sun);
  if(k==59)nightColor+=c*vec3(.65,.51,.47);
  if(k==1||k==58)nightColor+=c*vec3(.76,.672,.516);
  day=mix(day,day*vec3(1.23,.812,.614)+vec3(.076,.009,.06)*hemi,sunset);
  vec3 color=mix(day,nightColor,night);
  if(k==63||k==64){
   float h=k==64?10.46*st.y-9.22:1.18+6.03*st.y;
   vec2 offset=vec2(5.44*(fract(st.x*4.+.5)-.5),h);
   float glow=1./(.77+dot(offset,offset)*.649);
   color+=c*vec3(1.58,.87,.364)*glow+vec3(.039,.028,.019);
  }
  color+=underBridge*vec3(.081,.038,.015)*(1.-smoothstep(6.,21.,d));
  if(k==3)color=c*1.24;
  color*=1.+underBridge*.186*smoothstep(5.,19.,d);
  color=max(vec3(0.),color);
  color/=1.+max(vec3(0.),color-.792)*.63;
  gl_FragColor=vec4(mist(color,d,pos.y)+.007*(hash(gl_FragCoord.xy)-.5),1.);
 }`);
if(seatLink)mat=railFinish;
