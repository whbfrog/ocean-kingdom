function antler(x,y,z,size,c,depth=3){
 function branch(a,l,dir,d){
  let b=a.clone().add(V(sin(dir)*l,cos(dir)*l,r(-.27,.27)*l));
  beam(a,b,l*.14,c,0,l*.086,6);
  if(d){branch(b,l*.72,dir+r(.27,.89),d-1);branch(b,l*.76,dir-r(.35,.78),d-1)}
  else place(ico,b.x,b.y,b.z,l*.165,l*.22,l*.165,c)
 }
 branch(V(x,y,z),size*.38,r(-.42,.42),depth)
}
function whaleHall(){
 local(0,1,-193,0,()=>{
  box(0,6,-38,133,12,82,0x3097bd);box(0,12.2,-38,136,1.2,83,0x92d6df);
  for(let i=0;i<13;i++)box(0,12.85,-72+i*5.9,133,.23,.23,0xcce8e4);
  for(let s of [-1,1]){
   for(let i=0;i<4;i++){
    let x=s*(14+i*16);
    orb(x,7,r(-3,4),19,9,16,pick([0x1175bc,0x38a4d4,0x2389cd]),13,22);
    orb(x,4,12,10,6.8,3.7,deep,1,16);
    for(let j=-2;j<=2;j++)box(x+3*j,2.55,15.42,.19,5.2,.26,aqua,2)
   }
   for(let j=0;j<15;j++){
    let x=s*(j*4.7+4);antler(x,.2,16+r(-1,1),r(2,6),pick([coral,0xff9265,0xfacb6a,0xf59fb9]),3)
   }
  }
  // Folded surf breaking into turquoise fans with a bright scalloped edge
  for(let j=0;j<15;j++){
   let x=(j-7)*8.6,s=Math.sign(x)||1,h=11+11*bell(x/19)+r(-2,2),w=r(5,10),z=14+r(-1,1);
   let fn=(u,v)=>{
    let a=u*PI,b=v*1.89,fold=sin(a*9+.54*cos(5*b));
    return V(x+w*cos(a)*(.44+v)+s*v*v*4.8,v*h*(.82+.17*sin(a)+.047*fold)+sin(v*PI)*2.4,z+v*2+fold*.51+pow(v,7)*4+sin(a*2+v*2))
   };
   grid(48,16,fn,(u,v)=>blend(0x066890,0x54e6d3,sat(pow(v,2.7)+sin(u*PI*9)*.11)),13);
   pipe(Array.from({length:24},(_,i)=>fn(i/23,1)),.49,0xb0fae8,2,64);
   for(let i=1;i<17;i++){let p=fn(i/17,1);orb(p.x,p.y,p.z,.49,.55,.58,0xbcfff2,2,7)}
  }
  for(let s of [-1,1])for(let j=0;j<3;j++){
   for(let i=0;i<6;i++){
    let x=s*(5+i*1.12+j*1.3),h=19+5*j;
    pipe([[x*.5,6,4],[x,15,5],[s*(13+4*j+i*.89),h,6],[s*(19+4*j+i*.66),h-3-i*.27,9]],t=>1.08-.73*t,blend(0x0e8e9f,0x84f6eb,i/7),13,22)
   }
  }
  orb(0,2.5,17.6,10.9,6.53,3.2,0x061d38,0,28);
  pipe(Array.from({length:15},(_,i)=>[10.4*cos(PI*i/14),1.6+6.9*sin(PI*i/14),19]),.56,0xff9878,2,32);
  for(let i=-9;i<10;i+=2)box(i,2.6,20,.12,5,.12,gold,2);
  // The landmark bends to the viewer's right. Its dorsal ridge faces the lake.
  let section=spline([[4,10,1],[-2,20,1],[-5.4,32,1],[-5.5,45,-.8],[-2.1,55,-3],[3.5,66,-6],[6.3,69.5,-7]]);
  let span=t=>(7.6+5.45*smooth(t*1.74)-2.7*smooth((t-.69)/.33))*sqrt(max(.00001,1-pow(t,19)));
  function skin(u,v){
   let p=section.getPoint(v),d=section.getTangent(v),a=(u-.5)*TAU,w=span(v),l=sin(a)*w;
   let ridge=pow(max(0,cos(a*7)),9)*pow(max(0,cos(a)),1.5)*bell((v-.43)*3.5);
   return p.add(V(l*d.y,-l*d.x,cos(a)*w*.78+ridge*1.08))
  }
  grid(128,90,skin,(u,v)=>blend(0x148ee1,0xb6e8ee,smooth((abs(u-.5)-.26)*9)),4);
  for(let s of [-1,1]){
   for(let i=0;i<5;i++){
    let v=.647+i*.023;pipe(Array.from({length:10},(_,j)=>skin(.5+s*(.151+.125*j/9),v-.011*sin(j*PI/9))),t=>.04+.25*sin(PI*t),0x034375,0,15)
   }
   let p=skin(.5+s*.254,.875);orb(p.x,p.y,p.z,.72,.76,.82,0x123a52,1);
   grid(40,30,(u,v)=>{
    let a=u*TAU,w=6.4*sqrt(1-v)*(.9+.27*cos(PI*2*v));
    return V(-4+s*(7+20*v),44-12*pow(v,1.6)+w*cos(a),-1+sin(a)*w*.34-3*v)
   },(u,v)=>blend(0x0b7ac8,0x60cae7,v),13);
   for(let i=0;i<48;i++){
    let t=rand()*.84;orb(-4+s*(8+19*t),44-12*pow(t,1.6)+r(-2.3,2.3)*(1-t),-1+2.19*sqrt(1-t)-3*t,.147,.16,.23,0x8cdaf9,2,6)
   }
  }
  grid(28,20,(u,v)=>V(-5.5+sin(TAU*u)*2.3*(1-v),31+cos(TAU*u)*8*(1-v)+1.6*sin(PI*v),7.6+9*v),0x147dca,13);
  for(let i=0;i<15;i++){let x=r(-60,60);if(abs(x)>14)lamp(x,18,0)}
 });
 for(let s of [-1,1]){
  for(let j=0;j<6;j++)umbrella(s*(27+j*6),-168,2.9,0x1f84cf);
  for(let j=0;j<4;j++)palm(s*(28+12*j),-161,r(8,15))
 }
 flush()
}
function umbrella(x,z,w,c,y=1.2){
 cyl(x,y+1.56,z,.085,.078,3.2,foam);
 for(let i=0;i<10;i++)grid(2,3,(u,v)=>circ(x,y+3.74-.96*sqrt(v),z,v*w,v*w,TAU*(i+u)/10),i%2?c:blend(c,foam,.17),2)
}
function ceiling(){
 let a=document.createElement('canvas');a.width=1024;a.height=2048;let g=a.getContext('2d');
 let grad=g.createLinearGradient(0,0,1024,0);grad.addColorStop(0,'#003578');grad.addColorStop(.5,'#029cc7');grad.addColorStop(1,'#012362');g.fillStyle=grad;g.fillRect(0,0,1024,2048);
 g.globalCompositeOperation='lighter';
 for(let i=0;i<1700;i++){
  let x=rand()*1024,y=rand()*2048,s=r(1.5,11);g.strokeStyle='rgba(87,228,255,'+r(.08,.35)+')';g.beginPath();g.arc(x,y,s,0,TAU);g.stroke()
 }
 for(let i=0;i<38;i++){
  let x=rand()*1024,y=rand()*2048,s=r(24,126);
  for(let dy of [-2048,0,2048]){
   g.save();g.translate(x,y+dy);g.rotate(r(-.62,.62));g.scale(s,s);
   let l=g.createRadialGradient(0,0,.15,0,0,1.85);l.addColorStop(0,'#ffd5686a');l.addColorStop(1,'#ff865100');g.fillStyle=l;g.fillRect(-2,-2,4,4);
   for(let j=0;j<25;j++){
    g.beginPath();let b=r(-.74,.74);g.moveTo(b,0);g.bezierCurveTo(b*1.4,1,b-.79,1.5,b+r(-.6,.41),r(1.6,3.41));g.strokeStyle=j%2?'#ff7223ba':'#fce35880';g.lineWidth=r(.006,.029);g.stroke()
   }
   g.globalCompositeOperation='source-over';l=g.createRadialGradient(0,.02,0,0,0,1);l.addColorStop(0,'#fff497');l.addColorStop(.7,'#ff9131e5');l.addColorStop(1,'#e34527bc');
   g.fillStyle=l;g.beginPath();g.ellipse(0,0,1,.78,0,PI,TAU);for(let j=0;j<=48;j++)g.lineTo(1-j/24,.036+.061*sin(j*1.31));g.fill();
   g.strokeStyle='#ffe380a6';g.lineWidth=.022;for(let j=-5;j<=5;j++){g.beginPath();g.moveTo(0,-.76);g.quadraticCurveTo(j*.21,-.6,j*.19,0);g.stroke()}
   g.restore()
  }
 }
 let map=new T.CanvasTexture(a);map.wrapT=T.RepeatWrapping;uni('led',map)
}
function avenue(){
 ceiling();box(0,1.04,272,64,.23,170,0xe7c6ac,6);
 let canopy=(u,v,h=0)=>V((u-.5)*(39+18*pow(abs(v*2-1),6)),19+5.9*sin(PI*u)+2.2*cos(TAU*v)+h,201+112*v-4.8*cos(PI*2*u)*pow(v,10));
 grid(52,66,(u,v)=>canopy(u,v),blue,8);grid(52,66,(u,v)=>canopy(u,v,1),0x168bca,13);
 for(let side of [0,1]){
  grid(64,5,(u,v)=>canopy(u,side,v),0x0078bc,13);
  pipe(Array.from({length:42},(_,i)=>canopy(i/41,side,.6)),1.44,0x008fcd,13,54,14)
 }
 for(let s of [-1,1]){
  let wall=(u,v)=>V(s*(17.6+1.04*sin(12*v+u*22)+1.4*sin(42*u+v*4)+.44*cos(99*v+sin(u*32)*4)+1.8*sin(PI*2*v)),1+v*19+sin(u*32)*.86,198+112*u);
  grid(185,100,wall,(u,v)=>blend(0xb86a48,0xffcf9a,.54+.26*sin(95*v+4*sin(u*32))),5);
  box(s*26,9,254,16,16,111,0xd19167,5);
  for(let j=0;j<13;j++){
   let v=.08+j*.073;
   pipe(Array.from({length:85},(_,i)=>wall(i/84,v).add(V(-s*.39,0,0))),j%4===0?.28:.145,j%4===0?turq:0xffc897,2,154,6)
  }
  for(let j=0;j<10;j++){
   let z=205+j*10.7;
   orb(s*16.72,3.4,z,3.5,4.6,4.4,0x153949,1,14);box(s*13.35,3.89,z,.15,5.65,6.9,deep,1);
   for(let i=-2;i<=2;i++)box(s*13.19,3.69,z+i*1.45,.17,5.17,.108,gold,2);
   for(let i=0;i<5;i++){
    let x=s*(12.4+rand()*2.6);pipe([[s*14,1,z+4],[x,4,z+4.48],[x+s*2,7,z+4.8],[x,10+i,z+5.3]],t=>.62*(1.02-t*t),pick([0x15a098,0x55c558,0x6cbb40,0x12caba]),0,15)
   }
   for(let i=0;i<11;i++)orb(s*r(13.7,17),r(7.4,9),z+r(-3.4,3.4),r(.39,.85),r(.35,.92),r(.42,.93),pick([coral,gold,aqua,foam,0xf280b4]),2,7);
   antler(s*15,9.4,z,r(3,7),pick([0xfe824e,0xffb027,0xeb5290]));
   umbrella(s*11.1,z,2.48,j%2?turq:0xe76795);lamp(s*9.4,z+4.5)
  }
 }
 for(let i=0;i<166;i++){
  let x=r(-11,11);if(abs(x)<3.6)x+=Math.sign(x)*4;
  person(x,1.17,r(196,335),r(.72,1.16))
 }
 for(let i=0;i<8;i++)ring(0,1.15,321,3+i*2.3,3+i*2.3,.083,i%2?turq:gold);
 flush()
}
