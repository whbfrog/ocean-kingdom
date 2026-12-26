// Original wildlife, water, ball contacts and scene-synchronous score.
const fs=require("fs"),{synth,rate}=require('./voices.js'),music=require('./music.js');
const N=rate*60,channels=[new Float32Array(N),new Float32Array(N)];
let layers=0;
function sound(t,name,gain=.7,pan=0,duration=3.21,pace=1){
 const a=synth(name,layers++%3,duration);
 let start=Math.round(t*rate),length=Math.ceil(a.length/pace);
 for(let j=0;j<length&&start+j<N;j++){
  let k=Math.floor(j*pace),u=j*pace-k,n=((1-u)*a[k]+u*(a[k+1]||0))*gain;
  for(let c=0;c<=1;c++){
   let id=start+j+Math.round(Math.max(0,(c===0?pan:-pan))*17);
   if(id<N)channels[c][id]+=n*Math.sqrt(.5+(c===0?-.5:.5)*pan)
  }
 }
}
function lay(a,start,end,gain,origin,fade=.38){
 if(a.rate!==rate)throw Error("Sample rate");
 let first=Math.round(start*rate),last=Math.round(end*rate),offset=Math.round(origin*rate);
 for(let i=first;i<last;i++){
  const w=Math.sin(Math.PI*.5*Math.min(1,(i-first)/rate/fade,(last-i)/rate/fade))*gain;
  const k=(i-offset+a.L.length)%a.L.length;
  channels[0][i]+=a.L[k]*w;channels[1][i]+=a.R[k]*w
 }
}
const wind=music.render('park');
lay(wind,0,36.69,.175,0);
lay(music.render('dshow'),36.31,40.69,.231,36.5-1.235);
lay(wind,40.31,50.89,.177,0);
lay(music.render('lshow'),50.51,56.51,.222,50.7);
lay(wind,56.13,60,.223,0);
for(let i=0;i<2;i++)sound(0,'shore',.555,i?1:-1,60);
[.1,3.3,6.17,8.57,10.46,13.2,16.8,18.9,23.5,28.32,35.36,40.98].forEach((t,i)=>sound(t,'water',.38,(i%2?1:-1)*.65,2.9,.87));
sound(16.21,'beluga',.592,.09);
sound(19.86,'penguin',.674,.092,2.61,.904);
sound(21.17,'penguin',.363,-.54,2.46,.904);
sound(23.66,'bear',.95,.208,2.7,.923);
sound(27.36,'pelican',.81,-.093,2.96,.929);
sound(28.13,'pelican',.217,.67,1.64);
sound(29.54,'water',.46,-.107);
sound(31.35,'turtle',1.05,.16,2.39,.76);
sound(33.77,'dolphin',.508,-.119);
for(let i=0;i<4;i++){
 sound(36.58+i*.4,'splash',.34,-.61+.22*i,1.64);
 sound(39.4+i*.392,'splash',.47,-.46+.244*i,1.71)
}
sound(41.48,'water',.752,-.312);
sound(44.61,'walrus',.671,.053);
sound(48.31,'lion',.488,.118);
sound(50.824,'lion',.36,-.49);
for(let i=0;i<3;i++){
 sound(51.101+2*i,'tap',.47,i===1?-.53:0);
 sound(52.323+2*i,'tap',.481,(i-1)*.53)
}
sound(54.56,'lion',.397,.463,1.64,1.091);
sound(56.27,'shore',1.193,-.738,3.73);
sound(56.27,'shore',1.164,.737,3.73);
for(let t of [56.62,57.08,58.34])sound(t,'splash',.44,Math.sin(t*2)*.544);
let buf=Buffer.alloc(N*4+44);
buf.write("RIFF");buf.writeUInt32LE(N*4+36,4);buf.write("WAVEfmt ",8);
buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);
buf.writeUInt32LE(rate,24);buf.writeUInt32LE(rate*4,28);buf.writeUInt16LE(4,32);buf.writeUInt16LE(16,34);buf.write("data",36);buf.writeUInt32LE(N*4,40);
let rms=0,peak=0;
for(let i=0;i<N;i++)for(let ch=0;ch<2;ch++){
 let signal=channels[ch],u=signal[i];
 for(let [idx,g] of [[977,.136],[1834,.104],[2761,.083],[4560,.049]])if(i>=idx)u+=signal[i-idx]*g;
 let a=Math.tanh(2.17*u)*.89*Math.min(1,(N-i)/(rate*.92),i/(rate*.65));
 peak=Math.max(peak,Math.abs(a));rms+=a*a;
 buf.writeInt16LE(Math.round(32766*a),44+i*4+ch*2)
}
fs.writeFileSync("work/wild.wav",buf);
console.log('60 seconds of foley',layers,'layers, peak',peak,'RMS',Math.sqrt(rms/(2*N)));
