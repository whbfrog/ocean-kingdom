const {pathToFileURL}=require('url'),path=require('path'),fs=require('fs'),launch=require('../browser.cjs');
const frames={
 seated:['lshow',0,-8.6,0,9.5,46],high:['lshow',0,-10.67,0,11.9,40],gaze:['walrus',1.06,-9.01,-3,1.84,23],pier:['lion',.44,-8.96,-1.16,1.13,24],
 left:[24,-147,62,8,74],right:[33,-143,66,11,80],huts:[16,-150,69,8,65],slope:[86,10,29,16,75],track:[87,-4,44,14,76],shade:[87,-16,59,18,75],hill:[88,-27,30,12,76],coast:[84,-51,115,15,75],
 hut:[-57,192,-175,13,74],towers:[-49,-122,-128,11,44],coaster:[88,4,90,17,70],east:[91,-27,60,19,69],palms:[-48,193,-151,12,68],
 dolphin:['dolphin',0,-9.51,0,-12,37],care:['care',0,-7.5,0,6.5,34],dshow:['dshow',0,-12,0,8,49],gate:['care',0,14,0,21,64],door:['dshow',0,16,0,23,62],dgate:['dolphin',0,14,0,21,68],
 walrus:['walrus',0,-8.8,0,-1.9,28],lion:['lion',0,-8.8,0,-2.68,25],otter:['otter',0,-7,0,-8.7,21],lshow:['lshow',0,-11.4,0,3,42],
 ray:['ray',0,-6.54,0,-14,40],manatee:['manatee',0,-9.36,0,7,35],
 lionface:['lion',-.75,-8.95,6,-1.81,17],walrusface:['walrus',.59,-8.27,-3,-.84,21],perform:['lshow',0,-11.75,0,4.5,32],stageclose:['lshow',-1.76,-12.72,0,5,26]
};
(async()=>{
 const [out='new',...qs]=process.argv.slice(2);
 const {b,page:p}=await launch(832,468);let err=false;
 try{
  p.on('pageerror',e=>{err=true});p.on('console',m=>{if(/CONTEXT_LOST|GL_OUT_OF_MEMORY|Shader Error|INVALID_OPERATION/i.test(m.text()))err=true});
  p.once('crash',()=>b.close().catch(()=>{}));await p.context().setOffline(true);
  await p.goto(pathToFileURL(path.resolve('index.html')).href+'?film'+(process.env.HQ?'':'&lite'),{timeout:112000});
  for(let q of qs.length?qs:Object.keys(frames)){
   let [id,t=0]=q.split(':'),a=frames[id],portrait=typeof a?.[0]==='number';
   let W=portrait?446:928,H=portrait?924:522;
   let img=await p.evaluate(([a,W,H,t,id])=>{
    window.lensSize(W,H);
    if(id==='film')movie(t);
    else if(!a){let l=id.split(',').map(Number);walkFrame(t,...l)}
    else if(typeof a[0]==='string')demoSpot(a[0],t,...a.slice(1));else walkFrame(t,...a);
    return document.querySelector('canvas').toDataURL('image/jpeg',.961).split(',')[1]
   },[a,W,H,+t,id]);
   if(err||!img||img.length<11650)throw Error('render error '+q);
   fs.writeFileSync('work/'+out+'-'+q.replace(':','_')+'.jpg',Buffer.from(img,'base64'));console.log(q,img.length)
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,330));process.exitCode=1})
