// All structural footings cross both the turf (-.127) and the shallow paving.
let coasterView;
const supportAudit=[];
function footing(kind,x,z,top,bottom,wide,upper,col,style=18,n=12){
 const lo=V(x,bottom,z).applyMatrix4(W),hi=V(x,top,z).applyMatrix4(W);
 if(film)supportAudit.push([kind,lo.x,lo.z,lo.y,hi.y]);
 cyl(x,(top+bottom)*.5,z,wide,upper,top-bottom,col,style,n)
}
function anchoredJets(x,z,r){
 ring(x,.02,z,r,r,.175,steel,0,80);
 for(let j=0;j<18;j++){
  let p=circ(x,0,z,r,r,j*TAU/18);footing('jet',p.x,p.z,.04,-.91,.18,.121,steel,15,7)
 }
}
function coaster(){
 const route=spline([[183,6,-87],[173,7,-65],[167,30,-23],[159,57,22],[151,60,34],[136,53,43],[120,16,34],[110,6,20],[98,12,-2],[94,31,-26],[85,34,-38],[80,25,-54],[86,9,-69],[106,6,-88],[122,15,-114],[135,26,-117],[145,21,-104],[143,7,-77],[126,9,-61],[106,11,-52],[94,14,-36],[103,9,-14],[126,7,1],[141,19,2],[151,24,-13],[151,17,-32],[136,10,-39],[120,15,-32],[119,28,-15],[134,30,-5],[152,22,-15],[167,10,-45],[194,7,-69],[206,6,-104],[186,6,-138],[143,6,-157],[117,6,-139],[127,6,-114],[155,6,-94]],true);
 let len=route.getLength(),n=660,green=0x69c428;
 function axis(t){
  let u=(t%1+1)%1,p=route.getPointAt(u),d=route.getTangentAt(u),s=up.clone().cross(d).normalize();
  let bend=route.getTangentAt((u+.009)%1).sub(route.getTangentAt((u+.991)%1)).dot(s);
  let bank=-Math.atan(2.3*bend)+TAU*(smooth((u-.24)/.058)+smooth((u-.545)/.072));
  s.applyAxisAngle(d,bank);let b=d.clone().cross(s);return {p,d,s,b,q:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(s,b,d))}
 }
 coasterView=axis;
 let pt=(t,x,y)=>{let {p,s,b}=axis(t);return p.addScaledVector(s,x).addScaledVector(b,y)};
 for(let i of [-1,0,1]){
  pipe(Array.from({length:n},(_,j)=>pt(j/n,i*.88,i?.42:-.25)),i?.121:.345,i?0xa8ed61:green,2,n,7,true)
 }
 for(let i=0;i<555;i++){
  let t=i/555,{p,q}=axis(t);box(p.x,p.y,p.z,1.94,.64,.17,green,0,q)
 }
 for(let i=0;i<51;i++){
  let t=i/51,{p,s,d}=axis(t);if(p.y<6)continue;
  for(let j of p.y>27?[-1,1]:[0]){
   let a=p.clone().addScaledVector(s,j*min(11,p.y*.22));a.y=.48;
   beam(a,p,.52,0xffe4b4,0,.394,9);footing('coaster',a.x,a.z,1.12,-.46,1.012,.777,0xb7ada0);
   footing('plinth',a.x,a.z,.115,-.43,1.32,1.26,0x837a70);
   cyl(a.x,1.16,a.z,.76,.73,.103,0x757974,15,14);
   for(let k=0;k<6;k++){let b=circ(a.x,1.247,a.z,.657,.657,k*TAU/6);cyl(b.x,b.y,b.z,.046,.046,.089,0x605e55,15,6)}
  }
 }
 // Train bogies orient to the moving bank of the wing coaster.
 for(let j=0;j<7;j++)animated(0,0,0,()=>{
  box(0,.96,0,5.7,.28,1.41,0xec4230);box(0,1.25,0,1.44,.46,1.27,gold);
  for(let s of [-1,1]){
   for(let i=0;i<7;i++){
    let x=s*(1+i*.42);orb(x,.91-i*.043,-i*.055,.42,.25,1.34-i*.078,i<2?gold:i<5?coral:0x15549c,2,8)
   }
   for(let k of [1.84,2.64]){
    box(s*k,1.36,-.36,.69,1.37,.31,deep);orb(s*k,1.71,.01,.32,.49,.31,gold);orb(s*k,2.18,0,.217,.24,.22,0x69321c)
   }
  }
 },(g,t)=>{let {p,q}=axis(.128+(t-13)*.024-j*2.49/len);g.position.copy(p);g.quaternion.copy(q)});
 for(let i=0;i<2;i++){
  let x=131+i*21,z=11+i*7,h=36+i*13;
  for(let j=-1;j<=1;j++){
   if(j===0)footing('tower',x,z,1.19,-.43,2.67,1.67,0x80888b);
   beam(V(x,.12,z),V(x+4.2*j,h,z+abs(j)*2),1.1,0x189863,0,.78);
   for(let f=0;f<8;f++)orb(x+4.2*j+cos(f*2.4)*1.5,h+sin(f*2.4)*1.5,z+abs(j)*2,1.18,1.56,1.1,pick([gold,coral,turq]),2)
  }
  animated(x,1,z,()=>{cyl(0,0,0,4.8,4.8,1.24,coral,2,16);ring(0,1,0,4.2,4.2,.55,gold,2)},(g,t)=>{g.position.y=4+(h-9)*(.5+.5*sin(t*1.07+i))**.68})
 }
 for(let j=0;j<4;j++){
  let x=119+j*6,z=-72+r(-6,6);footing('trunk',x,z,18,-.49,5,2,0x94542a,5,8);
  for(let k=0;k<8;k++){
   let p=circ(x,r(10,22),z,7,7,k*2.4);
   beam(V(x,11,z),p,1.4,ochre,5,.34);stone(p.x,p.y,p.z,3,2.5,3,pick(trees),7)
  }
 }
 flush()}
function pool(x,z,rx,rz){
 grid(96,1,(u,v)=>circ(x,mix(-.63,1.24,v),z,rx+2,rz+2,TAU*u),0x877f72,18);
 ring(x,.97,z,rx+2,rz+2,.241,0xc4ad90,18,96);
 disc(x,1.24,z,rx+2,rz+2,foam,6);disc(x,1.31,z,rx,rz,0x2598b4,9);ring(x,1.44,z,rx,rz,.31,0xa6d7cf);
 for(let j=0;j<52;j++){let p=circ(x,0,z,rx+1,rz+1,j*2.4);if(j%6===0)stone(p.x,1.75,p.z,2,1.37,2,0xb39a84)}
}
function peak(x,z,h,w,snow=true){
 let m=68,n=33,steps=Array.from({length:n+1},(_,i)=>.3+.7*rand()),a=rand()*3;
 let fn=(u,v,i,j)=>{
  let t=u*TAU,d=w*pow(max(0,1-v),.72)*(.75+.12*sin(6*t+v*3)+.09*sin(15*t-v*3)+.058*cos(30*t)+.2*steps[j]);
  return V(x+cos(t)*d+4*v*cos(a),mix(-.66,1+sin(8*t+v*8)*1.22+cos(t*4)*1.46,smooth(v*9))+h*v,z+sin(t)*d+v*2.7)
 };
 grid(m,n,fn,(u,v,p)=>snow?blend(0x4a4f59,ice,sat((v-.54+sin(68*u)*.06)*5+steps[Math.round(v*n)]*.58)):blend(0x814631,0xe39a65,r(.15,.87)),5);
 for(let j=1;j<11;j++){
  let v=j*.084;
  for(let k=0;k<4;k++){
   let u=r(0,.99),p=fn(u,v,0,Math.round(v*n)),l=w*r(.079,.192);
   stone(p.x,p.y,p.z,l,r(1.1,2.83),l,snow?0x676670:0xb46b48);
   if(snow){
    orb(p.x,p.y+1.5,p.z,l*1.1,.82,l*1.12,ice,0,9);
    for(let i=0;i<8;i++){
     let a=i*2.4,q=circ(p.x,0,p.z,l,l,a),h=r(1,4.8);cyl(q.x,p.y+1.5-h*.5,q.z,.039,.37,h,0xcaf2ff,0,6)
    }
   }
  }
 }
}
function flume(x,z,snow){
 let col=snow?0xa2c3ce:turq;
 pool(x,z+18,33,29);
 let tr=spline([[x,4,z-42],[x,27,z-23],[x,29,z-16],[x,23,z-8],[x,5,z+8],[x,1.97,z+15],[x,1.74,z+38],[x+6,1.74,z+42],[x+18,1.74,z+34],[x+18,1.74,z-16],[x+13,2.1,z-43],[x+5,2.35,z-46]],true);
 let f=tr.computeFrenetFrames(290,true);
 let side=(t,d)=>{let p=tr.getPointAt(t),b=tr.getTangentAt(t);return p.addScaledVector(up.clone().cross(b).normalize(),d)};
 grid(290,2,(u,v)=>side(u,4.25*(v-.5)),0x41bad3,9);
 for(let s of [-1,1])pipe(Array.from({length:260},(_,j)=>side(j/260,s*2.1)),.28,col,2,330,7,true);
 for(let i=0;i<66;i++){
  let p=tr.getPointAt(i/66);if(p.y>3){
   footing('flume',p.x,p.z,p.y+.03,-.43,.385,.385,steel,15,9);
   cyl(p.x,p.y-.12,p.z,.544,.691,.249,steel,15,10)
  }
 }
 for(let s of [-1,1]){
  peak(x+s*(snow?16:13),z-10,snow?(s<0?45:37):27,14,snow);
  if(!snow)for(let j=0;j<2;j++)pipe([[x+s*(6+4*j),25,z],[x+s*(6.3+j*4),20,z+3],[x+s*(5.7+4*j),12,z+4.46],[x+s*(5.3+4*j),6+j*3,z+3.78]],t=>1.34*(1-t*.94),foam,0,18,12)
 }
 if(snow){
  peak(x,z-23,54,20);peak(x-22,z-23,32,17);
  orb(x,22.8,z-9,5,6,4.5,0x12202c);for(let i=0;i<33;i++){let a=PI*i/32;stone(x+6*cos(a),22.4+6*sin(a),z-7,1.68,2.13,1.39,pick([ice,0x677584]))}
 }
 let root=0,low=999;for(let i=0;i<500;i++){let p=tr.getPointAt(i/500),l=p.distanceTo(V(x,2,z+14));if(l<low){low=l;root=i/500}}
 let time=snow?22.68:11;
 animated(0,0,0,()=>{
  box(0,.48,0,3.48,1,6,0xff6517,2);
  for(let i=-2;i<=2;i++){box(0,1.01,i,3.24,.91,.2,steel);for(let j=-1;j<=1;j++)orb(j,1.68,i+.23,.26,.34,.25,0x63452f)}
  for(let s of [-1,1])box(1.67*s,1.23,0,.2,.67,5.99,gold)
 },(g,t)=>{let u=(root+(t-time)*.079%1+3)%1;g.position.copy(tr.getPointAt(u));g.lookAt(g.position.clone().add(tr.getTangentAt(u)))});
 for(let j of [-1,1]){
  let g=animated(x,1.54,z+14,()=>{
   for(let i=0;i<90;i++){
    let k=rand(),p=V(j*(1+8*k+rand()*3),sin(k*2.2)*r(2,8),r(-3,4)+k*4);place(ico,p.x,p.y,p.z,.06+rand()*.14,.08+r(.1,.23),r(.09,.19),pick([ice,foam,0x98e2ff]),2)
   }
  },(o,t)=>{let u=((t-time+.19)%(1/.079)+12.65823)%12.65823;o.visible=u<1.75;o.scale.set(.26+u,.1+max(0,sin(u*PI/1.75)),.6+u*.43);o.position.z=z+14+u*11})
 }
}
function lodge(x,z,size,color=0xb78045){
 local(x,.32,z,r(-.53,.53),()=>{
  footing('hut',0,0,.046,-.97,7.66,7.47,0x8e7e68,18,9);
  footing('step',0,0,-.162,-.92,7.98,7.93,0xbbad95,18,9);
  cyl(0,.155,0,7.23,7.23,.257,0x644b35,14,9);
  cyl(0,3.2,0,7,7,6.5,0xd9ad72,5,9);
  for(let i=0;i<9;i++)local(0,0,0,TAU*i/9,()=>{
   box(0,3,6.77,3.2,4.84,.3,glass,1);box(0,3,7,.14,5,.21,wood);box(0,4.3,7,3.7,.16,.21,wood);box(2.36,3,6.7,.32,6.3,.31,wood)
  });
  for(let i=0;i<4;i++)cyl(0,7.4+i*1.39,0,9-i*1.87,6.4-i*1.87,1.93,shade(color,1-i*.034),5,9);
  ring(0,6.43,0,8.86,8.86,.114,gold,3,9);cyl(0,13.7,0,.35,.09,3.67,wood);
  orb(0,15.3,0,.49,.56,.49,gold,3)
 },size)
}
function castle(){
 local(88,.041,240,-1.98,()=>{
  footing('castle',0,0,.188,-.71,38.29,38.1,0x817a75,18,48);
  cyl(0,8,0,33,33,16,0x5cbfe1,0,44);orb(0,16,0,33.4,8.37,33.4,0x7edef8,13,42);
  for(let i=-3;i<=3;i++){
   let a=i*.435,x=sin(a)*32,z=cos(a)*32,h=27-abs(i)*2+4*cos(i*3);
   cyl(x,h/2,z,5.45,5.29,h,0xffdb88,0,9);
   for(let j=0;j<9;j++)local(x,0,z,TAU*(j+.5)/9,()=>{
    box(0,h*.54,5.11,3.2,h*.68,.15,i%2?0x8088da:0x18b9d4,13);box(1.71,h*.52,5.2,.27,h*.75,.29,gold,2);
    for(let t=0;t<5;t++)orb(1.08*sin(t*4),h*.28+t*2.65,5.26,.38,.4,.43,foam,2,7)
   });
   for(let j=0;j<3;j++)cyl(x,h-2+j,z,5.7+j*.31,5.96+j*.31,1,j===1?gold:blue,2,9);
   lathe(x,h+1,z,[[5.6,0],[3.1,2],[4,4],[3.4,6],[1.46,8],[.34,11]],i%2?0xf46088:turq,13,18);
   ring(x,h+5,z,4,4,.36,gold,3,18);orb(x,h+12,z,.92,.98,.92,gold,3)
  }
  box(0,4,37,22,8,6,deep,1);box(0,8,37,28,1,8,gold,2);
  for(let j=-2;j<=2;j++){
   box(4*j,3.18,40.15,3.46,6.15,.28,glass,1);box(4*j,3,40.33,.1,5.76,.14,gold,2);
   for(let s of [-1,1])cyl(j*4+s*1.88,3.81,40.55,.158,.169,7.62,0xffcc62,2,8);
   pipe(Array.from({length:13},(_,k)=>[4*j+1.89*cos(k*PI/12),5.45+1.83*sin(k*PI/12),40.61]),.115,0x96e7ea,2,15)
  }
  for(let s of [-1,1]){
   for(let j=0;j<5;j++)cyl(12*s,.8+1.6*j,39,1.54-j*.086,1.43-j*.08,1.64,j%2?turq:blue,13,16);
   lathe(12*s,8.46,39,[[1.46,0],[2,2],[2.8,3],[1.33,3.24],[.82,5],[.15,7]],0xf27490,2,12);
   ring(12*s,11.45,39,2.7,2.7,.24,gold,3);
   orb(12*s,15.74,39,.56,.61,.56,gold,3)
  }
 })
}
function carousel(x,z){
 footing('carousel',x,z,1.17,-.61,12.36,12.11,0x745941,14,36);
 for(let k=0;k<4;k++)footing('carousel-step',x,z,.133+k*.26,-.53,14.13-k*.521,14.1-k*.521,k%2?0xcbb084:0x947454,18,36);
 cyl(x,1.49,z,12,12,.72,0xc63456,2,24);
 animated(x,1.8,z,()=>{
  cyl(0,5,0,2,1,10,0xf27843,2);
  for(let j=0;j<16;j++){
   let a=TAU*j/16;
   grid(5,7,(u,v)=>circ(0,9-3.67*sqrt(v)+sin(u*PI)*.44,0,v*12,v*12,a+u*TAU/16),j%2?gold:0xff7393,2);
   local(0,0,0,a,()=>{cyl(9,3,0,.115,.115,6,gold);orb(9,2.1,0,.86,.83,1.8,0x3ec9df,13);orb(9,2.42,1.78,.22,.3,.28,foam,3);orb(9,2.1,-1.57,.3,1.08,.7,coral,2)})
  }
  ring(0,5.51,0,12,12,.4,foam,3);orb(0,10,0,1.5,1.8,1.5,gold,3)
 },(o,t)=>o.rotation.y=t*.39)
}
