const soundscape={muted:false,ctx:null,out:null,cache:new Map(),last:-100,count:0,active:null,loops:[],next:0};
function registerVisitors(g){
 let size=({shark:[4.61,17.4],dolphin:[1.34,5.26],care:[1.14,4.49],beluga:[2.22,7.19],manatee:[1.64,5.72],otter:[.46,2.18],walrus:[1.39,4.69],lion:[.953,3.73],ray:[.774,3.26]})[g.id];
 if(!size)return;
 for(let o of g.stars){
  let a={g,o,c:()=>V(),radius:size[0],span:size[1],stamp:-500,variant:0,name:g.animal.split(' · ')[0]};
  g.animals.push(a);o.userData.critter=a;
  g.frames.push(t=>{
   const u=lifeTime(a,t),q=envelope(u,.655,2.13,1.417);
   if(!q)return;
   // Approach by a small yaw in the swimming plane. Keep the floor and
   // surface clear, even when the selected animal is travelling side-on.
   const yawLimit=g.id==='shark'?.046:g.id==='manatee'?.113:.161;
   o.rotation.y+=yawLimit*q*sin(u*2.091);
   if(g.id==='dolphin')o.position.y+=.079*q;
   else if(g.id!=='shark')o.position.z+=.137*q
  })
 }
}
function listen(){
 let a=soundscape;
 if(film||a.muted&&!song.enabled||window.lostScene)return;
 try{
  if(!a.ctx){
   const Audio=window.AudioContext||window.webkitAudioContext;
   a.ctx=new Audio();a.out=a.ctx.createGain();a.out.gain.value=.64;a.out.connect(a.ctx.destination);scoreChange()
  }
  if(a.ctx.state==='suspended')a.ctx.resume().then(()=>scoreChange()).catch(()=>{})
 }catch(e){a.muted=true;$('sound').textContent='声音不可用'}
}
function voice(kind,pan=0,level=1){
 let a=soundscape,c=a.ctx;
 if(a.muted||!c||document.hidden||model.map)return;
 let variant=a.count++%3,key=kind+variant;
 let data=a.cache.get(key);
 if(!data){
  const samples=seaAudio.synth(kind,variant);
  data=c.createBuffer(1,samples.length,seaAudio.rate);
  data.copyToChannel(samples,0);
  a.cache.set(key,data)
 }
 const src=c.createBufferSource(),st=c.createStereoPanner(),vol=c.createGain();
 src.buffer=data;vol.gain.value=level;st.pan.value=clamp(pan,-.873,.873);
 src.connect(st).connect(vol).connect(a.out);src.start();
 a.loops.push(src);src.onended=()=>{a.loops=a.loops.filter(q=>q!==src);src.disconnect();st.disconnect();vol.disconnect()};
 a.last=tickTime;a.active=kind
}
function stopVoices(){
 for(let src of soundscape.loops)try{src.stop()}catch(e){}
 soundscape.loops=[];soundscape.active=null
}
function autoVoice(t){
 if(!model.current||t<soundscape.next||t-soundscape.last<7.2||!soundscape.ctx||model.map)return;
 let g=model.current;
 let key=({bear:'bear',penguin:'penguin',bird:'pelican',beluga:'beluga',dolphin:'dolphin',care:'dolphin',walrus:'walrus',otter:'otter',lion:'lion',lshow:'lion',dshow:'dolphin',bshow:'beluga'})[g.id]||'water';
 soundscape.next=t+13.7+4*cos(t);
 voice(key,.35*sin(t),.237)
}
function animalPan(a){
 let p=aimPoint(a).project(cam);
 let scale=1/Math.tan(cam.fov*DEG/2);
 return {a,p,r:scale*a.radius/max(.1,cam.position.distanceTo(aimPoint(a))),visible:p.z<1&&p.z>-.95&&abs(p.x)<1.12&&abs(p.y)<1.12}
}
function pickCritter(g,x,y){
 if(!g||!g.animals?.length||g.from(...where())[1]>-1.04)return;
 let best=Infinity,hit;
 for(let a of g.animals){
  let v=animalPan(a),distance=hu((x-v.p.x)*cam.aspect,y-v.p.y)/max(.077,v.r);
  if(v.visible&&distance<1.23&&distance<best){best=distance;hit=a}
 }
 return hit
}
function nearestAnimal(g,name){
 let top=Infinity,found;
 for(let a of g.animals||[]){
  if(name&&a.name!==name)continue;
  let v=animalPan(a),score=(v.visible?0:4)+min(3,hu(v.p.x*.81,v.p.y))-.87*v.r;
  if(g.id==='ray'){
   let p=a.o.position,[x,z]=g.from(...where());score=abs(p.x-x)+1.22*abs(p.z-z)
  }
  if(score<top){top=score;found=a}
 }
 return found
}
function intro(g){
 if(!g)return;
 let animals=g.animals?.length>0;
 $('hello').hidden=!animals;$('other').hidden=g.id!=='bird';
 let turtle=g.id==='bird'&&model.pet==='绿海龟';
 let p=$('info').querySelector('p');
 $('info').querySelector('h2').textContent=g.id==='bird'?(turtle?'绿海龟':'白鹈鹕'):g.animal;
 $('other').textContent=turtle?'看鹈鹕':'看海龟';
 p.textContent=g.id==='bird'?(turtle?'绿海龟用宽大的前鳍划水，后鳍帮它转向。留意背甲上排列的盾片和浮出水面的鼻孔。':'白鹈鹕用长喙下有弹性的喉囊兜鱼，再把水排出。试着点它，看看它怎样张嘴或展开双翼。'):g.description;
 if(animals&&g.id!=='bird')p.textContent+=' 点动物可以互动。'
}
function greet(target,withSound=true){
 let g=model.current;
 if(!g||!g.animals?.length||model.map)return;
 let a=target||model.target?.best?.userData?.critter||nearestAnimal(g,model.pet);
 if(!a)a=nearestAnimal(g);
 if(!a)return;
 if(g.from(...where())[1]>g.from(...g.view)[1]+1.22){
  if(startFollow(g.view,g))model.follow.hello={a,withSound};return
 }
 if(model.follow)resetFollow();
 let t=tickTime;
 if(t-a.stamp<.78)return;
 a.stamp=t;a.variant=(a.variant+1)%2;
 model.pet=a.name;
 if(model.target)trackOff();
 trackStart(a.o);
 intro(g);
 let p=animalPan(a).p;
 if(withSound){
  stopVoices();
  let sound=g.id==='bird'?(a.name==='绿海龟'?'turtle':'pelican'):g.id==='care'?'dolphin':g.id;
  voice(sound,p.x*.57,1);
  $('hello').textContent='回应中';
  clearTimeout(model.response);model.response=setTimeout(()=>$('hello').textContent='打招呼',2250)
 }
}
function animalEvents(){
 bindMusic();
 for(let event of ['pointerdown','keydown'])window.addEventListener(event,listen,{capture:true,passive:true});
 $('hello').onclick=()=>greet();
 $('other').onclick=()=>{
  if(model.current?.id!=='bird')return;
  let name=model.pet==='绿海龟'?'白鹈鹕':'绿海龟';
  greet(nearestAnimal(model.current,name))
 };
 $('sound').onclick=()=>{
  let a=soundscape;a.muted=!a.muted;
  if(a.muted){stopVoices()}else{listen();a.next=0;a.last=-100}
  $('sound').textContent=a.muted?'已静音':'声音开';
  $('sound').setAttribute('aria-pressed',String(!a.muted));
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoices()});
 window.senses=()=>({muted:soundscape.muted,audio:soundscape.ctx?.state,played:soundscape.count,last:soundscape.active,target:model.pet,
 targets:(model.current?.animals||[]).map(a=>{let v=animalPan(a);return [a.name,v.visible,+((v.p.x+1)*.5*innerWidth).toFixed(1),+((1-v.p.y)*.5*innerHeight).toFixed(1),+(v.r*innerHeight*.5).toFixed(1),lifeTime(a,tickTime),a.variant]})});
}
