// Four seats per row, suspended on either side of a bogie. Local forward = -Z.
function wingTrain(){
 const navy=0x0c2e60,bluePaint=0x144f87,black=0x182634,red=0xce3931,orange=0xf59624,lemon=0xffca3f;
 function seat(x,j){
  local(x,0,0,0,()=>{
   box(0,-.192,.073,.704,.189,.695,black,56);
   box(0,.33,.273,.707,1.192,.228,navy,56);
   orb(0,.052,.137,.332,.207,.34,0x1d2833,0,12);
   orb(0,.49,.144,.315,.599,.161,0x20344a,0,12);
   orb(0,.894,.155,.284,.319,.183,lemon,56,13);
   // Moulded wrap-around head rest and over-the-shoulder harness.
   for(let a of [-1,1]){
    orb(.306*a,.842,.117,.09,.338,.202,navy,56,10);
    orb(.313*a,.262,.086,.083,.36,.311,bluePaint,56);
    pipe([[.26*a,.91,.215],[.246*a,.81,.043],[.25*a,.671,-.163],[.229*a,.451,-.316],[.184*a,.291,-.388],[.091*a,.239,-.367]],v=>.076+.027*sin(PI*v),0xd03324,56,12,7);
    pipe([[.265*a,.585,-.255],[.321*a,.554,-.364],[.313*a,.373,-.471],[.242*a,.315,-.463],[.173*a,.316,-.406]],.026,black,0,9,7);
    beam(V(.291*a,.78,.295),V(.291*a,.746,.201),.082,0x3e4753,57);
    for(let h of [.34,.42,.5])beam(V(.315*a,h,-.47+(h-.39)*.48),V(.315*a,h+.018,-.459+(h-.39)*.48),.029,0x495051,57);
   }
   orb(0,.248,-.352,.23,.096,.105,red,56);
   box(0,.209,-.43,.168,.108,.068,0x3f4241,57);
   box(0,.217,-.472,.111,.053,.012,0xd4ac70,57);
   // Polycarbonate yellow fairing in the next row's line of sight.
   grid(18,12,(u,v)=>{
    let y=v*1.36-.263,w=.088+.253*pow(sin(PI*v),.49);
    return V((2*u-1)*w,y,.38+.171*sin(u*PI)*sin(PI*v))
   },(u,v)=>blend(orange,lemon,.37+.55*v),56);
   for(let s of [-1,1]){
    pipe([[s*.328,.33,.326],[s*.337,.92,.292],[s*.279,1.11,.25],[s*.104,1.169,.241],[0,1.17,.24]],.047,navy,56,9,7);
    orb(s*.059,.391,.557,.019,.026,.011,black,0,7);
    box(s*.212,.724,.486,.094,.181,.023,0x247aa4,56)
   }
  })
 }
 function bogie(){
  orb(0,.29,.068,1.11,.265,.95,0x194074,56,17);
  orb(0,.49,.014,.858,.241,1.019,0xb4271d,56,17);
  for(let s of [-1,1]){
   for(let z of [-.56,.56]){
    box(s*.98,.009,z,.183,.66,.52,0x4b5253,57);
    for(let h of [-.203,.227])cyl(s*.76,h,z,.142,.142,.184,0x242c2e,0,12,new T.Quaternion().setFromAxisAngle(V(0,0,1),PI/2));
    cyl(s*.964,0,z,.119,.119,.124,0x232523,0,13)
   }
   beam(V(.851*s,.385,.002),V(2.908*s,-.262,.057),.179,0x832820,56,.149,10);
   // Each feather has a separate cambered top, rounded end and a trailing tip.
   for(let i=0;i<9;i++){
    const color=[0xbb2921,0xd9371b,0xf15b1d,0xf8aa31,0xeabc39,0x2d8f75,0x196792,0x134381,0x253974][i];
    let x=1.047+i*.229;
    grid(8,8,(u,v)=>{
     let a=(u-.5)*2,w=.057+.179*pow(sin(v*PI),.53);
     return V(s*(x+a*w+.19*v),-.16-.113*i/8+.089*(1-a*a)*sin(v*PI)+.116*v*v,-.973+i*.047+v*(1.95-.049*i))
    },(u,v)=>shade(color,.88+.128*sin(v*PI)),56)
   }
   pipe([[.921*s,.257,-.927],[1.27*s,-.021,-.958],[1.905*s,-.158,-.887],[2.76*s,-.24,-.675],[3.046*s,-.138,-.502]],.085,red,56,13);
   for(let k of [1.735,2.566])seat(k*s)
  }
 }
 function macaw(){
  // Sculpted bonnet, lacquered cheeks and a two-piece curved horn bill.
  grid(36,25,(u,v)=>{
   const a=u*TAU,f=.42+.58*pow(sin(PI*min(v,.9999)),.64),w=(.813-.204*v)*f;
   return V(w*cos(a),.397+1.31*v,-.57-.33*v+(.994-.401*v)*f*sin(a))
  },(u,v)=>blend(0x901f23,0xf04126,smooth(v)),59);
  orb(0,1.281,-.93,.613,.501,.553,0xf13d22,59,26);
  orb(0,.836,-1.415,.297,.204,.265,0x2e2a28,59,18);
  grid(33,28,(u,v)=>{
   let a=u*TAU,k=pow(1-v,.56),lo=sin(a)<0?.58:1;
   return V(.339*k*cos(a),1.11+.328*k*sin(a)*lo+.13*sin(v*PI)-.509*v*v,-1.304-.566*sin(1.998*v))
  },(u,v)=>blend(0xffda84,0x25252b,smooth((v-.354)*3.28)),59);
  for(let i=-2;i<=2;i++){
   const x=.111*i;
   pipe([[x,1.621,-1.17],[x,1.758-.025*i*i,-.921],[1.37*x,1.753-.035*i*i,-.54],[1.62*x,1.635-.04*i*i,-.144]],v=>.108*(1-v*.935),i%2?0xca2b19:0xed4426,59,13,8)
  }
  for(let s of [-1,1]){
   local(.425*s,1.251,-1.298,-s*.723,()=>{
    orb(0,0,0,.295,.225,.119,0xfaf0da,59,24);
    orb(-s*.029,.038,-.109,.119,.119,.039,0x32201a,59,20);
    orb(-s*.029,.038,-.133,.091,.091,.023,0xe6a136,59,17);
    orb(-s*.029,.038,-.148,.064,.074,.022,0x0b151b,59,17);
    orb(-s*.042,.072,-.166,.017,.02,.011,0xfff8e3,3,9);
    for(let i=0;i<3;i++)pipe([[.06*s,-.043-i*.039,-.105],[.13*s,-.037-i*.036,-.095],[.223*s,-i*.042,-.063]],v=>.008*(1-v*.7),0x803325,59,7,5);
    pipe([[-.226*s,.111,-.039],[-.096*s,.201,-.055],[.088*s,.194,-.046],[.242*s,.109,-.02]],v=>.037*(1-.67*v),0xa82617,59,12,6);
   });
   orb(s*.197,1.335,-1.56,.026,.036,.019,0x704128,59,10);
   for(let i=0;i<5;i++)pipe([[.34*s,.89,-.96],[.57*s,.9+i*.074,-.733],[.66*s,1.17+i*.055,-.321],[.39*s,1.19+i*.079,.31]],v=>.113*(1-v*.86),[red,orange,lemon,0x22a07d,bluePaint][i],56,10,8);
   orb(s*.758,.487,-.728,.257,.126,.262,0x153253,59,14);
   for(let i=0;i<3;i++)orb(s*(.678+i*.084),.51,-.975+.023*i,.039,.048,.04,0xffdc92,3,9)
  }
 }
 for(let i=0;i<8;i++){
  const row=new T.Group();motion.add(row);aviary.rows.push(row);
  if(i===0){batch(row,bogie);let bird=new T.Group();row.add(bird);batch(bird,()=>local(0,.109,.12,0,macaw,.825));aviary.bird=bird}
  else row.add(aviary.rows[0].children[0].clone())
 }
 fx.push(t=>{
  const s=ride.on?ride.state.s:wing.state((t+48)%125).s;
  aviary.values.s=s;
  aviary.bird.visible=!(ride.on&&ride.seat===0&&(ride.chosen||ride.mode!=='ready'));
  for(let i=0;i<8;i++){
   const row=aviary.rows[i],f=wing.frame(s-i*wing.span);
   row.position.copy(f.p);row.quaternion.copy(f.q);
   row.visible=!ride.on||ride.seat!==0||i>0||ride.mode==='ready'&&!ride.chosen
  }
  aviary.jetTime.value=s-wing.tags.splash+15;
  aviary.spray.visible=aviary.jetTime.value>-19&&aviary.jetTime.value<72
 })
}
