// Non-musical procedural foley. Air flow, vocal fold pulses, bill clicks and water.
const seaAudio=(()=>{
 const rate=24000,TAU=Math.PI*2,{sin,cos,exp,abs,floor,min,max,sqrt}=Math;
 function synth(kind,variant=0,duration=3.3){
  let dst=new Float32Array(floor(duration*rate)),seed=18891+variant*197;
  const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const noise=()=>2*rnd()-1;
  function add(start,len,amp,fn,up=.034,decay=.1){
   let offset=floor(rate*start);
   for(let i=0,n=floor(len*rate);i<n&&offset+i<dst.length;i++){
    let t=i/rate,u=i/n,k=min(1,t/up,(len-t)/decay);
    dst[i+offset]+=fn(t,u)*amp*k*k*(3-2*k)
   }
  }
  function formant(f,w){
   let t=TAU*f/rate,k=exp(-Math.PI*w/rate),c=2*k*cos(t),q=k*k,A=0,B=0,g=(1-k)*sin(t)*2;
   return x=>{let y=x*g+A*c-B*q;B=A;A=y;return y}
  }
  function breath(start,len,f,w,power){
   let F=formant(f,w),G=formant(f*2.53,w*1.33);
   add(start,len,power,(t,u)=>{let x=noise();return (F(x)+G(x)*.46+.021*x)*(.86+.12*sin(18*t)+.1*noise())*sin(Math.PI*u)**.61},.038,.12)
  }
  function throat(t0,len,f0,range,vowels,rough,power,double=false){
   let fs=vowels.map(([f,w,g])=>[formant(f,w),g]),j=0,a=0,b=0,lp=0;
   add(t0,len,power,(t,u)=>{
    j=j*.92+noise()*.08;
    let f=f0*(1+.047*variant+rough*j*.5)+range*(sin(Math.PI*u*.91)-.4*u)+f0*.036*sin(27*t);
    a+=TAU*f/rate;b+=TAU*(f*1.137+4.7*sin(t*19))/rate;
    let p=sin(a)+.45*sin(a*2.07)+.22*sin(a*3.22);
    if(double)p+=.61*sin(b)+.31*sin(b*2);
    let source=Math.tanh((2.36*p+rough*noise())*(.71+.18*sin(a*.43)));
    lp+=.71*(source-lp);
    let v=.114*lp+.036*rough*noise();
    for(let [F,g] of fs)v+=g*F(lp);
    return v*(.87+.082*sin(32*t)+.05*sin(51*t))*sin(Math.PI*u)**.49
   },.036,.085)
  }
  function bill(t,p=.12){
   let A=formant(772,172),B=formant(1692,411);
   add(t,.099,p,(s)=>{let b=noise();return (b*.31+A(b)+B(b))*exp(-44*s)},.001,.016)
  }
  function water(t0,len,power,count){
   let G=formant(892,963),F=formant(349,395);
   add(t0,len,power,(t,u)=>{let n=noise();return (G(n)+F(n)+.091*n)*exp(-u*3.9)},.044,.082);
   for(let k=0;k<count;k++){
    let f=339+2366*rnd()**2;
    add(t0+rnd()**1.43*len*.83,.052+.129*rnd(),power*(.032+.083*rnd()),s=>sin(TAU*f*s*(1+.51*s))*exp(-s*36),.002,.027)
   }
  }
  switch(kind){
   case 'penguin':
    for(let [x,d,y] of [[.354,.44,1],[.85,.61,.81],[1.583,.24,.46]]){
     breath(x-.077,d+.063,1124,893,.093);
     throat(x,d,251*y+33,77,[[537,176,.51],[1253,317,.39],[2170,594,.24]],.48,.484*y,true)
    } break;
   case 'bear':
    breath(.18,.296,768,559,.37);breath(.561,.29,591,529,.434);
    breath(1.009,.923,275,323,.841);
    throat(1.066,.814,73,-19,[[172,146,.46],[352,175,.26],[624,366,.136]],1.683,.478);break;
   case 'pelican':
    bill(.285);bill(.352,.083);
    for(let x of [.4,.919]){
     throat(x,.402,128,-35,[[327,155,.61],[684,245,.329],[1431,383,.119]],1.28,.61);
     breath(x+.036,.273,527,460,.27)
    }
    breath(1.34,.44,1648,1513,.079);bill(1.32,.104);break;
   case 'turtle':
    water(.14,.755,.282,11);water(.794,.817,.464,19);
    breath(.991,.391,1434,881,.189);water(1.746,.462,.205,6);break;
   case 'dolphin':case 'beluga':
    water(.112,1.341,.363,18);
    for(let i=0;i<2;i++){
     let ph=0;
     add(.32+i*.54,.443,.081,(t,u)=>{
      ph+=TAU*(kind==='beluga'?1170:2780)*(1+.43*sin(u*3.9+i)+.015*sin(t*81))/rate;
      return sin(ph)*sin(u*Math.PI)**.94
     })
    }break;
   case 'walrus':
    breath(.11,.37,483,344,.45);
    throat(.33,.89,68,-17,[[132,88,.52],[283,164,.34],[562,206,.126]],1.38,.527,true);
    breath(.989,.58,272,262,.614);
    throat(1.68,.44,84,-26,[[176,94,.46],[352,147,.23]],1.59,.47);break;
   case 'otter':
    for(let i=0;i<3;i++){
     let phase=0;
     add(.24+i*.364,.182+.05*i,.075,(t,u)=>{
      phase+=TAU*(1650+115*i+557*sin(Math.PI*u))/rate;
      return (sin(phase)+.14*sin(phase*2))*sin(Math.PI*u)
     })
    }break;
   case 'tap':
    add(.005,.215,.354,t=>sin(TAU*t*(142-213*t))*exp(-21*t),.002,.1);
    bill(.003,.136);break;
   case 'lion':
    for(let x of [.32,1.14])throat(x,.51,146,-39,[[399,131,.52],[925,384,.31]],1.23,.624);
    break;
   case 'splash':water(.009,1.52,.83,94);water(.395,.93,.36,31);break;
   case 'shore':{
    let G=formant(403,396),F=formant(1227,986),last=0;
    add(0,duration,.248,(t)=>{let n=noise();last=.95*last+.05*n;return (.77*last+.47*G(n)+.113*F(n))*(.634+.19*sin(1.31*t)+.118*sin(2.51*t))},.71,.95)
   }break;
   default:water(.17,1.43,.233,20);water(1.58,.74,.144,11)
  }
  return dst
 }
 return {synth,rate}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=seaAudio;
