const fs=require("fs"),p=require("path");process.chdir(__dirname);
const read=name=>fs.readFileSync(name,'utf8'),part=(file,a,b)=>{let str=read('../'+file+'.js'),i=str.indexOf(a),j=b?str.indexOf(b,i+1):str.length;if(i<0||j<0)throw Error(a);return str.slice(i,j)};
const engine=part('core','(()=>{','const common=')
 .replace('47,1,.16,2600','68,1,.065,2100')
 .replace("light=V(-.56,.87,.35)","light=V(-.64,.91,.37)")
 .replace('const canvas=document.querySelector', "const seatLink=location.hash==='#ride'||location.search.includes('seatview');const lean=location.search.includes('lite')||(navigator.deviceMemory||8)<6;const canvas=document.querySelector")
 .replace("antialias:true","antialias:!lean")
 .replace("let ratio=rt/rb,key='c'+n+","let open=rb<.082&&rt<.086,ratio=rt/rb,key=(open?'o':'c')+n+")
 .replace('T.CylinderGeometry(ratio,1,1,n)','T.CylinderGeometry(ratio,1,1,n,1,open)')
 .replace('place(cache[\'s\'+n]',"if(lean&&n<=12&&w<.148&&h<.19)n=Math.min(6,n);place(cache['s'+n]")
 .replace("g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();",`g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
 const n=g.getAttribute('normal');
 g.setAttribute('normal',new T.Int8BufferAttribute(Int8Array.from(n.array,v=>Math.round(v*127)),3,true));
 g.setAttribute('paint',new T.Uint8BufferAttribute(Uint8Array.from(colors,(v,i)=>i%4===3?v:Math.max(0,Math.min(255,Math.round(v*193)))),4));
 g.setAttribute('uv',new T.Uint16BufferAttribute(Uint16Array.from(uv,v=>Math.round(65535*v)),2,true));
 for(let attr of [...Object.values(g.attributes),g.index])attr.onUpload(function(){this.array=null});
 `)
 .replace('g.setAttribute(key,new T.Float32BufferAttribute(arr,n));',"if(key==='position')g.setAttribute(key,new T.Float32BufferAttribute(arr,n));");
const base=[
 part('icons','function antler','function whaleHall'),
 part('icons','function umbrella','function avenue'),
 part('icons','// The landmark bends','for(let i=0;i<15;i++){let x=').replace('// The landmark bends','function monument(){ // The landmark bends').replace('7.6+9*v','6.54+3.7*v').replace('5.45*smooth','4.91*smooth').replace('7+20*v','7+18.3*v').replace('44-12*pow','46-11*pow').replace('44-12*pow','46-11*pow').replace('8+19*t','8+17.4*t')+'}',
 part('reef','function swimmer','function ray').replace('function swimmer(dolphin=false){','function whaleBody(){const dolphin=false;').replace('0x497b97','0x345570'),
 read('rides.js'),
 part('show','function show()').replaceAll('0,-71,','0,-62,').replace('ring(x,.062,z,rad,rad,.175,steel,0,80);','anchoredJets(x,z,rad);').replace('streams.push([x,0,z,','cyl(x,-.38,z,.114,.09,.81,steel,15,6);streams.push([x,0,z,').replace('for(let i=0;i<3;i++)for(let s of [-1,1]){','for(let i=0;i<0;i++)for(let s of [-1,1]){').replace('for(let k=0;k<4500;k++)','for(let k=0;k<0;k++)')
].join('\n');
const park=base.replace('[-5.5,45,-.8],[-2.1,55,-3],[3.5,66,-6],[6.3,69.5,-7]','[-4.44,45,.5],[-1.1,55,1],[3.5,66,.4],[4.76,69.5,.3]')
 .replace('4.91*smooth','3.63*smooth').replace('2.7*smooth','1.38*smooth')
 .replace('(.151+.125*j/9)','(.115+.142*j/9)').replace('.647+i*.023','.588+i*.026')
 .replace('pow(t,19)','pow(t,27)').replace('7+18.3*v','7+20*v').replace('46-11*pow','45-13*pow').replace('8+17.4*t','8+18*t').replace('46-11*pow','45-13*pow');
const code=[read('../three.js'),engine,read('finishings.js'),read('surface.js'),park,...['wing-light','wing-track','wing-rail','wing-site','wing-valley','wing-train','wing-audio','wing-drive','plan','collide','botany','grounds','swim','wildlife','pinnipeds','sculpt','creatures','behavior','habitats','facade','rooms','guests','visitor','voices','music','soundtrack','encounter','controls','film'].map(k=>read(k+'.js'))].join('\n');
const doc=read('layout.tpl').replace('<!--wing-style-->',()=>'<style>'+read('wing.css')+'</style>').replace('<!--wing-panel-->',()=>read('wing.tpl')).replace('<!--inline-->',()=>'<script>\n'+code.replace(/<\/script/gi,'<\\/script')+'\n})();\n</script>');
fs.writeFileSync('../../index.html',doc);console.log(doc.length);
