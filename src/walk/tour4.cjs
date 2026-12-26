const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),launch=require('../browser.cjs'),assert=require('assert/strict');
(async()=>{
 let {b,page:p}=await launch(1056,668);
 let wait=t=>p.waitForTimeout(t),click=id=>p.locator('#'+id).click(),data=[],errors=[];
 let out=process.env.OUT||'tour4';
 async function snap(n,time=300){
  await wait(time);await p.screenshot({path:'work/'+out+'-'+n+'.jpg',quality:95});
  let st=await p.evaluate(()=>({p:walkState(),score:scoreState(),pet:senses().target,last:senses().last,muted:senses().muted,volume:window.levels()}));
  console.log(n,st.p.inside,st.score.active,st.pet,st.volume,st.score.volume);
  data.push({n,...st});return st
 }
 async function go(id){
  await click('atlas');await p.locator('#catalog [data-id="'+id+'"]').click();await click('quick');
  await wait(340);await click('action');await p.waitForFunction(g=>walkState().inside===g&&!walkState().guided,id);
  await wait(920)
 }
 async function ready(id){
  await p.waitForFunction(i=>scoreState().active===i&&scoreState().state==='running'&&scoreState().volume>.1,id)
 }
 try{
  p.setDefaultTimeout(25000);await p.context().setOffline(true);
  p.on('console',m=>{if(/CONTEXT_LOST|GL_OUT_OF_MEMORY|Shader Error|INVALID_OPERATION/i.test(m.text()))errors.push(m.text().slice(0,80))});
  p.on('pageerror',m=>errors.push(m.message));p.on('request',q=>{if(/^https?:/i.test(q.url()))errors.push(q.url())});
  p.once('crash',()=>b.close().catch(()=>{}));
  await p.addInitScript(()=>{
   let meter;const orig=AudioNode.prototype.connect;
   AudioNode.prototype.connect=function(dest,...args){
    if(dest===this.context.destination){
     if(!meter){meter=this.context.createAnalyser();meter.fftSize=2048}
     orig.call(this,meter)
    }
    return orig.call(this,dest,...args)
   };
   window.levels=()=>{
    if(!meter)return 0;
    let a=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(a);
    return +Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length).toFixed(5)
   }
  });
  await p.goto(pathToFileURL(path.resolve('index.html')).href+(process.env.HQ?'':'?lite'),{timeout:108000});
  await p.waitForFunction(()=>!!window.scoreState);
  await p.keyboard.down('w');await wait(680);await p.keyboard.up('w');await ready('park');
  assert((await snap('start',660)).volume>0);
  await click('music');assert.equal((await snap('quiet')).volume,0);
  await p.keyboard.press('b');await ready('park');
  let mobile=async()=>p.setViewportSize({width:392,height:840}),desktop=async()=>p.setViewportSize({width:1056,height:668});
  await click('mixMenu');
  const area=async id=>p.locator('#tracks [data-id="'+id+'"]').click();
  await area('park');assert.equal((await snap('parkOff',600)).volume,0);
  await area('park');await ready('park');
  await p.locator('#mixVolume').press('Home');assert.equal((await snap('levelZero',564)).volume,0);
  await p.locator('#mixVolume').press('End');await wait(237);assert.equal((await p.evaluate(()=>scoreState())).level,100);
  await p.locator('#mixVolume').evaluate(e=>{e.value=68;e.dispatchEvent(new Event('input',{bubbles:true}))});
  await click('mixClose');await click('atlas');await snap('atlas');await click('close');
  await mobile();await snap('portrait');await click('mixMenu');await snap('settings');await p.keyboard.press('Escape');
  assert(await p.locator('#mixPanel').isHidden());await desktop();
  for(let id of (process.argv.length>2?process.argv.slice(2):['lshow','dshow','bshow','lion','walrus','ray','otter','care','dolphin','manatee'])){
   await go(id);let stage=id.endsWith('show');
   let k=stage?id:'park';await ready(k);
   let record=await snap(id,386);assert.equal(record.score.active,k);assert(record.p.pass);
   if(stage){
    assert(record.volume>0);
    if(id==='lshow'){
     await click('sound');await click('mixMenu');await area('lshow');assert.equal((await snap('showOff',568)).volume,0);
     await area('lshow');await ready('lshow');await click('mixClose');assert((await snap('justMusic',500)).volume>0);
     await click('music');assert.equal((await snap('hush',525)).volume,0);
     await mobile();await click('music');await ready(k);await snap('showMobile',1180);await click('sound');await desktop()
    }
   }else{
    const n=await p.evaluate(()=>senses().played);
    await click('hello');let tap=await snap(id+'-wave',968);
    assert(tap.p.tracking&&await p.evaluate(m=>senses().played>m,n));
    if(id==='ray'){
     await mobile();await snap('rayMobile',720);await desktop()
    }
   }
  }
  await p.keyboard.press('h');await ready('park');await click('mixMenu');await area('lshow');await p.locator('#mixVolume').press('ArrowLeft');
  await click('mixClose');await click('music');await wait(300);
  assert(!((await p.evaluate(()=>scoreState())).enabled));
  await p.reload({timeout:90000});await p.waitForFunction(()=>!!window.walkState);await p.keyboard.press('w');await wait(680);
  assert.equal((await p.evaluate(()=>scoreState())).enabled,false);
  assert.deepEqual((await p.evaluate(()=>scoreState())).off,['lshow']);
  assert.equal((await p.evaluate(()=>scoreState())).level,67);
  assert.equal(errors.length,0,JSON.stringify(errors));console.log('tour passed')
 }finally{
  fs.writeFileSync('work/'+out+'.json',JSON.stringify({data,errors},null,2));await b.close()
 }
})().catch(e=>{console.error(e.stack.slice(0,720));process.exitCode=1})
