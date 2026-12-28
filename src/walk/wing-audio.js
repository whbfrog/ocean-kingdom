// All ride sounds are synthesized here. Conducted axle vibration and air use
// independent stereo paths. Effects follow the same distance clock as the car.
function createRailAudio(){
 const c=soundscape.ctx;if(!c)return null;
 const output=c.createGain(),bus=c.createGain(),echo=c.createGain(),end=c.createDynamicsCompressor();
 output.gain.value=0;echo.gain.value=0;
 end.threshold.value=-15;end.knee.value=12;end.ratio.value=4;end.attack.value=.012;end.release.value=.19;
 bus.connect(end);end.connect(output);output.connect(c.destination);
 for(let d of [.062,.119,.207]){
  const line=c.createDelay(.4);line.delayTime.value=d;
  bus.connect(line).connect(echo)
 }
 echo.connect(end);
 let state=4290,last=-1,lastTime=-1,live=[],n=0;
 function random(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/2147483648-1}
 const buf=c.createBuffer(1,Math.floor(c.sampleRate*2.31),c.sampleRate);
 const data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=random();
 function layer(type,frequency,Q,pan){
  let b=type==='noise'?c.createBufferSource():c.createOscillator();
  if(type==='noise'){b.buffer=buf;b.loop=true}else{b.type=type;b.frequency.value=frequency}
  const p=c.createStereoPanner(),e=c.createGain(),f=c.createBiquadFilter();
  p.pan.value=pan;f.type='bandpass';f.frequency.value=frequency;f.Q.value=Q;
  e.gain.value=0;
  b.connect(f).connect(e).connect(p).connect(bus);
  if(type==='noise')b.start(0,1+random());else b.start();
  live.push(b);
  return (hz,gain,slew=.045)=>{
   let t=c.currentTime;f.frequency.setTargetAtTime(hz,t,slew);e.gain.setTargetAtTime(gain,t,slew);
   if(b.frequency)b.frequency.setTargetAtTime(hz,t,slew)
  }
 }
 const airL=layer('noise',700,.48,-.84),airR=layer('noise',680,.49,.84),
 gust=layer('noise',70,.73,-.07),rim=layer('noise',270,3,.21),
 hum=layer('sine',74,1.12,.06),ring=layer('triangle',170,1.4,-.31),
 rise=layer('noise',920,2.1,-.36),splash=layer('noise',2600,.7,.12),
 steel=layer('noise',1400,4.8,.32),brakes=layer('noise',1730,.72,-.03);
 function impact(hz,level,dur,type='noise',delay=0){
  const b=type==='noise'?c.createBufferSource():c.createOscillator(),e=c.createGain(),f=c.createBiquadFilter(),t=c.currentTime+delay;
  if(type==='noise')b.buffer=buf;
  else {b.type=type;b.frequency.value=hz;b.frequency.exponentialRampToValueAtTime(hz*.66,t+dur)}
  f.type='bandpass';f.Q.value=type==='noise'?1.32:.55;f.frequency.value=hz;
  e.gain.value=.00001;e.gain.exponentialRampToValueAtTime(level,t+.0035);
  e.gain.exponentialRampToValueAtTime(.00001,t+dur);
  b.connect(f).connect(e).connect(bus);b.start(t);b.stop(t+dur+.005)
 }
 let beat=0,settled=false;
 function update({s,v,t,a,force=1,tunnel=0,d=s},play){
  const now=c.currentTime;
  output.gain.setTargetAtTime(play?.49:0,now,.03);
  if(!play){last=s;return}
  let k=sat(v/30),speed=k**1.67,rumble=clamp(force*.24+.78,.56,1.8);
  let lift=s>wing.tags.catch&&s<wing.tags.release+14?1:0,skid=smooth((-a-1.46)*.44);
  const wet=bell((d-wing.tags.splash+7)/21);
  const swell=smooth((s-93)/46)*(1-smooth((s-167)/28));
  const bridge=bell((d-wing.tags.under1)/12)+bell((d-wing.tags.under2)/13);
  airL(152+1250*k,.019+speed*(.321+.027*cos(t*4.3)));
  airR(176+1321*k,.021+speed*(.315+.034*sin(t*4.2)));
  gust(49+k*118,.117+speed*(.79+.13*sin(12*t)),.059);
  rim(119+v*8,.081+rumble*k*.247);
  hum(34+v*2.18,(.014+.047*k)*rumble);
  ring(69+v*6.22,.008+.011*rumble*k+.013*lift);
  rise(990+v*66,.002+lift*.084);
  steel(1230+201*k+51*sin(t*1.78),.003+.026*speed+.055*skid);
  brakes(2100+v*42,skid*(.174+.031*sin(t*15.75)));
  splash(2720,.402*wet);
  echo.gain.setTargetAtTime(.029+.271*bridge+(s<9||s>wing.L-25?.109:0),now,.044);
  if(lastTime<0||t<lastTime||t-lastTime>.69){
   if(t<.4){impact(283,.45,.44);impact(1430,.42,.34,'noise',.08);impact(79,.18,.35,'sine',.11);impact(3780,.147,.92,'noise',.173)}
   last=s;beat=t+.23;settled=false
  }
  if(lift&&floor(s/.282)!==floor(last/.282)){
   impact(1310+random()*87,.17+.03*random(),.098);impact(340,.228,.134,'noise',.012);
   if((n++%4)===0)impact(259,.031,.111,'sine',.017)
  }
  if(floor((s+.176)/11.76)!==floor((last+.176)/11.76)){
   impact(362+103*k,.127+.23*k,.146);impact(87,.042+.044*k,.141,'sine',.02);
   impact(560,.124+.068*k,.089,'noise',.028)
  }
  if(s>wing.tags.release&&last<=wing.tags.release)impact(496,.492,.45);
  if(s>wing.L-1.2&&!settled){impact(1476,.312,.89);impact(145,.081,.36,'sine',.36);settled=true}
  if(t>=beat&&s>51&&s<wing.brake){
   let level=.011+.068*swell+.009*k;
   impact(62,level,.239,'sine');impact(73,level*.68,.216,'sine',.156);
   beat=t+.81-.32*max(k,swell)
  }
  last=s;lastTime=t
 }
 return {update,dispose(){output.gain.setTargetAtTime(0,c.currentTime,.022);for(let b of live)b.stop(c.currentTime+.126);setTimeout(()=>{output.disconnect();bus.disconnect();echo.disconnect()},260)}}
}
