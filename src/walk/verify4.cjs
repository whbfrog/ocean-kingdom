// Offline checks on the just-built page. Probe can see the private scene before buffer upload.
const fs=require('fs'),path=require('path'),launch=require('../browser.cjs'),{pathToFileURL}=require('url');
function physics(){
 let report={issues:[],supports:{},modes:{},rays:{},act:{}};
 const issue=(...s)=>report.issues.push(s);
 for(let [kind,x,z,base,top] of supportAudit){
  if(base>-.127||base>=top||!Number.isFinite(base+top))issue(kind,x,z,base,top);
  const item=report.supports[kind]??={count:0,highestBase:-20,lowestTop:1e5};
  item.count++;item.highestBase=Math.max(item.highestBase,base);item.lowestTop=Math.min(item.lowestTop,top)
 }
 for(let id of ['dolphin','dshow','care','beluga','manatee','ray']){
  let g=byId(id);wake(g);
  let pair=[g.decor.uniforms.swimMode.value,g.m.uniforms.swimMode.value];
  if(pair[0]||pair[1]!== (id==='ray'?2:1))issue(id,pair);
  report.modes[id]=pair
 }
 // The ray's amplitude uses the actual vertex paint tag and position from the batched mesh.
 let g=byId('ray'),rays=g.animals;
 let low=99,high=-99,edge=99,bank=0,steps=0,vertices=0,minGap=99;
 let models=rays.map(a=>{
  let points=[];
  a.o.traverse(m=>{
   if(!m.isMesh)return;
   let {position:p,paint:c}=m.geometry.attributes;if(!c)return;
   const v=new T.Vector3();
   for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i);
    let h=c.getW(i)===12?.143*Math.pow(Math.abs(v.z)*.47,1.63):0;
    points.push([v.x,v.y,v.z,h])
   }
  });
  if(!points.length)issue('No mesh captured');
  vertices+=points.length;
  return points
 });
 for(let frame=0;frame<=480;frame++){
  const t=frame/12;
  for(let j=0;j<rays.length;j++)rays[j].stamp=t-(t+.741*j)%4;
  for(let fn of g.frames)fn(t);
  steps++;
  let edges=[];
  for(let j=0;j<rays.length;j++){
   let o=rays[j].o;o.updateMatrix();let a=o.matrix.elements;
   bank=Math.max(bank,Math.abs(o.rotation.x));
   let left=Infinity,right=-Infinity,near=Infinity,far=-Infinity;
   for(const v of models[j]){
    let x=v[0],y=v[1]+v[3]*Math.sin(t*2.03+x*.73),z=v[2];
    let X=a[0]*x+a[4]*y+a[8]*z+a[12],Y=a[1]*x+a[5]*y+a[9]*z+a[13],Z=-g.d-(a[2]*x+a[6]*y+a[10]*z+a[14]);
    low=Math.min(low,Y);high=Math.max(high,Y);
    edge=Math.min(edge,g.w/2-.43-Math.abs(X),Z-.044,6.73-Z);
    left=Math.min(left,X);right=Math.max(right,X);near=Math.min(near,Z);far=Math.max(far,Z)
   }
   for(let b of edges)minGap=Math.min(minGap,Math.max(b[0]-right,left-b[1],b[2]-far,near-b[3]));
   edges.push([left,right,near,far])
  }
 }
 if(rays.length!==6||!(low>.299&&high<.967&&edge>0&&bank===0&&minGap>0))issue('Ray boundary');
 report.rays={animals:rays.length,steps,vertices,low,high,minGap,edge,bank};
 report.connections={};
 // Join sets by shared triangle indices, independent of animated positions.
 // A fin which merely overlaps the trunk will fail this test.
 for(let id of ['dolphin','care','dshow','lion','walrus','lshow']){
  let g=byId(id);wake(g);
  let swimmers=['dolphin','care','dshow'].includes(id),found=[];
  g.root.traverse(o=>{
   if(!o.isMesh||o.material===g.decor)return;
   let geo=o.geometry,p=geo.attributes.position,c=geo.attributes.paint;
   if(!c||!p.array)return;
   let tags=swimmers?[28]:[54,55];
   if(!c.array.some((a,i)=>i%4===3&&tags.includes(a)))return;
   const groups=new Int32Array(p.count).map((_,i)=>i);
   function get(i){while(i!==groups[i]){groups[i]=groups[groups[i]];i=groups[i]}return i}
   function merge(i,j){groups[get(i)]=get(j)}
   const ix=geo.index.array;
   for(let i=0;i<ix.length;i+=3){merge(ix[i],ix[i+1]);merge(ix[i],ix[i+2])}
   let foundAt=new Map();
   for(let i=0;i<p.count;i++){
    let code=c.getW(i),x=p.getX(i),z=p.getZ(i),key=get(i),flags=foundAt.get(key)??0;
    if(swimmers&&code===28){
     if(x< -1.3&&z>.42)flags|=1;
     if(x< -1.3&&z<-.42)flags|=2;
     if(x>1.36)flags|=4
    }else if(!swimmers){
     if(tags.includes(code)&&z>.85)flags|=1;
     if(tags.includes(code)&&z<-.85)flags|=2;
     if((code===48||code===49)&&x<-.87)flags|=4
    }
    foundAt.set(key,flags)
   }
   found.push([...foundAt.values()].includes(7))
  });
  if(!found.length||found.includes(false))issue(id,'mesh connection',found);
  report.connections[id]=found
 }
 for(let id of ['lion','walrus','otter','manatee','care']){
  let g=byId(id);wake(g);
  for(let j=0;j<=225;j++){
   let t=j*.08333;
   for(let animal of g.animals)animal.stamp=t-t%3.1;
   for(let fn of g.frames)fn(t);
   for(let animal of g.animals)if(Math.abs(animal.o.rotation.x)>.0001){issue('Unexpected roll',id,j);break}
  }
 }
 let stage=byId('lshow');wake(stage);
 let maxError=0,maxStep=0,last=null,hold=0,tosses=0,pass=false;
 for(let i=0;i<=16*120;i++){
  let t=i/120;
  for(let fn of stage.frames)fn(t);
  let {ball,performers,current:[a,b,f]}=stage.act;
  if(f===0||f===1){
   const nose=performers[f===0?a:b].nose();
   maxError=Math.max(maxError,nose.add(V(0,.461,0)).distanceTo(ball.position));hold++;
   pass=false
  }else if(!pass){tosses++;pass=true}
  if(last)maxStep=Math.max(maxStep,last.distanceTo(ball.position));
  last=ball.position.clone()
 }
 if(!(hold>0&&maxError<.00001&&tosses===8&&maxStep<.15))issue('Handoff');
 report.act={steps:1921,hold,maxError,maxStep,tosses};
 return report
}
(async()=>{
 const src=fs.readFileSync('index.html','utf8'),name=path.resolve('work','qa-'+process.pid+'.html');
 let html=src.replace('\n})();\n</script>',()=>'\nwindow.inspectScene='+physics.toString()+';\n})();\n</script>');
 if(src===html)throw Error('No insertion point');
 const {b,page}=await launch(780,440);
 try{
  fs.writeFileSync(name,html,{flag:'wx'});
  try{
   page.once('crash',()=>b.close().catch(()=>{}));await page.context().setOffline(true);
   await page.goto(pathToFileURL(name).href+'?film'+(process.env.LITE?'&lite':''),{timeout:120000});
   let report=await page.evaluate(()=>inspectScene());
   console.log(report);
   let routes=await page.evaluate(()=>testWalk());
   fs.writeFileSync('work/route-test.json',JSON.stringify(routes,null,2));
   report.walk={paths:routes.paths.length,visits:routes.visits.length,issues:routes.problems};
   console.log(report.walk);
   fs.writeFileSync('work/geometry4.json',JSON.stringify(report,null,2));
   if(routes.problems.length||report.issues.length)process.exitCode=1
  }finally{fs.unlinkSync(name)}
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,502));process.exitCode=1})
