// Smooth implicit modelling of the shoulder, hocks, paws and neck in a common local frame.
function bearCoat(){
 let parts=[
  [-.18,.894,0,.942,.511,.413,.19],[-.747,.85,0,.46,.483,.456,.19],
  [.58,.968,0,.498,.511,.411,.17],[.858,1.084,0,.432,.344,.315,.16],
  [1.163,1.204,0,.313,.263,.254,.144],[1.359,1.197,0,.243,.209,.185,.085],
  [1.528,1.122,0,.222,.131,.132,.057],[1.529,1.038,0,.18,.078,.116,.036],
  [-1.175,1.02,0,.122,.14,.108,.068]
 ];
 for(let s of [-1,1]){
  let a=.23*s;
  parts.push([1.119,1.424,.16*s,.073,.098,.071,.041],
   [-.728,.726,a,.284,.443,.224,.14],[-.634,.53,a,.199,.288,.161,.103],
   [-.813,.314,a,.159,.181,.134,.1],[-.824,.223,a,.113,.184,.132,.082],
   [-.752,.107,a,.21,.099,.146,.078],[.651,.784,a,.216,.482,.21,.149],
   [.575,.565,a,.17,.194,.159,.114],[.664,.33,a,.147,.273,.134,.1],
   [.711,.161,a,.123,.131,.147,.074],[.777,.086,a,.214,.093,.157,.076]);
  for(let x of [-.591,.922])for(let i=-2;i<3;i++)parts.push([x,.074,a+i*.053,.088-.007*abs(i),.065,.038,.029])
 }
 let step=.033,nx=101,ny=53,nz=38,stride=nx*ny,N=nz*stride;
 let scalar=new Float32Array(N).fill(1);
 for(let [cx,cy,cz,rx,ry,rz,k] of parts){
  let scale=min(rx,ry,rz),ext=1+(k+.084)/scale;
  let loX=max(0,floor((cx-rx*ext+1.45)/step)),hiX=min(nx,(cx+rx*ext+1.45)/step+1);
  for(let iz=0;iz<nz;iz++){
   let v=(((iz-18.5)*step-cz)/rz)**2;
   if(v>ext*ext)continue;
   for(let iy=0;iy<ny;iy++){
    let f=v+(((iy-2)*step-cy)/ry)**2;
    if(f>ext*ext)continue;
    for(let i=loX;i<hiX;i++){
     let j=iz*stride+iy*nx+i,d=(sqrt(f+((i*step-1.45-cx)/rx)**2)-1)*scale;
     let h=max(0,k-abs(scalar[j]-d));scalar[j]=min(d,scalar[j])-.25*h*h/k
    }
   }
  }
 }
 flush();
 let ids=new Int32Array(N).fill(-1),pelt=[],delta=[1,nx,stride],D=[0,1,nx,nx+1,stride,stride+1,stride+nx,stride+nx+1];
 let coat=(x,y,z)=>shade(0xf7ebd0,(.757+.243*smooth(y*1.31))*(.923+.06*sin(3.2*x+1.6*y)+.047*sin(19*z+2*x)+.039*(rand()-.5)));
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
  let q=i+nx*j+stride*k,neg=scalar[q]<0,split=false;
  for(let a of D)if((scalar[q+a]<0)!==neg){split=true;break}
  if(!split)continue;
  let x=0,y=0,z=0,count=0;
  for(let h=0;h<8;h++)for(let s=0;s<3;s++){
   if(h&(1<<s))continue;
   let a=scalar[q+D[h]],b=scalar[q+D[h]+delta[s]];
   if((a<0)===(b<0))continue;
   let t=a/(a-b);x+=(h&1)+(s===0?t:0);y+=((h>>1)&1)+(s===1?t:0);z+=((h>>2)&1)+(s===2?t:0);count++
  }
  let p=V((i+x/count)*step-1.45,(j+y/count-2)*step,(k+z/count-18.5)*step);
  let index=ids[q]=positions.length/3;
  let color=coat(p.x,p.y,p.z);
  point(p.clone(),color,36);
  for(let a=0;a<3;a++)if((scalar[q+delta[a]]<0)!==neg){
   let s=delta[(a+1)%3],t=delta[(a+2)%3],A=ids[q-s],B=ids[q-s-t],C=ids[q-t];
   if(min(A,B,C)<0)continue;
   if(neg)ix.push(index,A,B,index,B,C);else ix.push(index,C,B,index,B,A)
  }
  if(p.y>.11&&p.x<1.44&&q>stride&&q<N-stride){
   let norm=V(scalar[q+1]-scalar[q-1],scalar[q+nx]-scalar[q-nx],scalar[q+stride]-scalar[q-stride]).normalize();
   pelt.push([p,norm,color])
  }
 }
 flush();
 for(let [p,n,c] of pelt){
  for(let l=0;l<3;l++){
   let a=p.clone().add(V(r(-.018,.018),r(-.018,.018),r(-.018,.018)));
   let b=a.clone().addScaledVector(n,r(.011,.02)).add(V(r(-.025,.002),r(-.029,-.012),r(-.008,.008)));
   let m=positions.length/3;
   let u=atan2(n.z,n.x)/TAU+.5,v=Math.acos(clamp(n.y,-1,1))/PI;
   point(a,c,44,u,v);point(a.clone().add(V(.004,.003,.004)),c,44,u,v);point(b,shade(c,1.023),44,u,v);ix.push(m,m+1,m+2)
  }
 }
 for(let s of [-1,1]){
  orb(1.389,1.256,s*.173,.069,.036,.023,0x655348,24,14);
  eye(1.398,1.258,s*.18,.027);
  for(let j=0;j<15;j++){
   let p=V(r(1.51,1.638),r(1.078,1.124),s*.124);
   beam(p,p.clone().add(V(r(.02,.068),r(-.037,.014),s*r(.03,.097))),.0014,0xd2c6b3,24,.0003,4)
  }
  orb(1.14,1.445,.211*s,.042,.057,.021,0x988576,24,14);
  pipe([[1.413,1.061,.144*s],[1.567,1.051,.127*s],[1.684,1.058,.089*s]],.0054,0x7a6a61,24,13,6);
  for(let x of [-.533,.976])for(let i=-2;i<=2;i++)beam(V(x,.081,.23*s+.053*i),V(x+.049,.038,.23*s+.053*i),.013,0x5d5247,36,.004,5)
 }
 orb(1.705,1.153,0,.069,.059,.094,0x413936,24,22);
 for(let s of [-1,1])orb(1.761,1.161,s*.047,.013,.014,.022,0x1d1a19,24,14)
}
