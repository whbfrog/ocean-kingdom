// One continuous minute of the ride. Run from the park folder, after build.cjs.
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{execFileSync}=require('child_process');
const {chromium}=require('playwright');
const first=40.5,seconds=60,rate=30,seat=0,rateHz=48000;
const width=+(process.env.WING_W||1920),height=Math.round(width*9/16);
const out=path.resolve('work/wing/film-'+width),pcm=path.resolve('work/wing/ride.pcm');
const frame=i=>path.join(out,String(i).padStart(4,'0')+'.jpg');
fs.mkdirSync(out,{recursive:true});
async function launch(sound){
 const executablePath=process.env.CHROME_PATH||undefined;
 const b=await chromium.launch({executablePath,headless:true,args:['--single-process','--in-process-gpu','--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--disable-extensions','--disable-background-networking','--disable-gpu-shader-disk-cache','--enable-gpu','--ignore-gpu-blocklist','--enable-low-end-device-mode','--js-flags=--max-old-space-size=100 --max-semi-space-size=3 --expose-gc']});
 try{
  const page=await b.newPage({viewport:sound?{width:500,height:340}:{width,height}});
  await page.context().setOffline(true);
  let lost=false;
  page.on('pageerror',e=>{console.error(e);lost=true});
  page.on('console',m=>{const s=m.text();if(/CONTEXT_LOST|Context Lost|GL_OUT_OF_MEMORY|Shader Error|INVALID_OPERATION|CONTEXT LOSS/i.test(s))lost=true;console.log(s.slice(0,140))});
  if(sound){
   // Schedule the very same synth nodes with an offline clock to avoid dropped clicks.
   const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
   await page.addScriptTag({content:read('../three.js')});
   await page.evaluate(async({source,first,seconds,seat,rateHz})=>{
    const ctx=new OfflineAudioContext(2,seconds*rateHz,rateHz);
    let time=0;
    const soundscape={ctx:new Proxy(ctx,{get(target,k){
     if(k==='currentTime')return time;
     const value=target[k];return typeof value==='function'?value.bind(target):value
    }})};
    const [pose,rail]=new Function('soundscape',source)(soundscape);
    for(let i=0;i<seconds*60;i++){
     time=i/60;rail.update(pose(first+time,seat),true)
    }
    window.rendered=await ctx.startRendering()
   },{source:'const T=window.THREE,PI=Math.PI,TAU=2*PI,cam={aspect:16/9},V=(...a)=>new T.Vector3(...a),{min,max,abs,sin,cos,exp,floor}=Math,clamp=(v,a,b)=>max(a,min(v,b)),sat=x=>clamp(x,0,1),smooth=x=>sat(x)**2*(3-2*sat(x)),bell=x=>exp(-x*x);'+read('wing-track.js')+read('wing-rail.js').split('function railBox')[0]+read('wing-drive.js').split('function flightPhase')[0]+read('wing-audio.js')+';return [seatPose,createRailAudio()]',first,seconds,seat,rateHz});
   const fd=fs.openSync(pcm,'w');
   try{
    for(let n=0;n<seconds;n++){
     const data=await page.evaluate(n=>{
      const l=rendered.getChannelData(0),r=rendered.getChannelData(1),k=rendered.sampleRate;
      let pcm=new Float32Array(2*k);
      for(let i=0;i<k;i++){pcm[2*i]=l[n*k+i];pcm[2*i+1]=r[n*k+i]}
      const raw=new Uint8Array(pcm.buffer);let s='';
      for(let j=0;j<raw.length;j+=8192)s+=String.fromCharCode(...raw.subarray(j,j+8192));
      return btoa(s)
     },n);
     fs.writeSync(fd,Buffer.from(data,'base64'))
    }
   }finally{fs.closeSync(fd)}
   console.log('synthesized',fs.statSync(pcm).size,'bytes');
   return
  }
  await page.goto(pathToFileURL(path.resolve('index.html')).href+'?film',{timeout:105000});
  let rendered=0,t0=Date.now();
  for(let i=Number(process.argv[3]||0);i<Number(process.argv[4]||seconds*rate);i++){
   if(fs.existsSync(frame(i))&&fs.statSync(frame(i)).size>27000)continue;
   const data=await page.evaluate(([t,seat,w,h])=>{
    window.rideFrame(t,seat);
    const canvas=document.querySelector('canvas');
    if(canvas.width!==w||canvas.height!==h||window.lostScene)throw Error('bad draw');
    return canvas.toDataURL('image/jpeg',.961).split(',')[1]
   },[first+i/rate,seat,width,height]);
   if(lost||!data||data.length<30000)throw Error('bad frame '+i);
   fs.writeFileSync(frame(i),Buffer.from(data,'base64'));rendered++;
   if(i%60===0||i===seconds*rate-1)console.log('frame',i,(rendered*1000/(Date.now()-t0)).toFixed(2),'fps')
  }
 }finally{await b.close()}
}
function finish(){
 if(fs.statSync(pcm).size!==rateHz*8*seconds)throw Error('incomplete audio');
 for(let i=0;i<rate*seconds;i++)if(fs.statSync(frame(i)).size<24000)throw Error('incomplete image '+i);
 const dest=path.resolve('过山车第一视角.mp4');
 const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8',windowsHide:true,maxBuffer:1<<23});
 run('ffmpeg',['-v','error','-y','-nostdin','-threads','2','-framerate',String(rate),'-i',path.join(out,'%04d.jpg'),'-f','f32le','-ar','48000','-ac','2','-i',pcm,
 '-vf','scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-af','volume=2.5,alimiter=limit=0.87:level=0:latency=1,afade=t=in:d=0.25,afade=t=out:st=59.2:d=0.8',
 '-c:v','libx264','-preset','veryfast','-threads','2','-crf','17','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:a','aac','-b:a','192k','-t','60','-movflags','+faststart',dest]);
 const report=JSON.parse(run('ffprobe',['-v','error','-show_entries','stream=codec_type,codec_name,width,height,nb_frames,avg_frame_rate,duration,sample_rate,channels','-of','json',dest]));
 run('ffmpeg',['-v','error','-nostdin','-threads','2','-xerror','-i',dest,'-vf','scale=160:90:flags=area,signalstats,metadata=print:file=work/wing/film-luma.txt','-f','null','-']);
 let data=fs.readFileSync('work/wing/film-luma.txt','utf8');
 const read=k=>Array.from(data.matchAll(new RegExp('lavfi.signalstats.'+k+'=([0-9.]+)','g')),m=>Number(m[1]));
 const avg=read('YAVG'),lo=read('YLOW'),hi=read('YHIGH'),diff=read('YDIF');
 report.flat=avg.flatMap((v,j)=>hi[j]-lo[j]<4?[j]:[]);
 report.repeats=diff.slice(1).filter(x=>x===0).length;report.decoded=avg.length;
 console.log(report);
 fs.writeFileSync('work/wing/film.json',JSON.stringify(report,null,2));
 if(avg.length!==1800||report.flat.length||report.streams[1].channels!==2)throw Error('Review output')
}
(async()=>{let task=process.argv[2];if(task==='finish')finish();else await launch(task==='audio')})().catch(e=>{console.error(e);process.exitCode=1})
