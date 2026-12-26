// Run from the project root after render.cjs and foley.cjs.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8',windowsHide:true,maxBuffer:6*1024*1024});
const encode=(...args)=>run('ffmpeg',['-nostdin','-hide_banner','-loglevel','error','-y','-threads','4',...args]);
const out=path.resolve('work','assembled.mp4');
encode('-framerate','30','-i','work/frames3/f%04d.jpg','-i','work/wild.wav','-map','0:v:0','-map','1:a:0','-vf','scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-threads','3','-preset','veryfast','-crf','16','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:a','aac','-b:a','160k','-ar','48000','-t','60','-movflags','+faststart',out);
const probe=JSON.parse(run('ffprobe',['-v','error','-show_entries','stream=codec_type,codec_name,width,height,pix_fmt,avg_frame_rate,nb_frames,duration','-of','json',out]));
const {streams:[v]}=probe;
if(probe.streams.length!==2||probe.streams[1].codec_name!=='aac'||Math.abs(Number(probe.streams[1].duration)-60)>.05||v.codec_name!=='h264'||v.width!==1920||v.height!==1080||v.avg_frame_rate!=='30/1'||Number(v.nb_frames)!==1800||Math.abs(Number(v.duration)-60)>.001)throw Error('Unexpected movie format '+JSON.stringify(probe));
console.log('movie',v);
encode('-xerror','-i',out,'-vf','scale=128:72:flags=area,signalstats,metadata=print:file=work/luminance.txt','-f','null','-');
let metrics=fs.readFileSync('work/luminance.txt','utf8');
const data=k=>Array.from(metrics.matchAll(new RegExp('lavfi.signalstats.'+k+'=([0-9.]+)','g')),m=>Number(m[1]));
let means=data('YAVG'),high=data('YHIGH'),low=data('YLOW'),diff=data('YDIF');
let flat=means.flatMap((x,j)=>high[j]-low[j]<3?[j]:[]);
console.log('decoded',means.length,'Y range',Math.min(...means),Math.max(...means),'frames with low contrast',flat.length,'repeats',diff.filter(x=>x===0).length-1);
if(means.length!==1800||flat.length>0)throw Error('Review '+JSON.stringify(flat.slice(0,16)));
let cuts=[1.17,4.7,13.84,20.77,23.99,28.17,34.6,51.9,59.34];
function grid(name,sec,w,c){
 let sel=sec.map(t=>'eq(n\\,'+Math.round(t*30)+')').join('+');
 encode('-i',out,'-vf','select='+sel+',scale='+w+':-2:flags=lanczos,tile='+c+'x'+Math.ceil(sec.length/c)+':padding=5:color=0x0c1c28','-fps_mode','vfr','-frames:v','1','-q:v','1',name);
}
grid('预览.jpg',cuts,768,3);
grid('动物近景.jpg',[34.63,45.22,48.6,51.82],896,2);
grid('work/full-film.jpg',Array.from({length:30},(_,i)=>i*2+.76),246,5);
fs.copyFileSync(out,'环海漫游.mp4');
fs.writeFileSync('work/film-check.json',JSON.stringify({...probe,decoded:means.length,flatFrames:flat,framesRepeated:diff.filter(x=>x===0).length-1},null,2));
console.log('verified',fs.statSync(out).size);
