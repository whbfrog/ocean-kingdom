// Output can be resumed at a cut or a frame after an interruption. Keep the directory unique for every edit.
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),launch=require('../browser.cjs');
const FPS=30,dir=path.resolve('work/frames3');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 let {b,page}=await launch(1920,1080);
 try{
  let lost=false;
  page.once('crash',()=>{console.error('render process crashed');b.close().catch(()=>{})});
  page.on('console',m=>{if(/CONTEXT_LOST|Context Lost|GL_OUT_OF_MEMORY|Shader Error|INVALID_OPERATION|CONTEXT LOSS/i.test(m.text()))lost=true});
  page.on('pageerror',()=>lost=true);
  await page.context().setOffline(true);
  await page.goto(pathToFileURL(path.resolve('index.html')).href+'?film'+(process.env.LITE?'&lite':''),{timeout:145000});
  let marks=(await page.evaluate(()=>window.cutTimes)).map(v=>Math.round(v*FPS));
  let list=process.argv.slice(2).map(Number);if(!list.length)list=marks.slice(0,-1).map((_,j)=>j);
  const start=Date.now();
  let rendered=0;
  for(let cut of list){
   for(let f=marks[cut];f<marks[cut+1];f++){
    const file=path.join(dir,'f'+('000'+f).slice(-4)+'.jpg');
    if(!process.env.OVERWRITE&&fs.existsSync(file)&&fs.statSync(file).size>24000)continue;
    let img=await page.evaluate(t=>{window.movie(t);let c=document.querySelector('canvas');
     if(c.width!==1920||c.height!==1080)throw Error('bad canvas size');
     return c.toDataURL('image/jpeg',.969).split(',')[1]
    },f/FPS);
    if(lost||!img||img.length<33000)throw Error('lost frame '+f);
    fs.writeFileSync(file,Buffer.from(img,'base64'));
    rendered++;
    if(f%45===0||f===marks[cut+1]-1)console.log(f,Math.round((Date.now()-start)/100)/10,'s',Math.round(100000*rendered/(Date.now()-start))/100,'fps');
   }
  }
  console.log('complete',rendered);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
