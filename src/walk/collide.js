// Rasterize the actual static mesh at shin, hip and eye heights.
// The buffer prevents the camera touching a pole, glass pane, or a projecting rock.
function imprint(){
 land.updateMatrixWorld(true);
 let hits=0;
 function boundary(p,q){
  let L=hu(q.x-p.x,q.z-p.z);
  if(L>150)return;
  let cnt=floor(L*4.6)+1;
  for(let j=0;j<=cnt;j++){
   let x=mix(p.x,q.x,j/cnt),z=mix(p.z,q.z,j/cnt);
   let id=keyOf(x,z);if(id<WIDTH||id>gridData.length-WIDTH-1)continue;
   for(let t of [id,id+1,id-1,id-WIDTH,id+WIDTH]){
    if(gridData[t]){gridData[t]=0;hits++}
   }
  }
 }
 let a=V(),b=V(),c=V(),start=V(),end=V();
 let outside=0;
 land.traverseVisible(m=>{
  if(!m.isMesh||m.material.transparent)return;
  let g=m.geometry,mat=m.matrixWorld,idx=g.index.array,pos=g.attributes.position,style=g.attributes.paint;
  if(!style)return;
  const Y=mat.elements[13],low=.51-Y,high=1.94-Y;
  if(g.boundingSphere&&(g.boundingSphere.center.y-g.boundingSphere.radius>high||g.boundingSphere.center.y+g.boundingSphere.radius<low))return;
  for(let i=0;i<idx.length;i+=3){
   let x=idx[i],y=idx[i+1],z=idx[i+2];
   let ay=pos.getY(x),by=pos.getY(y),cy=pos.getY(z);
   if(max(ay,by,cy)<low||min(ay,by,cy)>high)continue;
   if(style.getW(x)===25||style.getW(x)===10)continue;
   a.fromBufferAttribute(pos,x).applyMatrix4(mat);b.fromBufferAttribute(pos,y).applyMatrix4(mat);c.fromBufferAttribute(pos,z).applyMatrix4(mat);
   if(min(a.x,b.x,c.x)>205||max(a.x,b.x,c.x)<-195||min(a.z,b.z,c.z)>344||max(a.z,b.z,c.z)<-224)continue;
   for(let h of [.54,1.08,1.63,1.91]){
    if((a.y<h)===(b.y<h)&&(b.y<h)===(c.y<h))continue;
    let A=a,B=b,C=c;
    if((a.y<h)===(b.y<h)){A=c;C=a}
    else if((a.y<h)===(c.y<h)){A=b;B=a}
    start.lerpVectors(A,B,(h-A.y)/(B.y-A.y));end.lerpVectors(A,C,(h-A.y)/(C.y-A.y));boundary(start,end)
   }
  }
 });
 console.log('navigation mesh',hits);
 // Only the component reached by walking from the entry can be selected.
 let q=0,n=0,seen=new Uint8Array(gridData.length),first=keyOf(0,308);
 queue[n++]=first;seen[first]=1;
 while(q<n){
  let p=queue[q++];
  for(let k of [p+1,p-1,p+WIDTH,p-WIDTH])if(gridData[k]&&!seen[k]){seen[k]=1;queue[n++]=k}
 }
 for(let i=0;i<gridData.length;i++)if(!seen[i])gridData[i]=0;
 clearanceField();
 for(let g of halls){
  let l=g.from(...g.gate)[1];
  while(l>4.5&&(!passable(...g.to(0,l))||!straight(g.to(0,l),g.to(0,-1),.41)))l-=.5;
  g.gate=g.to(0,l);
 }
 for(let g of sites)if(!passable(...g.gate)||!passable(...g.view))console.error('walkway blocked',g.id,passable(...g.gate),passable(...g.view))
}
