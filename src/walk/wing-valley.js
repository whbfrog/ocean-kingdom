// Distant hills and waterfront, kept in the same world as the promenade.
function wingValley(){
 const before=seed;seed=241593;
 // The lift looks straight down on the backs of the aquarium buildings.
 // Keep the parapets, expansion joints, extraction fans and lanterns in
 // the same local axes and at the actual roof height of each gallery.
 if(!seatLink)for(const g of halls){
  if(g.id!=='manatee'&&g.id!=='care')continue;
  let {w,d,l}=g,b=d+l;
  local(g.x,0,g.z,g.a,()=>{
   let rim=0xa6ada6,flashing=0x849493;
   box(0,10.405,-b/2,w+.9,.14,b+1.29,0x778682,57);
   for(let i=0;i<=28;i++)box(w*(i/28-.5),10.501,-b/2,.082,.098,b+1.34,flashing,57);
   for(let s of [-1,1]){
    box((w/2+.433)*s,10.59,-b/2,.241,.64,b+1.39,rim,57);
    box(0,10.61,-b/2+(b/2+.509)*s,w+1.012,.54,.243,rim,57);
    for(let i=0;i<4;i++){
     let f=-b*(.217+i*.152);
     box(s*.232*w,10.66,f,5.21,.48,3.45,0x455651,57);
     box(s*.232*w,10.927,f,4.95,.095,3.11,0x6f9a9e,56);
     for(let j of [-1,0,1])box(s*.232*w+1.21*j,11.013,f,.091,.128,3.22,0xc2cec3,57)
    }
   }
   for(let k=-3;k<=3;k++){
    let x=k*w*.117;
    box(x,10.984,-b+3.86,3.042,1.28,2.736,0xb4b6a9,57);
    cyl(x,11.648,-b+3.86,1.153,1.144,.132,0x475650,57,13);
    cyl(x,11.735,-b+3.86,.291,.326,.093,0x9daca7,57,8);
    for(let j=-2;j<=2;j++)box(x,11.762,-b+3.86+j*.338,2.04,.056,.058,0x909c91,57);
    box(x,6.16,-b-.363,w*.103,2.234,.108,0x3f5156,57);
    for(let i=0;i<5;i++)box(x,5.24+i*.414,-b-.505,w*.108,.108,.338,0x819088,57)
   }
   for(let k=-4;k<=4;k++){
    let x=k*w*.121;
    box(x,4.923,-b-.4,.428,10.109,.436,0xa99d7f,18);
    if(k%2===0)cyl(x+.392,4.979,-b-.55,.098,.098,10.61,0x788d82,57,7)
   }
   for(let h of [2.383,8.491,9.977])box(0,h,-b-.515,w+.57,.297,.561,0x9e9e8c,57)
  });
  flush()
 }
 for(let j=0;j<5;j++){
  let z=213+j*32;
  grid(92,11,(u,v)=>{
   let x=125+u*349,real=z+v*59;
   let mask=smooth((x-136)/110);
   let h=(15+3.6*j+6.1*sin(j*2.5+x*.056)+5.2*cos(x*.11))*mask;
   return V(x,-1.2+sin(v*PI)*(h+r(-2,3)),real+5*cos(x*.079))
  },(u,v,p)=>blend(0x193623,0x658443,r(0,.4)+sat(p.y/68)),10)
 }
 for(let i=0;i<150;i++){
  let x=251+i%30*5.35,z=110+floor(i/30)*15;
  const y=sin(i*.36)*4+7.2;
  grid(7,6,(u,v)=>V(x+cos(u*TAU)*sin(PI*v)*r(5,10),mix(-.7,y,v)+sin(v*PI)*r(1,4),z+sin(TAU*u)*sin(PI*v)*r(7,13)),shade(pick(trees),.65),10)
 }
 for(let x=-180;x<384;x+=7){
  let z=185+54*cos(.08*x),distance=hu(x,z);
  if(distance<205||x<139&&z<283)continue;
  const h=r(12,34);
  for(let a=0;a<4;a++)branchCard(x,h*.369-.52,z,h*.54,h*.59,pick(trees),a*2.4,r(.82,2.3))
 }
 for(let i=0;i<67;i++){
  let angle=r(-1.31,2.98),R=r(288,409);
  let x=cos(angle)*R,z=sin(angle)*R;
  if(x>184&&z>-157&&z<130||z>204&&abs(x)<137)continue;
  let w=r(11,27),d=r(8,21),h=r(14,49);
  if(z>212&&x>130)h*=1.4;
  box(x,h*.5-1,z,w,h+1.8,d,pick([0xc9c9bc,0xd3c6af,0x9cabb2,0xaab4b1,0xd0b793]),58);
  box(x,h,z,w+1.21,.73,d+.7,0xcecabb,57);
  box(x,h+1.02,z,w*.6,2.34,d*.44,0x878885,18)
 }
 // Resort towers have projecting balconies, a curved blue-glass crown and shaded window bands.
 for(let k=0;k<3;k++){
  let x=186-k*18,z=291+k*6,h=61+8*sin(k*.91);
  box(x,h*.5-.3,z,16,h+1,29,0x7e99a8,58);
  for(let i=0;i<19;i++){
   box(x,h*i/19+1,z,17.84,.51,30.33,0xd2bfa5,18);
   if(i%4===0)box(x,h*i/19+1.6,z-14.93,18.06,.71,1.14,0x407c89,56)
  }
  for(let i of [-1,1])box(x+i*7.11,h*.51,z-14.65,.88,h*1.043,1.35,0xe2d0ac,18);
  box(x,h+1.79,z,15,4.02,28,0x29728c,1);
  box(x,h+4.05,z,18.36,.68,32,0xb9c1bf,57)
 }
 flush();
 // Peripheral canopy. Far vegetation fades into the procedurally textured terrain.
 for(let tile=0;tile<18;tile++){
  let cx=109+(tile%6)*66,cz=103+floor(tile/6)*56;
  for(let j=0;j<106;j++){
   let x=cx+r(-2,65),z=cz+r(-2,56);
   if(x<217&&z<172||x<139&&z>196)continue;
   const h=r(7,24),w=r(.37,.65)*h;
   const c=pick(trees);
   for(let side=0;side<4;side++)branchCard(x,h*.396-.51,z,w,.62*h,c,side*2.4,r(.85,1.92))
  }
 }
 for(let j=0;j<490;j++){
  let x=r(241,407),z=r(-224,121);
  if(x<346&&z>-156&&z<101||x<307&&z>101||x<321&&z> -183)continue;
  let h=r(11,27),w=.45*h;
  for(let id=0;id<5;id++)branchCard(x,h*.359-.51,z,w,h*.56,pick(trees),id*2.4,r(.79,2.19))
 }
 flush();
 // Low weathered retaining walls, a paved overlook and mineral outcrops under the horseshoe.
 for(let i=0;i<58;i++){
  let angle=i*TAU/58;
  let p=circ(143,0,-28,17,12,angle);
  if(!clearanceWing(p.x,p.z,6.1,0,3.2)||passable(p.x,p.z)||abs(p.x-p.z-206)<17)continue;
  stone(p.x,.23,p.z,r(1.54,3.25),r(.74,2.5),r(1.42,3.26),pick([0x8b7e63,0x76614d,0x766e5d]));
  if(i%2===0)bush(p.x,.78,p.z,r(1.3,2.99))
 }
 for(let i=0;i<32;i++){
  let x=r(108,222),z=r(-83,89);
  if(x<151&&z>20||!clearanceWing(x,z,5.4,-.4,2.8)||passable(x,z)||abs(x-z-206)<19||hu(x-183,(z-20)*.5)<14)continue;
  for(let j=0;j<4;j++){
   const a=x+r(-2,2),b=z+r(-2,2);
   stone(a,.3,b,1.92,1.21,1.61,0x8e785e);
   bush(a,1.51,b,1.54)
  }
 }
 for(let j=0;j<40;j++){
  let a=r(.15,6.28),x=276+21.4*cos(a),z=-47+12.6*sin(a);
  if(clearanceWing(x,z,8,0,13))tree(x,z,r(6,12))
 }
 seed=before;flush()
}
// Exterior silhouettes only for direct seat links on low-memory devices.
// Walking in from the full park always uses the actual adjoining buildings.
function wingBackdrop(){
 plantAtlas();
 box(0,-1.326,0,1198,1.34,1085,0x576535,7);
 let border=Array.from({length:160},(_,i)=>bank(i/160,-11.52));
 const g=new T.Shape([[-548,486],[548,486],[548,-448],[-548,-448]].map(([x,z])=>new T.Vector2(x,z)));
 g.holes.push(new T.Path(border.map(p=>new T.Vector2(p.x,-p.z))));
 place(new T.ShapeGeometry(g).rotateX(-PI/2),0,-.127,0,1,1,1,0x51622c,7);
 mountainRange();lake();
 for(let [w,ps] of boulevards){
  for(let i=1;i<ps.length;i++){
   let [x,z]=ps[i-1],[X,Z]=ps[i],dist=hu(X-x,Z-z);
   if(dist<.1)continue;
   local((X+x)/2,0,(Z+z)/2,atan2(X-x,Z-z),()=>box(0,-.064,0,w,.097,dist+3.8,0xc8ad88,6))
  }
 }
 for(let g of halls){
  let h=g.kind==='stage'?13:g.id==='shark'?16:8.1;
  local(g.x,0,g.z,g.a,()=>{
   box(0,h/2-.23,-(g.d+g.l)/2,g.w,h+.36,g.d+g.l,g.a>0?0xd5dfe2:0xbda177,18);
   orb(0,h,-(g.d+g.l)/2,g.w*.535,h*.37,(g.d+g.l)*.53,0x69959c,2,18);
   for(let k=-4;k<=4;k++)box(k*g.w*.102,h*.514,.25,g.w*.08,h*.488,.882,0x21617a,1)
  })
 }
 for(let i=0;i<520;i++){
  let x=r(-233,221),z=r(-241,295);
  if((abs(x)<95&&abs(z)<142)||(x>109&&z<109&&z>-160)||passable(x,z))continue;
  let h=r(6,19);cyl(x,h*.34-.32,z,.242,.15,h*.77,0x4f4639,14,5);
  for(let j=0;j<6;j++)branchCard(x,h*.75,z,h*.43,h*.51,pick(trees),j*2.4,r(.63,1.97))
 }
 flush();coaster();uni('pix',innerHeight)
}
