// Self-contained kinematics and continuity checks. Run with node src/walk/wing-check.cjs.
const fs=require("fs"),assert=require("node:assert/strict");global.window=global;require("../three.js");
const read=f=>fs.readFileSync(__dirname+"/"+f,"utf8");
const [w,pose]=new Function('const T=window.THREE,PI=Math.PI,TAU=2*PI,cam={aspect:16/9},V=(...a)=>new T.Vector3(...a),{min,max,abs,sin,cos,exp}=Math,clamp=(v,a,b)=>max(a,min(v,b)),sat=x=>clamp(x,0,1),smooth=x=>sat(x)**2*(3-2*sat(x));'+read("wing-track.js")+read("wing-rail.js").split('function railBox')[0]+read("wing-drive.js").split('function flightPhase')[0]+';return [wing,seatPose]')();
const result={length:w.path.reduce((v,p,i)=>v+p.distanceTo(w.path[(i+1)%w.N]),0),height:Math.max(...w.H),inversions:0,minimumRadius:1/Math.max(...w.K.map(v=>v.length())),radiusAtDrop:1/w.K[Math.round(w.tags.pond/w.ds)].length(),runs:[]};
for(let i=0;i<w.N;i++)if(w.U[i].y<0&&w.U[(i+w.N-1)%w.N].y>=0)result.inversions++;
for(let profile of [w.main,w.long]){
 const record={time:profile.duration,top_kmh:Math.max(...profile.speed)*3.6,accMin:0,accMax:0,attitudes:[],stages:{}};
 const end=w.state(profile.duration,profile);
 for(let [k,v] of Object.entries(w.tags))record.stages[k]=profile.times[Math.round(v/w.ds)];
 for(let seat of [-1,1,-2,0]){
  let prev=pose(0,seat,profile),n=0,lat=0,latAt=0,turnAt=0,maxG=-1000,minG=1000,maxTurn=0,when=0,low=0,step=0;
  for(let i=1;i<=Math.round(profile.duration*60);i++){
   const p=pose(i/60,seat,profile);n++;
   assert.ok(Number.isFinite(p.s+p.a+p.v+p.center.y+p.force+p.lateral+p.q.w));
   assert.ok(p.s>=prev.s-1e-7&&p.v>=-1e-7);
   record.accMin=Math.min(record.accMin,p.a);record.accMax=Math.max(record.accMax,p.a);
   if(Math.abs(p.lateral)>lat){latAt=p.s;lat=Math.abs(p.lateral)}if(p.force>maxG){maxG=p.force;when=p.s}if(p.force<minG){minG=p.force;low=p.s}
   if(p.q.angleTo(prev.q)*60>maxTurn){turnAt=p.s;maxTurn=p.q.angleTo(prev.q)*60}step=Math.max(step,prev.center.distanceTo(p.center));
   prev=p
  }
  const miss=prev.center.distanceTo(pose(0,seat,profile).center);
  record.attitudes.push({seat,n,minG,low,maxG,when,lat,latAt,maxTurn,turnAt,step,miss})
  assert.ok(miss<.01&&maxTurn<5&&step<.72)
 }
 result.runs.push(record);assert.ok(end.v<.00001&&Math.abs(end.s-1278)<.00001&&Math.abs(108-record.top_kmh)<.01)
}
console.log(JSON.stringify(result,(_,v)=>typeof v==='number'?Math.round(v*10000)/10000:v,2));
assert.ok(Math.abs(result.length-1278)<.03&&Math.abs(result.height-50)<.01&&result.inversions===3);
assert.ok(Math.abs(w.main.duration-120)<.001&&Math.abs(w.long.duration-150)<.001);
