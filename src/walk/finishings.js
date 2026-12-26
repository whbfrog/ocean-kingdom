// Ceramic, shell concrete and porous stone. Four channels store aggregate,
// chips, low-frequency discolouration and the direction of the fine relief.
function makeFinish(){
 let before=seed;seed=22211;
 let n=512,A=new Float32Array(n*n),P=new Uint8Array(n*n*4);
 for(let size of [5,11,19,37,73,139,263,512]){
  let v=Float32Array.from({length:size**2},rand);
  let get=(x,y)=>v[((y+size)%size)*size+(x+size)%size];
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   let x=i*size/n,y=j*size/n,b=floor(x),d=floor(y);
   A[j*n+i]+=pow(4/size,.57)*(mix(mix(get(b,d),get(b+1,d),smooth(x-b)),mix(get(b,d+1),get(b+1,d+1),smooth(x-b)),smooth(y-d))-.5)
  }
 }
 for(let q=0;q<A.length;q++){
  let v=A[q],s=rand(),u=rand();
  P[4*q]=255*sat(.438+.32*v+.41*(s-.5)+.41*(u-.5));
  P[4*q+1]=255*sat(.5+v*.58);
  P[4*q+2]=255*sat(.5+(A[(q+1)%A.length]-v)*3.7);
  P[4*q+3]=255*sat(.5+(A[(q+n)%A.length]-v)*3.7)
 }
 for(let j=0;j<3710;j++){
  let x=floor(rand()*n),y=floor(rand()*n),s=r(.39,2.27),tone=rand()<.62?.398:1.71;
  for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){
   let k=4*((n+x+a)%n+(n+y+b)%n*n);
   let z=smooth(1-Math.hypot(a,b)/s);
   P[k]=min(255,P[k]*mix(1,tone,z));P[k+2]=min(255,max(0,P[k+2]+a*z*122));P[k+3]=min(255,max(0,P[k+3]+b*z*122))
  }
 }
 let tex=new T.DataTexture(P,n,n);
 tex.generateMipmaps=true;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.anisotropy=3;tex.needsUpdate=true;
 seed=before;return tex
}
function tideArch(){
 // Broad overlapping wave fronts with asymmetric curled edges rather than vertical flutes.
 let old=seed;seed=21106;
 for(let band=0;band<4;band++){
  let size=[34,24,17.8,12.4][band],b=band;
  let wave=(u,t)=>{
   let x=(2*u-1)*size-.58*b+1.14*sin(6*u+3*b)*t;
   let a=x*.213+1.31*b,weight=bell(x/(size*.69));
   let h=[13.6,11.7,9.77,6.25][b]+[2.56,2.66,2.12,1.82][b]*weight+1.83*sin(a)+.62*cos(2.04*a)+.254*cos(x*1.27+b)+.099*cos(2.39*x-.6);
   let bottom=abs(x)<4.7?4.92*(1-smooth((abs(x)-3.1)/1.6)):0;
   if(b===0)h+=1.37*weight;
   let waveZ=.73+.76*b+.67*sin(a+1.01*t)+.31*sin(x*.741+1.15*t)+.152*sin(3.779*x+.72*t)+.088*sin(x*7.71+t);
   return V(x,mix(bottom,h,t),waveZ*.818+.42*t*t+(2.58-.21*b)*pow(t,7))
  };
  grid(215,26,wave,(u,t)=>{
   let hue=.24+.16*sin(26*u+.84*b)+.11*cos(41*u+t*2)+.12*cos(153*u+.5*t)+.49*t**4;
   return blend(0x09397a,0x17bcae,hue)
  },45);
  let lip=(u,k)=>{let p=wave(u,1);p.y+=.071*sin(u*302)-.67*k;p.z+=.336*sin(k*PI);return p};
  grid(318,9,(u,v)=>lip(u,v),(u,v)=>blend(0xccf1e5,0x3daca9,smooth(v)),46);
  pipe(Array.from({length:130},(_,i)=>wave(i/129,1)),.186,0xbfe1d8,46,179,8);
  for(let j=0;j<87;j++){
   let u=r(.005,.995),p=lip(u,r(.074,.74)),size=r(.055,.164);
   orb(p.x,p.y,p.z,size*1.3,size,.166,pick([0x82d5ca,0xc3e6db,0xbee4d8]),46,7)
  }
 }
 for(let s of [-1,1]){
  for(let j=0;j<3;j++)orb(s*(28+j*11),5.4,-12,12,8,13,0x196f9b,45,30);
  for(let j=0;j<9;j++){
   let x=s*(4.86+j*1.94);
   let h=r(.98,2.28);
   crag(x,h*.18,4.56,r(.94,1.37),h*.58,1.13,0x257e88,45);
   if(j%2===0)antler(x,.72,4.72,r(2.84,4.96),pick([0xcf6637,0xe19c58,0xc84426,0xc34f63]),4);
   for(let k=0;k<11;k++)spear(x,.12,5.21,r(.73,2.77),pick([0x308073,0x699344,0x199590]));
   for(let k=0;k<7;k++){
    let rad=r(.082,.29);orb(x+r(-.53,.64),r(.31,h*.8),r(5.31,5.722),rad,rad,rad,pick([0xda8347,0xde9565,0xecdcb9,0xddbbb1,0x634b83]),46,10)
   }
  }
 }
 for(let j=0;j<5;j++){
  let ps=Array.from({length:44},(_,i)=>[cos(PI*i/43)*(3.62+j*.29),.13+(4.62+j*.411)*sin(PI*i/43),3.85+.123*j]);
  pipe(ps,.27,[0x0c3446,0x165968,0x16686c,0x1e999c,0x42b8b4][j],45,65,12)
 }
 for(let j=0;j<37;j++){
  let a=(j+.5)*PI/37,sz=r(.31,.55);
  let x=4.94*cos(a),y=.32+6.4*sin(a);
  for(let k=0;k<5;k++){
   let w=r(.081,.204);
   orb(x+r(-.26,.26),y+r(-.22,.22),4.58+r(-.16,.11),w,w*1.19,w,pick([0xe8985c,0xc85841,0xd56946,0xf0b277]),46,8)
  }
 }
 seed=old
}
function doorTrim(g){
 let s0=g.id==='shark'?2.58:g.kind==='stage'?3.7:3.04;
 for(let s of [-1,1]){
  let x=s*s0;
  for(let j=0;j<13;j++){
   let y=.26+j*.306;
   cyl(x,y,1.01,.174,.174,.042,j%4===0?bronze:iron,15,11);
   orb(x,y,1.18,.024,.022,.013,0xd3b375,15,6)
  }
  if(g.type<4){
   box(x-s*.359,1.232,1.126,.079,.601,.092,0xb89b73,15);
   for(let h of [.97,1.504])box(x-s*.301,h,1.051,.149,.047,.184,0x9a8259,15);
   box(x-s*.136,4.013,-.06,.223,.157,1.38,iron,15)
  }
 }
 if(g.type<4){
  for(let j=0;j<25;j++){
   let x=(j-12)*.168;
   box(x,.001,1.689,.144,.013,.34,0x586268,47)
  }
 }
}
