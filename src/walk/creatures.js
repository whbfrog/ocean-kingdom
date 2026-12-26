// Local metres, X toward the muzzle, Y up. Joints only rotate child meshes.
function joint(g,parent,x,y,z,build=null){
 let q=new T.Group();parent.add(q);q.position.set(x,y,z);if(build)batch(q,build,g.m);return q
}
function creature(g,o,name,c,radius,span){
 let a={g,o,name,c,radius,span,stamp:-500,variant:0};
 (g.animals??=[]).push(a);o.userData.critter=a;star(g,o);return a
}
function aimPoint(a){
 let p=a.c().clone();a.o.updateWorldMatrix(true,false);
 return a.o.localToWorld(p)
}
function lifeTime(a,t){
 let v=t-a.stamp;
 return v>=0&&v<6?v:99
}
function envelope(u,inTime,off,dur){return smooth(u/inTime)*(1-smooth((u-off)/dur))}
function lid(t,p){return .13+.87*(1-bell((((t+p)%5.37)-1.3)*16))}
function glintEyes(g,parent,x,y,z,s,outer,iris){
 let eyes=[];
 for(let side of [-1,1]){
  let e=joint(g,parent,x,y,z*side,()=>{
   orb(.0,0,0,s*1.15,s,s*.68,outer,24,13);
   orb(.16*s,0,.32*s*side,s*.86,s*.86,s*.66,iris,24,14);
   orb(.27*s,0,.57*s*side,s*.62,s*.665,s*.541,0x110e0b,37,16);
   orb(.61*s,.32*s,.952*s*side,s*.178,s*.14,s*.133,0xf5ffff,3,10)
  });
  eyes.push(e)
 }
 return f=>{for(let e of eyes)e.scale.y=f}
}
function featherLeaf(a,b,width,arch,c,k=38,n=7){
 let w=b.clone().sub(a),l=w.length(),cross=V(-w.y,w.x,0).normalize();
 grid(4,n,(u,v)=>{
  let h=(2*u-1),size=pow(sin(PI*(v*.96+.02)),.59);
  return a.clone().addScaledVector(w,v).addScaledVector(cross,width*h*size).add(V(0,0,arch*size*(1-h*h)))
 },(u,v)=>shade(c,.76+.19*v+.12*sin(PI*u)),k);
}
function turtleModel(g,o){
 // A tessellated carapace with separate costal, marginal and vertebral scutes.
 const hide=0x747052,ivory=0xe4d6a6;
 let dome=(x,z)=>{
  let k=sqrt(max(0,1-x*x-z*z)),y=.068+.226*pow(k,1.13)+.031*x;
  return V(.598*x,y,.447*z*(.96+.19*x))
 };
 batch(o,()=>{
  grid(62,21,(u,v)=>dome(cos(TAU*u)*v,sin(TAU*u)*v),0x8f793d,42);
  function shield(vertices,c){
   let cx=0,cz=0;
   for(let [x,z] of vertices){cx+=x;cz+=z}cx/=vertices.length;cz/=vertices.length;
   grid(vertices.length*5,9,(u,v)=>{
    let q=u*vertices.length,i=floor(q)%vertices.length,n=(i+1)%vertices.length,p=q-floor(q);
    let X=mix(cx,mix(vertices[i][0],vertices[n][0],p),v*.987);
    let Z=mix(cz,mix(vertices[i][1],vertices[n][1],p),v*.987);
    let r=hu(X,Z);if(r>.999){X*=.999/r;Z*=.999/r}
    return dome(X,Z).add(V(0,.005+.014*(1-pow(v,3)),0))
   },(u,v)=>shade(c,.93+.108*pow(v,6)+.012*cos(16*v)),40)
  }
  let edges=[-.865,-.559,-.196,.204,.562,.855];
  for(let j=0;j<5;j++){
   let a=edges[j],b=edges[j+1],m=(a+b)*.5,u=.24*sqrt(1-a*a),v=.24*sqrt(1-b*b),q=.37*sqrt(1-m*m);
   shield([[a,-u],[m,-q],[b,-v],[b,v],[m,q],[a,u]],pick([0x79602e,0x766234,0x55572b,0x65532a]));
   for(let s of [-1,1]){
    let ang=x=>s*sqrt(max(0,.87*.87-x*x));
    shield([[a,s*u],[m,s*q],[b,s*v],[b,ang(b)],[m,ang(m)],[a,ang(a)]],pick([0x61512f,0x62522d,0x6d6631,0x766632]))
   }
  }
  for(let j=0;j<24;j++){
   let a=TAU*j/24,b=TAU*(j+1)/24,m=(a+b)/2;
   shield([[.866*cos(a),.866*sin(a)],[cos(a),sin(a)],[cos(m),sin(m)],[cos(b),sin(b)],[.866*cos(b),.866*sin(b)]],pick([0x937138,0x6a6134,0x7b6434]))
  }
  orb(0,.046,0,.591,.119,.427,ivory,42,40);
  pipe([[-.461,.029,0],[-.587,.03,0],[-.688,.034,0]],v=>.035*(1-v),hide,41,12);
 });
 let head=joint(g,o,.386,.04,0,()=>{
  body([[-.124,0,.05,.061],[.05,-.006,.076,.098],[.198,.019,.072,.093],[.284,.043,.108,.119],[.385,.045,.091,.102],[.458,.011,.064,.069],[.476,-.004,.006,.035]],hide,41,23);
  orb(.328,-.014,0,.141,.053,.094,0xdacf99,42,21);
  for(let s of [-1,1]){
   pipe([[.356,.009,.102*s],[.411,-.014,.086*s],[.47,-.018,.034*s]],.005,0x332620,37,12);
   orb(.438,.059,s*.044,.011,.008,.01,0x2e251b,37,9)
  }
 });
 let blink=glintEyes(g,head,.368,.069,.096,.025,0xc1b373,0x755d34);
 let flippers=[];
 for(let s of [-1,1])for(let front of [true,false]){
  let a=joint(g,o,front?.279:-.324,.052,s*(front?.218:.226),()=>{
   grid(20,23,(u,v)=>{
    let w=pow(max(0,1-v),.56)*(.075+.091*sin(v*PI));
    let x=front?-.058*v-.266*v*v:-.324*v;
    return V(x+w*cos(TAU*u),.038*sin(TAU*u)*(1-v*.75)-.074*sin(PI*v),s*((front?.598:.261)*v+.042*(1-v)*sin(PI*v)))
   },(u,v)=>sin(TAU*u)>.0?hide:ivory,41)
  });flippers.push([a,s,front])
 }
 return (time,speed,wave)=>{
  let k=time*2.47+speed;
  for(let [q,s,front] of flippers){
   q.rotation.x=s*(front?.066+.487*sin(k)+.22*wave:.194*cos(k+.48));
   q.rotation.y=s*(front?.264*cos(k)+.054:-.23+.2*sin(k));
   q.rotation.z=front?.145*sin(k+.941):.174*sin(k)
  }
  head.rotation.z=.132+.138*sin(.64*time+speed)+.294*wave;
  head.rotation.y=.165*sin(time*1.14+speed)+.239*wave;blink(lid(time,speed))
 }
}
function pelicanModel(g,o,col=0xece9d9){
 let coal=0x333439,feet=0xc38359;
 let torso=joint(g,o,0,.519,0,()=>{
  body([[-.799,.229,.003,.038],[-.523,.147,.14,.162],[-.19,.071,.259,.28],[.166,.063,.292,.302],[.422,.092,.221,.198],[.531,.135,.079,.099]],col,38,23);
  for(let i=-4;i<=4;i++)featherLeaf(V(-.26,.152,i*.031),V(-.846+.007*i*i,.27,i*.037),.079,.013,col);
 });
 for(let s of [-1,1])batch(o,()=>{
  let p=s<0?-.064:.077;
  beam(V(.02,.48,s*.114),V(p-.031,.233,s*.153),.032,feet,24,.029,12);
  beam(V(p-.031,.233,s*.153),V(p+.036,.043,s*.163),.023,feet,24,.026,11);
  orb(p-.03,.227,s*.153,.037,.034,.033,feet,24,12);
  for(let i=-1;i<=1;i++)beam(V(p,.037,s*.16),V(p+.252-.033*abs(i),.018,s*.16+.092*i),.021,feet,24,.011,10);
  orb(p+.135,.026,s*.158,.115,.019,.081,feet,24,14)
 });
 let halfwings=[];
 for(let s of [-1,1]){
  let wing=joint(g,torso,.244,.123,s*.187,()=>{
   orb(-.357,.037,.053*s,.484,.182,.107,0xe8e6dc,38,19);
   for(let j=0;j<11;j++){
    let f=j/10;
    featherLeaf(V(-.26+.291*f,.008,s*.088),V(-1.027+.34*f,.151-.27*f,s*.124),.056,.026*s,shade(coal,.86+.29*f))
   }
   for(let layer=0;layer<3;layer++)for(let j=0;j<12;j++){
    let t=j/11,k=.154*layer/3;
    featherLeaf(V(.016-.54*t,.138-k,(.089+.051*sin(t*PI))*s),V(-.235-.61*t,.008-k+.16*t*t,(.125+.066*sin(t*PI))*s),.059,.027*s,shade(col,r(.88,1.038)),38,5)
   }
  });halfwings.push([s,wing])
 }
 let neck=joint(g,torso,.335,.073,0,()=>{
  pipe([[.0,0,0],[.105,.141,0],[.058,.297,0],[-.054,.532,0],[.021,.738,0],[.165,.776,0]],v=>.132-.054*v+.026*bell((v-.89)*8),col,38,36,21);
  for(let s of [-1,1])for(let j=0;j<12;j++)
   featherLeaf(V(.024,.61,s*.061),V(-.092-r(.073,.11),.616-.22*j/12,s*.081),.027,.013*s,0xe1dcc4,38,4)
 });
 let head=joint(g,neck,.122,.772,0,()=>{
  body([[-.219,.005,.023,.013],[-.118,.019,.122,.111],[.031,.025,.127,.127],[.172,.006,.091,.112],[.221,-.01,.067,.079]],col,38,21);
  body([[.089,-.022,.043,.074],[.23,-.038,.053,.082],[.535,-.067,.039,.073],[.773,-.098,.024,.046],[.861,-.109,.017,.02],[.896,-.146,.009,.007]],0xe5ad70,39,24);
  for(let s of [-1,1]){
   orb(.137,.016,s*.088,.111,.071,.041,0xe4b6b3,39,20);
   pipe([[.148,-.025,.106*s],[.316,-.046,.083*s],[.659,-.078,.063*s],[.837,-.111,.033*s]],.013,0xf2c786,39,23,7)
  }
  for(let j=-8;j<=8;j++)featherLeaf(V(-.065,.101,j*.009),V(-.206+r(-.058,.027),.051-r(0,.061),j*.011),.028,.016,col,38,5)
 });
 let blink=glintEyes(g,head,.135,.03,.126,.028,0xeed2bf,0x6b594d);
 let bill=joint(g,head,.121,-.055,0,()=>{
  body([[-.106,-.019,.023,.049],[.017,-.095,.109,.115],[.226,-.122,.107,.117],[.447,-.079,.058,.089],[.69,-.077,.018,.039],[.738,-.076,.008,.019]],0xe9bd7d,39,23);
  for(let s of [-1,1])pipe([[-.076,.022,s*.094],[.095,-.015,s*.121],[.447,-.039,s*.083],[.739,-.076,s*.028]],v=>.014-.006*v,0xd5947d,39,19);
  orb(.231,-.028,0,.322,.015,.088,0x995454,24,19)
 });
 return (t,k,react,phase,mode)=>{
  let u=t*.64+k,preen=bell((sin(t*.31+k)-.95)*8)*(1-react);
  let call=phase<5?bell((phase-.61)*5)+.84*bell((phase-1.11)*5):.24*pow(max(0,sin(u*1.47)),12);
  let spread=mode===1?react:.22*react+.09*bell((sin(.51*u)-.91)*14);
  torso.rotation.z=.047*sin(u)+react*.037;
  neck.rotation.z=-.11+.116*sin(.83*u)+.28*react-.21*preen;
  neck.rotation.y=.36*sin(u*.65)-1.32*preen-.39*react;
  head.rotation.y=.47*sin(u)-.42*react-.74*preen;
  head.rotation.z=-.149+.169*cos(u*.81)+.36*call-.82*preen;
  head.rotation.x=.127*sin(u*.811)+react*.13;
  bill.rotation.z=-.018-.526*call;bill.scale.y=1+.77*call;
  for(let [s,w] of halfwings){w.rotation.y=s*(.16*spread+.026*sin(u));w.rotation.x=-s*spread*(.79+.46*sin(t*7.4));w.rotation.y+=s*1.043*spread;w.rotation.z=-spread*(.61+.49*sin(t*7.4));w.scale.x=1+.27*spread}
  blink(lid(t,k))
 }
}
