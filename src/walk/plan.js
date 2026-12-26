const DEG=PI/180;
const leg=(x,z)=>[x,z],clamp=(v,a,b)=>min(b,max(a,v)),hu=Math.hypot;
const loop=spline([[0,0,132],[37,0,125],[71,0,103],[86,0,63],[92,0,22],[92,0,-22],[80,0,-72],[63,0,-115],[34,0,-138],[0,0,-143],[-39,0,-136],[-73,0,-103],[-88,0,-65],[-92,0,-20],[-92,0,25],[-86,0,63],[-72,0,102],[-41,0,125]],true);
function bank(t,s=0,y=0){
 let p=loop.getPointAt((t+1)%1),a=loop.getTangentAt((t+1)%1);
 return V(p.x-s*a.z,y,p.z+s*a.x)
}
const ringPath=Array.from({length:190},(_,j)=>{let p=bank(j/190);return [p.x,p.z]});
const halls=[];
// id, title, area, animal, what the visitor can observe, entrance, facing, width, window depth, habitat depth, height and light profile.
function addSite(id,name,zone,animal,description,x,z,yaw,w,d,l,h,type,kind,icon,approach=[]){
 let a=yaw*DEG,c=cos(a),s=sin(a);
 let to=(X,Z)=>[x+c*X+s*Z,z-s*X+c*Z],from=(X,Z)=>[c*(X-x)-s*(Z-z),s*(X-x)+c*(Z-z)];
 let site={id,name,zone,animal,description,x,z,a,w,d,l,h,type,kind,icon,to,from,
  gate:to(0,id==='shark'?28.6:14),view:to(0,-d+(id==='shark'?8.6:kind==='stage'?6.4:kind==='touch'||id==='dolphin'||id==='bird'?1.48:id==='otter'?2.14:3.6)),
  approach:approach.concat([to(0,6),to(0,-.75)])};
 halls.push(site);return site
}
const home={id:'entry',name:'海洋大街',zone:'入口',animal:'水母天幕',description:'从天幕下向前，绕过中央花园到达湖畔。面向湖面时，右侧通往海豚湾，左侧通往海象山。',x:0,z:321,a:0,gate:[0,321],view:[0,321],icon:'home'};
const shark=addSite('shark','鲸鲨馆','海洋奇观','鲸鲨 · 蝠鲼','鲸鲨是鱼类，用鳃呼吸。看宽阔的嘴和背上的白色斑点，尾鳍左右摆动。像扇动双翼一样游过的是蝠鲼，它用宽大的胸鳍推进。',0,-168,0,51,34,23,8.3,1,'deep','shark',[[0,-143]]);
addSite('manatee','海牛馆','雨林飞翔','西非海牛 · 淡水鱼','海牛是水生哺乳动物，主要以水生植物为食。留意它圆扁的桨状尾巴，上下摆动是它向前游动的主要动力。',112,47,-90,37,12,14,6,2,'fresh','manatee',[[89,47]]);
addSite('dolphin','海豚岛','海豚湾','宽吻海豚','海豚是用肺呼吸的哺乳动物。看它们怎样靠上下摆动的尾鳍游向水面，再用头顶的呼吸孔换气。',70,145,-90,30,11,19,5.8,4,'lagoon','dolphin',[[35,126],[53,144]]);
addSite('care','海豚保育中心','海豚湾','海豚母子','幼豚出生后要到水面换气。游在母豚身侧的幼豚可以利用母豚游动形成的水流，节省自己的体力。',106,91,-90,31,10,14,5.25,1.2,'lagoon','dolphin',[[78,91]]);
addSite('dshow','海豚剧场','海豚湾','海豚群游','海豚借助尾柄和尾鳍提供的推力跃出水面。仔细看落水前的姿势，胸鳍有助于调整方向。',146,134,-90,62,16,38,16,4,'stage','show',[[78,91],[90,116],[133,116],[138,134]]);
addSite('beluga','白鲸馆','极地探险','白鲸','白鲸头顶圆鼓鼓的部分称为额隆，参与回声定位。它没有高耸的背鳍，便于在浮冰下游动。',-57,-151,0,32,12,13,6.55,1.2,'icewater','beluga',[[-44,-133],[-57,-135]]);
addSite('bshow','白鲸剧场','极地探险','白鲸群游','白鲸能发出多种鸣叫声。与许多鲸类相比，白鲸颈部更灵活，游动时常会转头观察周围。',-108,-149,0,54,15,35,15,4,'stage','show',[[-64,-115],[-88,-127],[-108,-133]]);
addSite('bear','北极熊馆','极地探险','北极熊 · 北极狐','北极熊宽大的前掌划水时就像船桨。它的皮肤是黑色的，浓密的毛被看上去却是白色。再找找冰岩边的北极狐。',-109,-61,90,37,11,17,7.4,3,'arctic','bear',[[-89,-61]]);
addSite('penguin','企鹅馆','极地探险','帝企鹅 · 阿德利企鹅','有淡黄色耳斑、体型较大的是帝企鹅。较小、眼睛周围有白圈的是阿德利企鹅。它们的翅膀已适应在水中划动。',-111,-16,90,37,12,15,6.2,3,'arctic','penguin',[[-93,-16]]);
addSite('otter','水獭之家','英雄岛','亚洲小爪水獭','小爪水獭的前爪十分灵巧，能在石缝中摸索食物。浓密的皮毛能留住空气，帮助它们在水里保温。',-111,25,90,27,9,10,5,4,'river','otter',[[-92,25]]);
addSite('ray','鳐鱼池','英雄岛','鳐鱼','鳐鱼扁平的身体适合贴近海床活动。眼睛位于身体背面，嘴和鳃裂在腹面。观察胸鳍边缘起伏的波浪。',-111,57,90,25,8,10,5,4,'touch','ray',[[-87,57]]);
addSite('touch','触摸池','英雄岛','海星 · 海胆','海星和海胆都属于棘皮动物。海星依靠腕下排列的管足移动，海胆的棘刺可以防御，也能协助移动。',-106,85,90,21,7,7,4,4,'touch','star',[[-81,85]]);
addSite('walrus','海象岛','海象山','海象','海象的长牙是延长的上犬齿。寻找海底的贝类时，嘴边一簇簇灵敏的胡须能帮助它辨别周围的物体。',-98,114,90,29,10,15,6,4,'coast','walrus',[[-61,112],[-79,114]]);
addSite('lion','海狮港湾','海象山','海狮','看头部两侧的小耳廓和长而有力的前鳍。海狮可以把后鳍转到身体下方，在陆地上支撑身体行走。',-81,149,90,29,10,16,6,4,'coast','lion',[[-39,125],[-62,147]]);
addSite('bird','海鸟世界','海象山','白鹈鹕 · 绿海龟','白鹈鹕长喙下的喉囊像一张可以张开的网，捕鱼后先把水排出，再吞下猎物。绿海龟用前鳍划水，后鳍帮助转向。',-71,192,90,32,11,16,6,4,'river','bird',[[-23,166],[-46,193]]);
addSite('lshow','海狮剧场','海象山','海狮','看三只海狮怎样轮流用鼻尖顶球、抛接和挥鳍。它们在水里靠长前鳍推进，在岸上能用鳍肢撑起上身。',-147,164,90,55,15,32,14,4,'stage','show',[[-64,112],[-79,130],[-130,131],[-136,164]]);
const sites=[home,...halls],byId=id=>sites.find(g=>g.id===id);
const boulevards=[
 [24,[[0,328],[0,194]]],
 ...[-1,1].map(s=>[15,[[0,204],[s*16,193],[s*22,179],[s*22,162],[s*17,146],[0,132]]]),
 [13,[[-4,132],[-43,125]]],[13,[[4,132],[43,125]]],
 [12,[[-13,192],[-47,192],[-60,146],[-79,114]]],
 [12,[[12,193],[37,185],[55,146],[71,103]]],
 [13,[[38,186],[52,204],[61,215]]],
 [10,[[92,18],[103,11],[106,-27],[101,-58],[81,-73]]],
 [14,[[-92,-64],[-106,-90],[-125,-108],[-110,-131],[-66,-126],[-43,-132]]],
 ...halls.map(g=>[g.kind==='deep'?24:11.8,g.approach])
];
const ground=.0;
function roadDistance(x,z,path){
 let best=1e6;
 for(let i=1;i<path.length;i++){
  let [a,b]=path[i-1],[c,d]=path[i],dx=c-a,dz=d-b,f=sat(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1));
  best=min(best,(x-a-dx*f)**2+(z-b-dz*f)**2)
 }
 return sqrt(best)
}
const NAV=3,WIDTH=1320,HEIGHT=1752,originX=219,originZ=243,gridData=new Uint8Array(WIDTH*HEIGHT);
const keyOf=(x,z)=>Math.round((z+originZ)*NAV)*WIDTH+Math.round((x+originX)*NAV),posOf=k=>[k%WIDTH/NAV-originX,floor(k/WIDTH)/NAV-originZ];
function raster(x,z,w,d,fn){
 let stride=1/NAV;
 for(let i=max(0,floor((z-d+originZ)*NAV));i<min(HEIGHT,(z+d+originZ)*NAV);i++)
 for(let j=max(0,floor((x-w+originX)*NAV));j<min(WIDTH,(x+w+originX)*NAV);j++){
  let idx=i*WIDTH+j;gridData[idx]=fn(j*stride-originX,i*stride-originZ,gridData[idx])
 }
}
function corridor(a,b,radius){
 let x=(a[0]+b[0])*.5,z=(a[1]+b[1])*.5,w=abs(a[0]-x)+radius+.4,d=abs(a[1]-z)+radius+.4;
 raster(x,z,w,d,(X,Z,g)=>g||+(roadDistance(X,Z,[a,b])<radius))
}
function block(x,z,r,rz=r){
 raster(x,z,r+1,rz+1,(X,Z,g)=>((X-x)/r)**2+((Z-z)/rz)**2<=1?0:g)
}
function buildNav(){
 for(let [w,p] of [[20,ringPath.concat([ringPath[0]])],...boulevards]){
  for(let j=1;j<p.length;j++)corridor(p[j-1],p[j],w*.5-.54)
 }
 block(0,171,13.4,16.2);
 for(let i=0;i<halls.length;i++){
  const g=halls[i],{d,w,l}=g;
  let half=g.kind==='deep'?2.13:g.kind==='stage'?3.15:2.48;
  let front=g.kind==='deep'?18.9:2.31;
  raster(g.x,g.z,67,67,(X,Z,b)=>{
   let [a,r]=g.from(X,Z),s=abs(a);
   if(s>w*.5+.52||r>1.3||r<-(d+l+1.1))return b;
   if(r>.82&&s>=half)return b;
   if(-r<front)return s<half?2+i:0;
   if(-r<d-(g.kind==='touch'?.63:.95)&&s<w*.5-(g.kind==='stage'?2:1.74))return 2+i;
   return 0
  })
 }
}
const passable=(x,z)=>!!gridData[keyOf(x,z)];
const atSite=(x,z)=>{let g=halls[gridData[keyOf(x,z)]-2];return g&&g.from(x,z)[1]<-.66?g:null};
const distance2=(a,b)=>hu(a[0]-b[0],a[1]-b[1]);
// Trace every cell crossed by a line, including both sides of a corner.
const clearance=new Uint8Array(gridData.length),queue=new Int32Array(gridData.length),prev=new Int32Array(gridData.length);
function clearanceField(){
 const w=WIDTH;
 for(let p=w+1;p<gridData.length-w-1;p++)if(gridData[p])clearance[p]=min(24,clearance[p-1]+1,clearance[p-w]+1);
 for(let p=gridData.length-w-2;p>=w;p--)if(gridData[p])clearance[p]=min(clearance[p],clearance[p+1]+1,clearance[p+w]+1)
}
function clearRay(a,b,minClear){
 let dx=(b[0]-a[0])*NAV,dz=(b[1]-a[1])*NAV;
 let u=(a[0]+originX)*NAV+.5,v=(a[1]+originZ)*NAV+.5;
 let p=keyOf(...a),last=keyOf(...b),sx=dx>=0?1:-1,sz=dz>=0?WIDTH:-WIDTH;
 if(clearance[p]<minClear||clearance[last]<minClear)return false;
 let tx=dx?(floor(u)+(dx>0?1:0)-u)/dx:1e20,tz=dz?(floor(v)+(dz>0?1:0)-v)/dz:1e20;
 let stepX=dx?1/abs(dx):1e20,stepZ=dz?1/abs(dz):1e20;
 for(let k=0;p!==last&&k<WIDTH+HEIGHT;k++){
  if(abs(tx-tz)<.0000001&&min(tx,tz)<.9999999){
   if(clearance[p+sx]<minClear||clearance[p+sz]<minClear)return false;
   p+=sx+sz;tx+=stepX;tz+=stepZ
  }else if(tx<tz){p+=sx;tx+=stepX}else{p+=sz;tz+=stepZ}
  if(clearance[p]<minClear)return false
 }
 return p===last
}
function straight(a,b,margin=0){return clearRay(a,b,1+Math.round(margin*NAV))}
function route(a,b){
 let first=keyOf(...a),last=keyOf(...b);
 if(!clearance[first]||!clearance[last])return null;
 let minClear=min(5,clearance[first],clearance[last]);
 if(clearRay(a,b,minClear))return [a,b];
 const dirs=[1,-1,WIDTH,-WIDTH,1+WIDTH,WIDTH-1,1-WIDTH,-1-WIDTH],w=WIDTH;
 for(;;){
  let q=0,n=0;
  queue[n++]=last;prev.fill(0);prev[last]=last;
  while(q<n&&!prev[first]){
   let p=queue[q++];
   for(let j=0;j<8;j++){
    let k=p+dirs[j];
    if(clearance[k]<minClear||prev[k])continue;
    if(j>=4&&(clearance[p+dirs[j%2]]<minClear||clearance[p+(j<6?w:-w)]<minClear))continue;
    prev[k]=p;queue[n++]=k
   }
  }
  if(prev[first])break;
  if(minClear===1)return null;
  minClear=minClear>=4?3:1
 }
 let raw=[a],v=first;
 while(v!==last){v=prev[v];raw.push(posOf(v))}
 raw.push(b);
 let pts=[a];
 for(let i=0;i<raw.length-1;){
  let j=i+1,from=raw[i],u=raw.length-1;
  if(clearRay(from,raw[u],minClear))j=u;
  else while(j<u){let test=Math.ceil((j+u)*.5);if(clearRay(from,raw[test],minClear))j=test;else u=test-1}
  if(j===i+1&&!clearRay(from,raw[j],minClear)){
   let q=posOf(keyOf(...from));if(distance2(q,from)>.0001)pts.push(q)
  }
  pts.push(raw[j]);i=j
 }
 return pts
}
buildNav();
