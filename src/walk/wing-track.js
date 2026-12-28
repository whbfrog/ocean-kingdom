// Centre between the running rails. x east, y up, z south, metres.
// Nominal length, lift height and top speed from the park. The control cage,
// profile, gauge, pitch and braking curves below are a reconstruction.
function designWing(T){
 const tau=Math.PI*2,G=9.80665,L=1278,N=5112,ds=L/N,span=2.46,gravity=new T.Vector3(0,G,0);
 const clip=x=>Math.max(0,Math.min(1,x)),fade=t=>(t=clip(t),t*t*(3-2*t)),lerp=(x,y,t)=>x+t*(y-x);
 const loop=i=>(i%N+N)%N,dist=(x,y)=>Math.min(Math.abs(x-y),L-Math.abs(x-y));
 const pts=[
 [214,5,-123,'station'],[210,5,-129],[204,5,-133.6],[195,5,-134],
 [187,5,-130],[184,5,-123],[184,5,-114,'catch'],[184,5,-106],
 [184,10,-98],[184,25,-77],[184,43,-51.8],[184,49.8,-42],
 [184,50.6,-34],[184,48,-26],[184,40,-21],[184,19,-13],
 [184,8,-4],[184,2.1,9],[184,2.1,22,'pond'],[184,3.1,32],
 [184,9,44],[183,22,52],[178,32,58],[171,39,64],[164,41.8,73,'dive'],
 [160,38,81],[159,30,83],[159,15,78],[159,6,67],[159,3.7,51],
 [159,4.4,32],[156,5.1,17],[144,8,3],[130,13,-6],
 [121,22,-17],[120,28,-31,'shoe'],[130,29,-47],[146,24,-51],
 [159,13,-46],[174,5,-33],[185,2.1,-22],[207,2.1,0,'splash'],
 [217,4,10],[227,11,20],[239,22,32],[248,23,41,'zero'],
 [257,21,50],[269,10,62],[277,6,70],[289,5,76],
 [304,8,73],[313,12,61],[313,15,43],[303,19,30],[301,23,19],
 [307,24,8],[318,24,6],[328,24,11],[333,24,21],[333,24,33,'trim'],
 [333,24,51],[333,23,64],[332,16,75],[328,7,86],[322,4,93,'under1'],
 [313,3.5,99],[301,5,99],[288,10,92],[270,13,92],
 [257,11,98],[242,10,99],[231,10,91],[229,9,77],[229,14,58,'inline'],
 [229,9,40],[233,6,29],[239,3,18],[245,2.4,5,'under2'],[249,3,-7],
 [245,6,-22],[231,12,-32],[215,15,-33],[201,16,-24],[197,16,-10],
 [201,16,4],[215,16,12],[233,16,9],[249,16,-4],[257,14,-26],
 [255,9,-46],[249,5,-70,'final'],[240,5,-84],[228,5,-102],[220,5,-114]
 ];
 // Periodic C2 spline, then convolve in arc distance to smooth curvature transitions.
 const raw=[],tags={};
 for(let i=0;i<pts.length;i++){
  const [a,b,c,d]=[-1,0,1,2].map(j=>pts[(i+j+pts.length)%pts.length]);
  if(b[3])tags[b[3]]=raw.length;
  for(let j=0;j<32;j++){
   const t=j/32,k=t*t,f=k*t;
   const coord=r=>(a[r]*(1-t)**3+b[r]*(4-6*k+3*f)+c[r]*(1+3*t+3*k-3*f)+d[r]*f)/6;
   raw.push(new T.Vector3(coord(0),coord(1),coord(2)))
  }
 }
 function sample(ps,transforms){
  let n=ps.length,mark=new Float64Array(n+1);
  for(let i=1;i<=n;i++)mark[i]=mark[i-1]+ps[i-1].distanceTo(ps[i%n]);
  let j=0;
  const res=Array.from({length:N},(_,i)=>{
   const s=i*mark[n]/N;while(mark[j+1]<s)j++;
   return ps[j].clone().lerp(ps[(j+1)%n],(s-mark[j])/(mark[j+1]-mark[j]))
  });
  if(transforms)for(let k in tags)tags[k]=mark[Math.round(tags[k])]/mark[n]*N;
  return res
 }
 const p=sample(raw,true);
 function blur(v,r,n){
  let buf=new Float64Array(N);
  for(let k=0;k<n;k++){
   let s=0;for(let j=-r;j<=r;j++)s+=v[loop(j)];
   for(let i=0;i<N;i++){buf[i]=s/(2*r+1);s+=v[loop(i+r+1)]-v[loop(i-r)]}
   v.set(buf)
  }
  return v
 }
 for(let a of ['x','y','z']){
  let w=blur(Float64Array.from(p,v=>v[a]),14,4);
  for(let i=0;i<N;i++)p[i][a]=w[i]
 }
 const maxY=Math.max(...p.map(a=>a.y)),minY=Math.min(...p.map(a=>a.y));
 let scale=1,total;
 for(let a of p)a.y=2+(a.y-minY)*(50-2)/(maxY-minY);
 for(let k=0;k<8;k++){
  total=0;
  for(let i=0;i<N;i++){
   let a=p[i],b=p[(i+1)%N];total+=Math.hypot((a.x-b.x)*scale,a.y-b.y,(a.z-b.z)*scale)
  }
  scale*=L/total
 }
 for(let a of p){a.x=170+(a.x-170)*scale;a.z=-28+(a.z+28)*scale}
 const path=sample(p,true),unit=new T.Vector3(0,1,0);
 for(let k in tags)tags[k]=Math.round(tags[k])*ds;
 const D=path.map((a,i)=>path[loop(i+1)].clone().sub(path[loop(i-1)]).normalize());
 const K=D.map((a,i)=>D[loop(i+1)].clone().sub(D[loop(i-1)]).divideScalar(2*ds));
 const at=(s,arr)=>{const f=s/ds,j=Math.floor(f);return lerp(arr[loop(j)],arr[loop(j+1)],f-j)};
 const H=Float64Array.from(path,v=>v.y),mean=new Float64Array(N+1);
 let peak=0;
 for(let i=0;i<=N;i++){
  for(let j=0;j<8;j++)mean[i]+=at(i*ds-j*span,H)/8;
  if(mean[i]>mean[peak])peak=i
 }
 tags.crest=H.indexOf(50)*ds;
 if(tags.crest<0)tags.crest=H.indexOf(Math.max(...H))*ds;
 tags.release=peak*ds;
 // A train's kinetic energy is determined by all eight rows. Rolling and
 // aerodynamic losses are integrated in distance, not in animation frames.
 function runEnergy(drag){
  const v=new Float64Array(N+1);let high=0,energy=3.55**2;
  for(let i=peak;i<=N;i++){
   const s=i*ds;
   if(i>peak)energy+=2*G*(mean[i-1]-mean[i])-2*ds*(.082+drag*energy);
   if(s>tags.trim-4&&s<tags.trim+15)energy-=2*ds*5.34*fade((s-tags.trim+4)/4)*fade((tags.trim+15-s)/4);
   v[i]=Math.sqrt(Math.max(0,energy));
   if(v[i]>high)high=v[i]
  }
  return {v,high}
 }
 let lo=-.0006,hi=.0026;
 for(let n=0;n<30;n++){let a=(lo+hi)/2;if(runEnergy(a).high>30)lo=a;else hi=a}
 const {v,high}=runEnergy(hi),drag=hi;
 const thrust=(s,run,acc)=>Math.min(run,Math.sqrt(2*acc*s));
 const brake=tags.final-22;
 function timeTable(cruise,stationSpeed){
  let speed=new Float64Array(N+1),times=new Float64Array(N+1);
  for(let i=0;i<=N;i++){
   let s=i*ds,before=lerp(3.1,cruise,fade((s-10)/22));
   before=lerp(before,3.55,fade((s-tags.crest+1)/(tags.release-tags.crest+1)));
   let vel=i<peak?thrust(s,before,1.12):v[i];
   if(s>brake){
    let cap=lerp(stationSpeed,Math.min(4.8,stationSpeed*1.27),fade((L-s-12)/14));
    let dec=4.15*fade((s-brake)/7);
    let stop=s>brake+ds?Math.max(cap,Math.sqrt(Math.max(0,speed[i-1]**2-2*ds*dec))):vel;
    vel=Math.min(vel,stop,s>L-10?Math.sqrt(Math.max(0,2*.96*(L-s))):90)
   }
   speed[i]=vel;
   if(i>0)times[i]=times[i-1]+2*ds/(vel+speed[i-1])
  }
  return {speed,times,duration:times[N]}
 }
 function calibrate(target,slow){
  let a=1.3,b=5.8;
  for(let j=0;j<29;j++){let t=(a+b)*.5;if(timeTable(t,slow).duration>target)a=t;else b=t}
  return timeTable(b,slow)
 }
 const main=calibrate(120,2.62);
 // The time spent waiting for the unloading block varies independently of gravity.
 let crawlMin=.35,crawlMax=2.62;
 for(let i=0;i<33;i++){
  let speed=(crawlMin+crawlMax)*.5;
  if(timeTable(main.speed[290],speed).duration>150)crawlMin=speed;else crawlMax=speed
 }
 const long=timeTable(main.speed[290],crawlMax);
 // Store the scheduled stop exactly, after convergence to sub-millisecond precision.
 for(const [table,end] of [[main,120],[long,150]]){
  if(Math.abs(table.duration-end)<.0001)table.duration=table.times[N]=end
 }
 const R=D.map(d=>d.clone().cross(unit).normalize()),B=R.map((r,i)=>r.clone().cross(D[i]).normalize());
 let bank=new Float64Array(N);
 for(let i=0;i<N;i++){
  const s=i*ds,f=K[i].clone().multiplyScalar(main.speed[i]**2).add(gravity);
  const x=f.dot(R[i]),y=f.dot(B[i]);
  bank[i]=Math.abs(s-tags.dive)<38?Math.atan2(x,y):Math.atan2(x,Math.max(1.6,y));
 }
 // Parallel transport keeps a vertical dive from flipping the horizon by 180 degrees.
 const twistRef=new Float64Array(N+1);
 for(let i=1;i<=N;i++){
  let t=D[i%N],r=R[i-1].clone().applyQuaternion(new T.Quaternion().setFromUnitVectors(D[i-1],t));
  twistRef[i]=twistRef[i-1]+Math.atan2(r.clone().cross(R[i%N]).dot(t),r.dot(R[i%N]));
  if(i<N){
   bank[i]+=twistRef[i];bank[i]+=tau*Math.round((bank[i-1]-bank[i])/tau)
  }
 }
 let wrap=Math.round((bank[N-1]-twistRef[N])/tau)*tau+twistRef[N];
 for(let i=0;i<N;i++)bank[i]-=wrap*i/N;
 blur(bank,28,4);
 let Q=[],S=[],U=[],loads=[],sides=[];
 for(let i=0;i<N;i++){
  let s=i*ds;
  const twist=(c,w)=>{
    const u=clip((s-c)/w+.5),h=.29,x=Math.min(u,1-u);
    const a=(x<h?x*.5-h*Math.sin(Math.PI*x/h)/tau:x-h*.5)/(1-h);
    return tau*(u>.5?1-a:a)
  };
  bank[i]+=wrap*i/N-twistRef[i]+twist(tags.zero,78)+twist(tags.inline,82);
  let r=R[i].applyAxisAngle(D[i],bank[i]),b=r.clone().cross(D[i]).normalize();
  S.push(r);U.push(b);
  Q.push(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(r,b,D[i].clone().negate())));
  const f=K[i].clone().multiplyScalar(main.speed[i]**2).add(gravity);
  loads.push(f.dot(b)/G);sides.push(f.dot(r)/G)
 }
 function frame(s){
  let t=s/ds,j=Math.floor(t),i=loop(j),n=(i+1)%N,f=t-j;
  const q=Q[i].clone().slerp(Q[n],f),p=path[i].clone().lerp(path[n],f);
  return {p,q,d:new T.Vector3(0,0,-1).applyQuaternion(q),r:new T.Vector3(1,0,0).applyQuaternion(q),u:new T.Vector3(0,1,0).applyQuaternion(q)}
 }
 function state(t,profile=main){
  const {speed,times,duration}=profile;
  t=Math.min(duration,Math.max(0,t));
  let i=0,j=N;
  while(j-i>1){let k=(i+j)>>1;if(times[k]>t)j=k;else i=k}
  let dt=t-times[i],a=(speed[j]-speed[i])/(times[j]-times[i]);
  let s=Math.min(L,i*ds+speed[i]*dt+a*dt*dt/2);
  return {s,t,v:speed[i]+dt*a,a}
 }
 return {L,N,ds,span,path,H,D,K,S,U,Q,scale,drag,bank,loads,sides,main,long,tags,frame,state,at,brake,dist,high}
}
const wing=designWing(THREE);

