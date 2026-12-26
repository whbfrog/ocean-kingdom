// Four original, sample-free arrangements. The concertina, tine keyboard,
// mallets, winds and brushed percussion are synthesized once in local memory.
function buildCoveScore(){
 const rate=24000,TAU=Math.PI*2,{sin,cos,min,max,exp,floor}=Math,bank=new Map();
 const scenes={
  park:{step:60/87,bars:24,name:'海风小径',root:[38,35,31,33,38,42,35,33],chord:[
   [54,57,61,64],[54,57,59,62],[50,54,57,59],[52,57,59,61],
   [54,57,61,66],[52,56,57,61],[50,54,57,61],[49,55,59,64]],
   tune:[[0,74,2,78,4,81,7,76],[2,71,5,73,6,74],[0,78,3,76,5,74,6,71],[3,69,5,73,7,76],
    [0,78,1,81,4,85,6,81],[0,76,4,73,7,71],[0,74,2,73,5,71,6,66],[0,69,4,76,6,73]]
  },
  dshow:{step:4.9/8,bars:16,name:'逐浪',root:[36,38,33,41,36,43,33,38],chord:[
   [52,55,59,62],[53,57,60,64],[52,55,60,64],[53,57,60,64],
   [52,55,60,64],[50,55,59,64],[52,55,57,60],[54,57,60,64]],
   tune:[[0,72,2,79,3,81,5,83,6,86],[0,84,3,81,5,77,7,76],[1,76,2,81,4,79,6,72],[0,77,3,76,4,72,7,69],
   [0,67,1,72,3,76,5,79,6,81],[1,79,2,83,4,86,7,81],[0,84,3,79,4,76,6,72],[0,74,2,76,4,81,5,79,7,78]]
  },
  lshow:{step:.5,bars:16,name:'码头圆舞台',root:[34,39,36,41,34,43,36,41],chord:[
   [50,53,58,60],[51,55,58,62],[51,55,58,60],[51,53,57,60],
   [50,53,58,62],[50,53,58,62],[51,55,58,63],[51,57,60,63]],
   tune:[[0,70,1,74,3,72,4,77,6,74],[0,67,2,70,4,75,5,74,7,70],[0,72,1,75,3,79,5,77,6,75],[1,72,2,69,4,65,7,69],
   [0,74,2,77,3,82,5,81,6,77],[0,79,2,74,4,70,5,72,7,74],[0,75,2,72,3,67,5,70,7,75],[0,72,1,69,4,65,6,69]]
  },
  bshow:{step:4.9/8,bars:16,name:'月下冰湾',root:[35,31,38,33,35,40,31,33],chord:[
   [50,54,59,61],[50,54,57,59],[54,57,61,64],[52,57,59,64],
   [50,54,57,61],[52,55,59,62],[50,54,57,59],[52,57,61,66]],
   tune:[[0,83,5,78],[0,74,4,78,6,81],[0,85,6,81],[0,76,3,73,7,76],
   [0,78,4,74,6,71],[0,79,5,76],[0,74,2,71,6,69],[1,73,5,76]]
  }
 };

 function instrument(key){
  if(bank.has(key))return bank.get(key);
  let data=new Float32Array(rate*4),seed=43961,n=0,old=0;
  let base=({bass:38,cloud:55,keys:59,glass:77,wood:65,wind:74,reed:67,guitar:60})[key]||60;
  const f=440*2**((base-69)/12);
  for(let i=0;i<data.length;i++){
   let s=i/rate,t=TAU*f*s,x=0;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   let r=seed/2147483648-1;n=.93*n+.07*r;
   if(key==='cloud'){
    x=(sin(t+.081*sin(7*s))+.41*sin(t*2.001)+.164*sin(t*3)+.068*sin(5.002*t)+.67*sin(t*1.0069))*.44*(1-exp(-s*6))*exp(-s*.49)
   }else if(key==='keys'){
    x=sin(t+(.86*exp(-s*4)+.17)*sin(t*2.006))*.83*exp(-s*1.49)+.207*sin(t*4.01)*exp(-s*8)+.14*sin(t*.9971)*exp(-s*2)
   }else if(key==='wood'){
    x=sin(t)*exp(-s*5)+.58*sin(t*3.972)*exp(-s*15)+.22*sin(t*9.71)*exp(-s*31)+.21*n*exp(-s*47)
   }else if(key==='glass'){
    x=.723*sin(t+.037*sin(9*s))*exp(-s*1.74)+.185*sin(2.71*t)*exp(-s*2.63)+.112*sin(4.06*t)*exp(-s*5.63)+.23*sin(t*1.0038)*exp(-s*1.67)
   }else if(key==='wind'){
    t+=sin(30.42*s)*.179*(1-exp(-4*s))-.436*(1-exp(-s*54));
    x=(.834*sin(t)+.191*sin(2*t+.39)+.113*sin(3*t)+n*.092)*(1-exp(-s*27))*exp(-s*.61)
   }else if(key==='reed'){
    t+=sin(s*28)*.077-.237*exp(-s*34);
    x=(.76*sin(t)+.216*sin(2*t)+.241*sin(3*t)+.087*sin(t*4)+.105*sin(t*5)+.061*sin(t*.994))*(1-exp(-s*61))*exp(-s*2.58)
   }else if(key==='guitar'){
    x=(.861*sin(t)+.33*sin(2.001*t)+.166*sin(3.003*t)+.101*sin(t*5.012)*exp(-s*13)+.13*n*exp(-42*s))*exp(-s*3.51)
   }else if(key==='bass'){
    x=(sin(t-.34*exp(-s*71))+.303*sin(t*2)+.189*sin(t*3)*exp(-9*s))*exp(-s*2.615)
   }else if(key==='low')x=sin(TAU*55*s+4.67*(1-exp(-s*48)))*exp(-s*12);
   else if(key==='brush')x=((r-old)*.34+n*.77)*exp(-s*24);
   else if(key==='rim')x=(.561*sin(TAU*363*s)+.41*sin(TAU*647*s)+n)*exp(-s*28);
   else if(key==='snare')x=(n*.42+r*.61+.346*sin(2.96*t)*exp(-s*20))*exp(-s*17);
   old=r;data[i]=x*min(1,s*(key==='cloud'?8:343))
  }
  const v={data,base};bank.set(key,v);return v
 }
 function render(id){
  let cfg=scenes[id],dt=cfg.step,N=Math.round(rate*dt*4*cfg.bars),L=new Float32Array(N),R=new Float32Array(N);
  let add=(name,pitch,start,len,gain,pan=0)=>{
   let {data:b,base}=instrument(name),d=2**((pitch-base)/12),n=min(floor(rate*dt*len),floor((b.length-2)/d)),off=Math.round(start*rate*dt);
   let left=gain*Math.sqrt(1-pan),right=gain*Math.sqrt(1+pan),fade=1/min(n*.29,name==='cloud'?8413:2132);
   for(let i=0;i<n;i++){
    let f=i*d,k=floor(f),v=(b[k]+(b[k+1]-b[k])*(f-k))*min(1,(n-i)*fade),s=off+i;
    if(s>=N)s-=N;
    L[s]+=v*left;R[s]+=v*right
   }
  };
  const swing=id==='lshow',ice=id==='bshow',park=id==='park',pop=id==='dshow';
  for(let i=0;i<cfg.bars;i++){
   let j=i%8,t=i*4,z=cfg.root[j],ch=cfg.chord[j],B=i>=8&&i<16,flow=.9+.09*cos(i*1.77);
   add('bass',z,t,swing?.94:2.91,swing?.157:.134,.016);
   if(!ice)add('bass',z+(j===5?5:7),t+2,swing?.92:1.56,.086);
   for(let k=0;k<4;k++){
    let pan=(k-1.5)*.27;
    if(!swing)add('cloud',ch[k],t+.016*k,4.52,ice?.079:.048,pan);
    if(swing||pop)for(let h of [1,3])add(swing?'guitar':'keys',ch[k],t+h+(pop?.497:0)+.014*k,swing?.61:.38,swing?.072:.058,pan);
    if(park)add('keys',ch[k],t+.017*k,3.45,.05,pan)
   }
   let ar=ice?[0,2,3,1,2,1]:[1,3,0,2,1,3,2,0];
   if(!swing)for(let a=0;a<ar.length;a++){
    if(park&&(a===2||a===6)||pop&&a%2===0)continue;
    let p=ch[ar[a]]+((a===1||a===5||ice)?12:0);
    add(ice?'glass':park?'guitar':'wood',p,t+4*a/ar.length+.012,ice?2.34:1.28,(ice?.045:park?.049:.067)*flow,.42*sin(a*1.3))
   }
   let melody=cfg.tune[j];
   for(let q=0;q<melody.length;q+=2){
    let a=melody[q],p=melody[q+1],note=t+a*.5+(swing&&a%2?.107:0);
    let len=((melody[q+2]??8)-a)*.5;
    if(park&&i>=16&&q%4===2)continue;
    const voice=park?(B?'wind':'keys'):pop?(B?'wood':'wind'):swing?(B?'wood':'reed'):'glass';
    if(park&&i>=16)p-=12;
    add(voice,p,note,ice?len+1.862:park&&!B?len+1.13:swing?len*.86:len*.986,(swing?.127:ice?.102:.111)*flow,.11);
    if(ice||pop||swing&&a===0)add(ice?'wind':swing?'wood':'glass',p+(ice?-12:pop?12:0),note+.018,len+.21,ice?.048:.044,-.24)
   }
   if(!ice){
    for(let k=0;k<8;k++){
     let at=t+k/2+(swing&&k%2?.103:0);
     add('brush',60,at,.41,(park?.018:.038)*(k%2?1.07:.51),.344);
     if(!park&&(k===0||k===4||pop&&k===3))add('low',60,at,1,.169);
     if(k===2||k===6)add(swing?'snare':'rim',60,at,.7,park?.034:swing?.093:.077,-.25)
    }
   }
  }
  for(let [delay,level] of [[.042,.079],[.093,.071],[dt*.753,.116],[dt*1.251,.059]]){
   let d=Math.round(rate*delay);
   for(let i=0;i<N;i++){
    let u=i<d?i+N-d:i-d;
    L[i]+=R[u]*level;R[i]+=L[u]*level
   }
  }
  let sum=0,peak=0;
  for(let i=0;i<N;i++){sum+=L[i]*L[i]+R[i]*R[i];peak=max(peak,Math.abs(L[i]),Math.abs(R[i]))}
  const scale=min(.782/peak,.124/Math.sqrt(sum/(2*N)));
  for(let i=0;i<N;i++){
   L[i]*=scale;R[i]*=scale
  }
  return {L,R,rate,duration:N/rate}
 }
 return {scenes,render,rate}
}
const coveScore=buildCoveScore();
if(typeof module!=='undefined'&&module.exports)module.exports=coveScore;
