const {chromium}=require('playwright');
require('node:fs').mkdirSync('work',{recursive:true});
const path=require('path');
module.exports=async (w,h)=>{
  let b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,args:[...(w>=1500?[]:['--in-process-gpu','--renderer-process-limit=1']),'--disable-crash-reporter','--disable-features=Translate,MediaRouter','--js-flags=--max-old-space-size=142 --max-semi-space-size=4 --expose-gc','--disable-extensions','--disable-component-update','--disable-background-networking','--disable-gpu-shader-disk-cache','--disable-background-timer-throttling','--disable-renderer-backgrounding','--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-gpu-vsync','--no-first-run']});
  let page=await b.newPage({viewport:{width:w,height:h}});
  page.on('console',m=>console.log(m.text().slice(0,1600)));page.on('pageerror',m=>console.error(m.stack));
  console.log(await page.evaluate(()=>{let gl=document.createElement('canvas').getContext("webgl2");let info=gl&&gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);gl?.getExtension('WEBGL_lose_context')?.loseContext();return info}));
  return {b,page}
}
if(require.main===module)module.exports(900,500).then(({b})=>b.close())
