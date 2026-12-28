// Browser-level checks run on the generated standalone file, without a server.
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
const out=path.resolve(__dirname,'../../work/wing');
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const test=process.argv[2],mobile=test==='mobile';
 const small=process.argv.includes('--compact');
 async function compact(width,height){
  const {chromium}=require('playwright');
  const executablePath=process.env.CHROME_PATH||undefined;
  const b=await chromium.launch({executablePath,headless:true,args:['--single-process','--in-process-gpu','--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--disable-shared-workers','--disable-gpu-shader-disk-cache','--disable-background-networking','--enable-gpu','--ignore-gpu-blocklist','--enable-low-end-device-mode','--js-flags=--max-old-space-size=100 --max-semi-space-size=3 --expose-gc']});
  const page=await b.newPage({viewport:{width,height}});
  page.on('console',m=>console.log(m.text().slice(0,275)));page.on('pageerror',e=>console.error(String(e)));
  return {b,page}
 }
 const {b,page}=await (small?compact:require('../browser.cjs'))(...(mobile?[390,842]:small?[992,565]:[1160,680]));
 const errors=[],requests=[];
 const click=id=>page.locator(id).click({timeout:12000}), key=k=>page.keyboard.press(k);
 const snap=name=>page.screenshot({path:path.join(out,(mobile?'phone-':'live-')+name+'.png')});
 const state=()=>page.evaluate(()=>window.rideState());
 const wait=ms=>page.waitForTimeout(ms);
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
 try{
  await page.addInitScript(()=>{
   const connect=AudioNode.prototype.connect;
   AudioNode.prototype.connect=function(node,...args){
    if(node instanceof AudioDestinationNode&&this instanceof GainNode){
     window.meter=this.context.createAnalyser();window.meter.fftSize=2048;connect.call(this,window.meter);
    }
    return connect.call(this,node,...args);
   };
   window.level=()=>{
    if(!window.meter)return -1;let a=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(a);return +Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length).toFixed(6)
   };
  });
  const url=pathToFileURL(path.resolve(__dirname,'../../index.html')).href;
  await page.goto(url+(test==='nav'?'?film':test==='recovery'?'#ride':test==='direct'||mobile?'?lite#ride':''),{timeout:85000});
  await page.waitForFunction(()=>window.rideState!==undefined&&!window.lostScene,null,{timeout:16000});
  if(test==='recovery'){
   await click('#seats [data-place="-2"]');await click('#wingPace');await click('#wingMute');await click('#steady');
   await click('#launchWing');await click('#wingSkip');await wait(740);
   await page.evaluate(()=>{const c=document.querySelector('canvas');c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()});
   await page.waitForFunction(()=>window.lostScene&&rideState().mode==='paused');
   const prior=await state();
   await page.waitForURL(u=>u.searchParams.has('lite'),{timeout:25000});
   await page.waitForFunction(()=>window.rideState?.().mode==='paused');
   const resumed=await state();
   console.log('recovered',prior.time,resumed.time,resumed.seat,resumed.duration);
   assert.ok(Math.abs(resumed.time-prior.time)<.001&&resumed.time>39&&resumed.duration===150&&resumed.seat===-2);
   assert.equal(await page.getAttribute('#steady','aria-pressed'),'true');
   assert.equal(await page.getAttribute('#wingMute','aria-pressed'),'false');
   await snap('recovered');await click('#wingHold');await wait(940);
   assert.ok((await state()).time>resumed.time+.5);assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
   console.log('recovery verified');return
  }
  if(test==='nav'){
   const {paths,visits,problems,elapsed,tris}=await page.evaluate(()=>testWalk());
   console.log({paths:paths.length,visits:visits.length,problems,elapsed,tris});assert.equal(problems.length,0);assert.equal(paths.length,338);
   assert.equal(visits.length,16);assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
   fs.writeFileSync(path.join(out,'nav.json'),JSON.stringify({paths,visits,problems},null,2));
   return
  }
  if(!mobile&&test!=='direct'){
   await click('#atlas');await click('#catalog [data-id=coaster]');await snap('map');await click('#go');
   assert.equal(await page.evaluate(()=>walkState().guided),'coaster');
   await click('#stop');await click('#atlas');await click('#catalog [data-id=coaster]');await click('#quick');
  }
  if(test!=='direct'){
  await wait(428);assert.equal((await state()).mode,'ready');await snap('platform');
  for(let n of [-1,1,-2,0]){
   await click('#seats [data-place="'+n+'"]');assert.equal((await state()).seat,n)
  }
  await click('#wingPace');assert.equal((await state()).duration,150);await click('#wingPace');
  await click('#steady');await click('#steady');await click('#launchWing');await wait(906);
  await click('#wingView');await key('Space');let pause=await state();
  assert.equal(pause.mode,'paused');await wait(447);assert.equal((await state()).time,pause.time);
  await key('Space');await wait(550);await click('#wingSkip');await wait(392);
  let top=await state();console.log('summit',top,await page.evaluate(()=>walkState()));
  assert.ok(top.time>39&&top.time<56);await snap('top');
  await key('v');await wait(464);assert.equal((await state()).effects,false);
  const mute=await page.evaluate(()=>window.level());
  await key('v');await key('c');assert.equal((await state()).hidden,true);
  await click('#wingShow');await key('4');await wait(780);
  const live=await page.evaluate(()=>window.level());console.log('sound',mute,live);
  assert.equal((await state()).seat,0);assert.ok(live>0&&mute<live);
  await page.mouse.move(194,301);await page.mouse.down();await page.mouse.move(288,328,{steps:3});await page.mouse.up();
  await key('l');await wait(300);await snap('run');await key('l');await click('#wingReset');
  assert.equal((await state()).mode,'ready');
  await key('m');await page.locator('#sheet').waitFor({timeout:45000});
  assert.equal((await state()).mode,'walk');await click('#close');
  assert.ok(await page.evaluate(()=>walkState().pass));await wait(200);await snap('gate');
  await click('#board');await click('#leaveWing');await key('r');assert.equal((await state()).mode,'ready');
  }
  if(test==='lap'||test==='direct'){
   await click('#seats [data-place="-1"]');await click('#launchWing');
   await page.evaluate(()=>{
    let first=performance.now(),sec=0,start=first,prior=rideState().frames;
    const initial=prior;
    window.runReport={samples:[],count:0,peak:0,phases:[]};
    function sample(now){
     const st=rideState(),z=runReport;
     z.count=st.frames-initial;z.peak=Math.max(z.peak,st.speed);
     z.min=Math.min(z.min??10,st.load);z.max=Math.max(z.max??0,st.load);
     if(z.phases.at(-1)!==st.phase)z.phases.push(st.phase);
     if(st.time>sec+5||st.mode!=='playing'){
      const w=walkState();
      const rate=+((st.frames-prior)*1000/(now-start)).toFixed(1);
      let entry={s:+st.time.toFixed(1),fps:rate,k:Math.round(st.speed),height:Math.round(st.seatHeight),G:+st.load.toFixed(2),tri:w.triangles,calls:w.calls,audio:level(),px:document.querySelector('canvas').width};
      z.samples.push(entry);console.log('sample',JSON.stringify(entry));sec=st.time;start=now;prior=st.frames
     }
     if(st.mode==='playing')requestAnimationFrame(sample);else z.wall=(now-first)/1000
    }
    requestAnimationFrame(sample)
   });
   await page.waitForFunction(()=>window.runReport.wall||window.lostScene,null,{polling:250,timeout:155000});
   assert.equal((await state()).mode,'done');await snap('arrival');
   const report=await page.evaluate(()=>window.runReport);console.log('full lap',JSON.stringify({...report,samples:undefined}));
   fs.writeFileSync(path.join(out,'lap.json'),JSON.stringify(report,null,2));
   assert.ok(report.peak>107.8&&report.wall>118&&report.wall<122);
   assert.ok(report.min<0&&report.max>3&&report.phases.length===17);
   await click('#launchWing');await wait(409);assert.ok((await state()).time<2);
   if(test==='direct'){assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);return}
  }
  await key('Escape');await click('#atlas');await click('#catalog [data-id=shark]');await click('#quick');
  await wait(300);assert.equal((await state()).mode,'walk');assert.ok(await page.evaluate(()=>walkState().pass&&!window.lostScene));
  console.log('OK',{errors,requests});assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
