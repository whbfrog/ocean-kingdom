// Visitors provide a human scale reference at the ends of the viewing windows.
function guest(walk,backpack=false){
 const skin=pick([0xc68b61,0xdaae8a,0xc69876,0xd1a483]),hair=pick([0x282426,0x17171b,0x211c1b,0x54402f]),cloth=pick([0xe9dfcd,0x93a7b2,0x638682,0xc48e72,0xe0b98d,0x324653,0xb2b6b0,0x4a565f]),jeans=pick([0x333643,0x384554,0x676157,0x414144]);
 const tee=rand()>.6,cap=rand()>.46;
 for(let s of [-1,1]){
  let k=walk?s>0?34:35:0;
  let a=s*.096,shoes=0xe6e0cf;
  lathe(a,0,0,[[.053,.097,.059],[.064,.238,.074],[.075,.364,.079],[.07,.48,.079],[.09,.674,.091],[.094,.84,.105],[.091,.929,.117]],jeans,k,9);
  orb(a,.087,-.034,.069,.064,.128,0x363a3d,k,9);
  orb(a,.039,-.039,.072,.026,.132,shoes,k,9);
  beam(V(s*.177,1.351,0),V(s*.228,1.109,.013),.072,cloth,k,.061,9);
  beam(V(s*.228,1.115,.014),V(s*.234,.876,-.04),.051,skin,k,.034,9);
  orb(s*.235,.825,-.042,.036,.074,.038,skin,k,10);
  if(backpack)pipe([[.137*s,1.039,.126],[.119*s,1.206,-.117],[.131*s,1.438,-.03],[.114*s,1.362,.179]],.022,0x383b41,0,9,5)
 }
 lathe(0,0,0,[[.066,.783,.081],[.171,.828,.121],[.182,.921,.14],[.154,1.076,.127],[.178,1.274,.126],[.191,1.347,.112],[.148,1.404,.094],[.081,1.422,.073]],cloth,0,16);
 cyl(0,1.456,0,.069,.054,.168,skin,0,11);
 orb(0,1.595,-.004,.102,.138,.112,skin,0,15);
 for(let s of [-1,1])orb(.099*s,1.57,0,.019,.032,.017,skin,0,8);
 orb(0,1.594,.027,.108,.137,.11,hair,0,14);orb(0,1.672,-.015,.109,.073,.119,hair,0,15);
 if(tee)orb(0,1.51,.093,.109,.179,.078,hair,0,13);
 if(cap){
  let c=pick([0xd9cfae,0x35434d,0x37415a]);
  orb(0,1.694,.003,.119,.079,.131,c,0,15);
  orb(0,1.655,-.065,.126,.017,.167,c,0,14)
 }
 if(backpack){
  orb(0,1.137,.147,.164,.241,.109,0x36353a,0,14);
  orb(0,1.069,.217,.126,.116,.059,0x4d4944,0,14);
  box(0,1.107,.275,.131,.009,.009,0xb7b4a5,15)
 }
}
function sightseers(){
 const crowd=[];
 function placeGuest(parent,x,z,yaw,s,walk,color,inside=false){
  let p=new T.Group();
  batch(p,()=>guest(walk,rand()>.54),color);
  contact(p,0,inside?.011:-.002,.03,.469,.375);
  parent.add(p);p.scale.setScalar(s);p.position.set(x,.0,z);p.rotation.y=yaw;
  return p
 }
 for(let [i,x] of [-4.64,-3.87,5.14,5.88,-2.25,3.62,2.85,-5.93,-5.16].entries()){
  let z=[285,285.71,252,252.49,231,225,224,203,204.2][i],s=[.974,.92,.92,.715,1.03,.96,.96,.75,.97][i];
  let p=placeGuest(land,x,z,0,s,true,mat);
  crowd.push((t,visible)=>{
   p.position.z=200+((z-200-t*1.02)%96+96)%96;
   let d=p.position.distanceTo(cam.position);
   p.visible=visible&&d>4.2&&d<88
  })
 }
 for(let [x,z,a] of [[-8.44,122.3,.017],[-9.13,122.1,.29],[17.34,121.6,.072],[18.08,121.6,-.16],[-10.49,-146.7,.44],[-11.24,-146,.34],[65.44,95.7,-1.31],[-80.86,-28.42,1.58]]){
  if(!passable(x,z))continue;
  let p=placeGuest(land,x,z,a,r(.86,1.04),false,mat);
  crowd.push((t,visible)=>{let d=p.position.distanceTo(cam.position);p.visible=visible&&d>3.23&&d<86})
 }
 for(let g of halls){
  if(g.type>=4)continue;
  for(let j=0;j<(g===shark?5:2);j++){
   let s=j%3===0?.76:r(.912,1.043),x=(g.w*.36-.76*j)*(j<2?-1:1),z=-g.d+r(1.61,2.34);
   let p=placeGuest(g.root,x,z,x>0?.41:-.34,s,false,g.m,true);
   g.frames.push(()=>{
    let [a,b]=g.from(cam.position.x,cam.position.z);p.visible=hu(a-x,b-z)>2.46
   })
  }
 }
 return crowd
}
