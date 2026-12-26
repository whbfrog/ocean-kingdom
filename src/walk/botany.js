function plantAtlas(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const c=canvas.getContext('2d');
 function branch(x,y,a,len,w,order){
  let X=x+cos(a)*len,Y=y+sin(a)*len;
  c.strokeStyle='#515948';c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
  if(order>0){
   for(let j of [-1,1])branch(X,Y,a+j*r(.3,1.11),len*r(.54,.83),w*.68,order-1);
   if(order>2)branch(X,Y,a+r(-.44,.44),len*r(.52,.94),w*.69,order-1)
  }else{
   for(let j=0;j<12;j++){
    let t=r(0,TAU),s=r(2,26),l=r(6.5,19),v=floor(r(84,253));
    c.fillStyle='rgb('+v+','+v+','+v+')';c.beginPath();c.ellipse(X+s*cos(t),Y+s*sin(t),l,l*r(.293,.634),t,0,TAU);c.fill()
   }
  }
 }
 for(let j=0;j<8;j++)branch(256,256,j*2.4,62,5,4);
 let t=new T.CanvasTexture(canvas);t.anisotropy=4;U.leaves.value=t
}
const trees=[0x395934,0x678344,0x405f36,0x58793c,0x365336,0x485e28,0x588145,0x536c2a];
function branchCard(x,y,z,w,h,color,a,pitch){
 let dx=cos(a)*w,dz=sin(a)*w,ux=sin(a)*cos(pitch)*h,uz=-cos(a)*cos(pitch)*h,uy=sin(pitch)*h;
 quad(V(x-dx-ux,y-uy,z-dz-uz),V(x+dx-ux,y-uy,z+dz-uz),V(x+dx+ux,y+uy,z+dz+uz),V(x-dx+ux,y+uy,z-dz+uz),color,25)
}
function bush(x,y,z,radius,col=pick(trees),n=10){
 for(let i=0;i<n;i++){
  let a=i*2.4,s=r(.38,.75)*radius,b=r(.65,1.14);
  branchCard(x+s*cos(a),y+r(-.38,.68)*radius,z+s*sin(a),.77*radius,.77*radius,shade(col,b),a+PI*.5,r(.17,1.92))
 }
}
function tree(x,z,h=9){
 let col=pick(trees),w=r(.22,.41)*h;
 footing('tree',x,z,.57*h,-.35,.037*h,.017*h,0x614635,14,9);
 cyl(x,-.071,z,.061*h,.032*h,.57,0x503e2b,14,8);
 for(let i=0;i<7;i++){
  let a=2.4*i,p=circ(x,h*r(.61,.94),z,w*.66,w*.66,a);
  beam(V(x,h*.38,z),p,h*.021,0x5c4736,14,.066,5);
  bush(p.x,p.y,p.z,.56*w,shade(col,r(.81,1.25)),6)
 }
}
function palm(x,z,h=10,y=0){
 let ax=r(-.99,.99),az=r(-1.13,1.13);
 let stem=t=>V(x+ax*t*t,y+h*t-.36*(1-t)**3,z+az*t*t);
 if(film&&y===0)supportAudit.push(['palm',x,z,stem(0).y,h]);
 grid(lean?7:9,lean?15:24,(u,t)=>{
  let w=(.21+.21*exp(-t*22)+.016*sin(t*97)+.06*smooth((t-.88)*11))*h*.09;
  return stem(t).addScaledVector(V(cos(TAU*u),0,sin(TAU*u)),w)
 },(u,t)=>blend(0x625348,0xa4957a,cos(t*97)*.22+.55),14);
 for(let i=0;i<13;i++){
  let a=i*2.4+r(-.18,.18),dir=V(cos(a),0,sin(a)),side=V(-dir.z,0,dir.x),level=i/13,L=h*r(.33,.5),p=stem(1);
  let fn=t=>p.clone().addScaledVector(dir,t*L*(1-level*.49)).addScaledVector(up,L*t*(.38+level*1.31-1.07*t));
  let green=shade(pick([0x385e29,0x536829,0x597e31,0x476125,0x657938]),.82+level*.25);
  grid(1,7,(u,t)=>fn(t).addScaledVector(side,(u-.5)*(.042+.068*(1-t))),0x9a8e46);
  for(let j=1;j<=18;j++){
   let t=j*.049,Lw=pow(sin(PI*t),.61)*L;
   for(let sign of [-1,1]){
    let length=r(.145,.215)*Lw;
    const p0=fn(t),p1=fn(t+.044),e=fn(t+.08).addScaledVector(side,sign*length).addScaledVector(up,-length*r(.58,.98)),
      e2=e.clone().addScaledVector(dir,L*.026);
    let tint=shade(green,r(.72,1.23));if(!lean||j%3)quad(p0,p1,e2,e,tint,7)
   }
  }
 }
 for(let i=0;i<8;i++){let a=TAU*i/8;orb(x+ax+.3*cos(a),h+y-.23,z+az+.3*sin(a),.2,.29,.2,0x765c33,14,7)}
}
function spear(x,y,z,h,c){
 let a=r(0,TAU);
 grid(2,lean?3:6,(u,v)=>{let w=sin(PI*pow(v,.87))*h*.146*(u-.5),d=h*(.235*v+.45*v*v);return V(x+w*cos(a)-d*sin(a),y+h*(v+.23*sin(v*PI)-.19*abs(u-.5)*sin(v*PI)),z+w*sin(a)+d*cos(a))},(u,v)=>shade(c,.64+v*.52),7)
}
function plantBed(x,z,w,d,y=0){
 grid(44,1,(u,v)=>circ(x,y-.32+.479*v,z,w,d,TAU*u),0x9a7b60,18);
 disc(x,y+.17,z,w,d,0x493725,5,44);ring(x,y+.17,z,w,d,.169,0xb89d85,18);
 for(let i=0;i<22;i++){
  let a=i*2.4,p=circ(x,0,z,w*.73,d*.74,a);
  bush(p.x,y+.46,p.z,r(.41,.83),pick(trees),6);
  for(let j=0;j<6;j++)spear(p.x,y+.24,p.z,r(.32,1.05),pick(trees));
  if(i%3===0)for(let j=0;j<12;j++){
   let p2=circ(p.x,r(.58,1.08)+y,p.z,.34,.34,j*2.4);
   let bud=pick([0xe35741,0xff9b46,0xfc8778,0xfcbf64]);if(!lean||j%2)orb(p2.x,p2.y,p2.z,.072,.065,.077,bud,0,6)
  }
 }
}
function crag(x,y,z,w,h,d,color=0x817868,style=5,detail=1){
 let a=r(0,TAU),b=r(0,TAU),q=r(.06,.19);
 grid(detail===2?27:13,detail===2?15:7,(u,v)=>{
  let t=u*TAU,l=(v-.5)*PI,re=pow(max(.0001,cos(l)),.54);
  let t1=cos(t),t2=sin(t),f=1+q*(sin(t*4+a+v*2)*.47+cos(7*t+v*3+b)*.31+sin(12*t-8*v)*.23+sin(41*v+t1)*.33);
  return V(x+w*(Math.sign(t1)*pow(abs(t1),.76)*re*f+.09*v),y+h*(Math.sign(l)*pow(abs(sin(l)),.92)+.043*sin(t*6+v*5)*re+.078*t2*re),z+d*(Math.sign(t2)*pow(abs(t2),.76)*re*f+.055*sin(a)*v))
 },(u,v)=>shade(color,.81+.23*v+.05*sin(v*27)),style)
}
function lamp(x,z,y=0){
 lathe(x,y,z,[[.349,-.29],[.347,.032],[.285,.059],[.285,.14],[.206,.19],[.172,.32],[.15,.86],[.083,1],[.067,3.08],[.13,3.12],[.12,3.23]],0x304147,15,8);
 cyl(x,y+3.38,z,.216,.34,.57,0xf9e6b8,3,6);
 for(let i=0;i<6;i++)beam(circ(x,y+3.095,z,.222,.222,i*PI/3),circ(x,y+3.67,z,.34,.34,i*PI/3),.017,iron,15);
 lathe(x,y,z,[[.391,3.64],[.392,3.71],[.183,3.85],[.085,3.98],[.01,4.04]],0x304e4d,15,6);lights.push([x,y+3.47,z,1.1,0xfdd794])
}
function bench(x,z,a){
 local(x,0,z,a,()=>{
  for(let j=0;j<6;j++)box(0,.48,-.3+j*.108,2.08,.052,.091,0x805132,14);
  for(let j=0;j<4;j++)box(0,.64+.1*j,-.29,2.08,.08,.048,0x91664b,14);
  for(let j of [-.82,.82]){
   box(j,.106,0,.114,.704,.44,iron,15);box(j,.717,-.31,.081,.51,.092,iron,15)
  }
 })
}
function fence(a,b,y=0,w=1.1,c=0x5c5853){
 let d=a.distanceTo(b),n=Math.ceil(d/2.18);
 for(let i=0;i<=n;i++){
  let p=a.clone().lerp(b,i/n);cyl(p.x,y+w*.5,p.z,.042,.042,w,c,15,7);cyl(p.x,y-.102,p.z,.122,.102,.382,c,15,8)
 }
 for(let j of [.21,.4,.59,.78,1])beam(a.clone().setY(y+w*j),b.clone().setY(y+w*j),j===1?.064:.016,j===1?0x92674d:c,j===1?14:15)
}
function mountainRange(){
 for(let i=0;i<3;i++){
  grid(424,28,(u,v)=>{
   let a=u*TAU,R=(420+i*198)*(.76+.85*v),x=cos(a)*R,z=sin(a)*R;
   let h=(97+21*sin(a*4+i)+13*sin(a*9+i*5)+10*cos(a*14)+6*cos(a*26))*(1+i*.16);
   return V(x,-16+h*bell((v-.49)*4.31)*(.95+.11*sin(x*.017+z*.024)+.031*sin(x*.114-z*.039))+r(-2.3,2.4),z)
  },(u,v,p)=>blend(0x19382c,0x77994a,sat(p.y/216+r(-.072,.097))),10);
  flush()
 }
}
