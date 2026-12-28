<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>环海漫步 · 第一人称游园</title>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
:root{--ink:#0b2937;--lime:#c7f6d9;--edge:rgba(255,255,255,.18);--ui:rgba(10,31,43,.9);--gap:max(16px,env(safe-area-inset-bottom));--small:#bbd0d6}
body{margin:0;overflow:hidden;color:white;background:#0b2937;font:14px/1.55 "Microsoft YaHei","PingFang SC",sans-serif;user-select:none}
button{color:inherit;font:inherit;cursor:pointer;border:0;background:none;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;transition:background .15s,color .15s}
button:focus-visible{outline:2px solid #4dc9ab;outline-offset:2px}
button:hover{background:#ffffff18}
svg{display:block;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;width:20px;height:20px}
canvas{display:block;width:100vw;height:100dvh;outline:none;touch-action:none;cursor:grab}canvas:active{cursor:grabbing}
[hidden],.film #app,.film #boot{display:none!important}
#boot{position:fixed;inset:0;z-index:20;display:grid;place-items:center;background:radial-gradient(ellipse at top,#196a80,#062233);transition:opacity .44s;pointer-events:none}
#boot b{position:absolute;width:44px;height:44px;border:2px solid #b7efe0;border-radius:50%;animation:pulse 1.8s infinite}
#boot b:nth-child(2){animation-delay:-.6s}#boot b:nth-child(3){animation-delay:-1.2s}
@keyframes pulse{0%{transform:scale(.14);opacity:.1}30%{opacity:1}100%{transform:scale(1.81);opacity:0}}
#app{position:fixed;inset:0;pointer-events:none}
#bottom{position:absolute;bottom:var(--gap);left:50%;transform:translateX(-50%);width:min(710px,calc(100% - 28px));display:flex;align-items:center;flex-direction:column;gap:10px}
#bottom>*{pointer-events:auto}#bottom .hints{pointer-events:none}
.hints{padding:6px 16px;border:1px solid var(--edge);border-radius:14px;background:#0a1e2bba;backdrop-filter:blur(9px);font-size:12px;letter-spacing:.3px;text-align:center}
.dock,#info,#routeBar,#unhide{display:flex;align-items:center;gap:9px;min-height:60px;border-radius:22px;background:var(--ui);backdrop-filter:blur(20px);padding:8px 10px;border:1px solid var(--edge);box-shadow:0 8px 24px #071b2333}
.dock button,#routeBar button,#unhide{border-radius:15px;height:43px;padding:0 13px}
.dock .circle,#info .circle,#sheet .circle{width:39px;height:39px;flex-shrink:0;padding:0;border-radius:100%}
.dock .major,.main{color:var(--ink);background:var(--lime);font-weight:700}
button.major:hover,.main:hover{background:white}
.dock i{height:22px;width:1px;background:var(--edge)}
#here{display:flex;align-items:center;justify-content:flex-start;gap:9px;min-width:145px;text-align:left}
#here>svg{width:24px;height:24px;color:#a3ebcf}
#here small,#routeBar small{display:block;color:var(--small);font-size:11px}
#here strong{display:block;font-size:14px}
#info{padding:14px 18px;align-items:flex-start;width:min(523px,100%);gap:12px}
#info h2{margin:0 0 4px;font-size:17px;color:#c6f6db;letter-spacing:.5px}
#info p{font-size:13px;margin:0;line-height:1.71;color:#edf5f6}
#info .circle{height:24px;width:24px}
#routeBar{min-height:48px;padding:6px 9px;gap:16px;font-size:13px}
#routeBar button{height:33px;background:#fff1;padding:2px 10px}
#distance{text-align:center}
#sheet{z-index:3;position:absolute;inset:auto 50% var(--gap) auto;transform:translateX(50%);pointer-events:auto;width:min(982px,calc(100% - 32px));height:min(642px,calc(100dvh - 42px));background:#f6f7f2;color:var(--ink);border-radius:25px;box-shadow:0 18px 70px #02182070;overflow:hidden;display:grid;grid-template-columns:56% 44%;grid-template-rows:auto minmax(0,1fr) auto}
#shade{position:absolute;inset:0;pointer-events:auto;background:#02192252;backdrop-filter:blur(3px)}
#sheet header{display:flex;align-items:center;justify-content:space-between;grid-column:1/-1;padding:13px 19px 12px 24px;border-bottom:1px solid #13374016;gap:12px}
header h2{font-size:19px;margin:0}header span{margin-right:auto;font-size:12px;color:#617877}
#sheet .circle:hover{background:#123b4814}#sheet .circle svg{width:23px;height:23px}
#map{position:relative;overflow:hidden;background:#dfeade;border-right:1px solid #12333a10}
#map svg{width:100%;height:100%;stroke:none}
#map text{font-family:"Microsoft YaHei",sans-serif;paint-order:stroke;stroke-linecap:round;stroke-linejoin:round}
#map .spot{cursor:pointer}#map .spot:hover rect{stroke:#17ab92;stroke-width:2}
#map .key{position:absolute;bottom:10px;left:12px;font-size:11px;display:flex;gap:12px;padding:6px 12px;border-radius:12px;background:#ffffffde;color:#47666d}
.key span{display:flex;align-items:center;gap:5px}.key span:before{content:"";width:9px;height:9px;border-radius:50%;background:#e85026}.key span+span:before{background:#096a61}
#catalog{padding:5px 11px 12px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#b2c7c2 transparent}
#catalog button{width:100%;border-bottom:1px solid #193e5010;justify-content:flex-start;text-align:left;gap:12px;padding:10px 12px;border-radius:13px}
#catalog button:hover{background:#eaece6}#catalog button.active{background:#d7ede6}
#catalog button.active b{color:#115448}
#catalog b{display:block;font-size:14px}#catalog small{font-size:12px;color:#546e76}
#catalog span:last-child{margin-left:auto;font-size:12px;color:#47636c}
#catalog svg{width:30px;height:30px;stroke-width:1.4;color:#286b68}
#sheet footer{grid-column:1/-1;display:flex;padding:16px 22px;gap:12px;align-items:center;border-top:1px solid #153d5214}
#sheet footer button{height:44px;border-radius:13px;font-weight:700;padding:0 19px;background:#e3eae6}
#sheet footer button.main{color:white;background:#116457}#sheet footer button:hover{filter:brightness(.96)}
#picked{margin-right:auto;font-weight:700;font-size:16px}
#picked small{display:block;color:#5a737b;font-size:12px;font-weight:400}
#stick{display:none;position:absolute;left:23px;bottom:calc(100px + var(--gap));width:88px;height:88px;border:1px solid #fff9;border-radius:50%;background:#071c2445;pointer-events:auto;touch-action:none;place-items:center}
#stick b{width:37px;height:37px;background:#ffffffe0;box-shadow:0 4px 10px #0024;border-radius:50%}
#stick:before{content:"";position:absolute;top:9px;border-style:solid;border-width:0 5px 7px;border-color:transparent transparent white}
#unhide{min-height:38px;padding:0 11px;opacity:.84}
@media(pointer:coarse){#stick{display:grid}body.inRoom #stick{bottom:calc(218px + var(--gap))}}
@media(max-width:680px){
:root{--gap:max(9px,env(safe-area-inset-bottom))}
#bottom{width:calc(100% - 14px);gap:6px}.dock{width:100%;gap:1px;justify-content:space-between;padding:6px;min-height:50px;border-radius:16px}
.dock button,.dock .circle{padding:0;width:33px;height:36px}.dock .major{width:auto;padding:0 9px;font-size:12px;gap:4px}.dock .major svg{width:16px}.dock i{display:none}
#here{min-width:88px;gap:3px;padding:0 3px}#here>svg{width:15px}#here strong{font-size:12px}#here small{font-size:10px}
#info{padding:10px 13px;gap:5px;border-radius:15px}#info p{font-size:12px}#info h2{font-size:15px}
#routeBar{gap:6px;padding:4px 9px;font-size:12px;min-height:42px}
#sheet{width:calc(100% - 14px);height:calc(100dvh - 26px);grid-template-columns:1fr;grid-template-rows:auto 49% minmax(0,1fr) auto;border-radius:18px}
#sheet header{padding:5px 11px 5px 15px}header h2{font-size:16px}
#sheet footer{padding:10px 10px 12px;gap:6px;flex-wrap:wrap}#sheet footer button{font-size:13px;padding:0 12px;flex:1;height:39px}
#picked{min-width:100%;font-size:14px;display:flex;align-items:center;gap:10px}#picked small{font-size:11px}
#map .key{font-size:9px;bottom:4px;left:4px;gap:5px;padding:4px 6px}
#catalog{padding:2px 6px}#catalog button{padding:6px 10px}
.hints{font-size:11px;padding:5px 10px}
}
@media(max-height:510px){#sheet{grid-template-columns:54% 46%;grid-template-rows:44px minmax(0,1fr) auto;height:94dvh}#sheet header{padding:3px 14px}#sheet footer{padding:7px 14px}#picked{min-width:0;display:block}#info{padding:8px 12px;max-width:62vw}#stick,body.inRoom #stick{bottom:32%}}
.caption{display:flex;align-items:center;gap:14px;margin-bottom:6px}#info .caption h2{margin:0}#track{background:#a9e7dc1e;color:#abf6e0;font-size:12px;line-height:1.3;padding:5px 11px;border-radius:10px;border:1px solid #a0ddbb66;white-space:nowrap}#track.on{color:#163630;background:#b0efd9}#catalog span:last-child{white-space:nowrap;font-size:11px}
#lost{position:fixed;z-index:50;inset:0;display:grid;place-content:center;gap:12px;background:#092334;color:#e3fff4;text-align:center;padding:18px}#lost button{border:1px solid #90d7be;margin:auto;background:#165248}
#info .caption{gap:6px;flex-wrap:wrap}
#info .caption h2{margin-right:auto}
#hello,#other,#sound,#track{color:#c2f5e4;background:#90e7cc18;border:1px solid #9be4cf4f;line-height:1.25;padding:6px 9px;border-radius:10px;font-size:12px;font-weight:550}
#hello{color:#123730;background:#bdf0d9}
#sound[aria-pressed=false]{color:#a8b8be;background:#94a5a009}
#hello:hover,#other:hover,#sound:hover,#track:hover{background:#e3fff1;color:#152f31}
@media(max-width:580px){#info .caption{gap:4px}#hello,#other,#sound,#track{font-size:11px;padding:6px}#info .caption h2{font-size:14px}body.inRoom #stick{bottom:calc(238px + var(--gap))}}
@media(max-height:510px){#info .caption h2{font-size:13px}#info .caption{margin-bottom:2px}#info p{font-size:11px}#info{max-width:76vw}body.inRoom #stick{bottom:33%}}
#musicBox{pointer-events:auto;display:flex;align-items:center;z-index:1;position:absolute;top:max(16px,env(safe-area-inset-top));right:max(17px,env(safe-area-inset-right));background:#0c2334d9;box-shadow:0 3px 18px #071d2b21;backdrop-filter:blur(15px);border:1px solid #eaf5ff38;border-radius:24px;height:42px;font-size:13px}
#music{border-radius:22px 0 0 22px;gap:8px;height:100%;padding:0 12px 0 14px}
#mixMenu{border-radius:0 22px 22px 0;width:43px;height:100%;position:relative}
#mixMenu:before{content:"";height:18px;width:1px;position:absolute;left:0;background:#ffffff3b}
#mixMenu[aria-expanded=true]{color:var(--lime);background:#ffffff13}
#mixPanel{position:absolute;top:calc(100% + 8px);right:0;padding:14px 17px 13px;max-height:calc(100dvh - 90px);overflow:auto;width:min(290px,calc(100vw - 28px));border-radius:20px;background:#0b2232f5;box-shadow:0 6px 32px #0014264a;border:1px solid #ffffff2b}
#mixPanel header,#mixPanel label,#tracks button{display:flex;align-items:center;justify-content:space-between;width:100%}
#mixPanel header strong{font-size:15px}
#mixPanel label{font-size:13px;margin:11px 0 13px;gap:9px}
#mixPanel input{min-width:60px;flex:1;accent-color:var(--lime);cursor:pointer}
#mixPanel output{min-width:35px;color:var(--lime);text-align:right;font-variant-numeric:tabular-nums}
#tracks button{font-size:14px;border-top:1px solid #ecfbff1b;min-height:48px;gap:10px;text-align:left}
#tracks small{flex:1;color:#b5cbd0;font-size:12px}
#tracks button.active small{color:var(--lime)}
#tracks i{border-radius:12px;width:36px;padding:3px;background:#8f9da5}
#tracks i:after{content:"";display:block;border-radius:50%;background:white;width:15px;height:15px;transition:transform .15s}
#tracks [aria-pressed=true] i{background:#9ee3bd}
#tracks [aria-pressed=true] i:after{transform:translateX(15px);background:#0a3840}
#mixPanel p{font-size:12px;color:#b3cad1;margin:6px 0 0}
#mixClose{width:30px;height:30px;border-radius:50%}
#mixClose svg{width:17px}
#music svg{color:#c1f4d7;width:18px;height:18px}
#music[aria-pressed=false]{background:#142833ce;color:#d3dde2}
#music[aria-pressed=false] svg{color:#d3dde2}
#music[aria-pressed=true] .slash{display:none}
#music b{height:17px;display:flex;align-items:center;gap:2px;margin-left:1px}
#music i{width:2px;border-radius:2px;height:4px;background:#c0f4d5;animation:soundbars .79s ease-in-out alternate infinite}
#music i:nth-child(2){animation-delay:-.62s}#music i:nth-child(3){animation-delay:-.36s}#music i:nth-child(4){animation-delay:-.18s}
#music[aria-pressed=false] b,#music[data-playing="no"] b{display:none}
@keyframes soundbars{0%{height:3px}40%{height:11px}75%{height:6px}100%{height:16px}}
@media(max-width:680px){#musicBox{height:38px;font-size:12px;right:11px;top:max(11px,env(safe-area-inset-top))}#music{padding:0 10px 0 12px}#mixMenu{width:39px}#action{width:auto;min-width:35px;padding:0 4px;font-size:12px;flex-shrink:0}#here{min-width:68px}#here strong{white-space:nowrap}.dock #here>svg{width:14px}}
@media(max-width:397px){#here>svg,.dock #full{display:none}#here strong{display:block;max-width:84px;white-space:normal}.dock .major{padding:0 7px}}
@media(max-width:342px){#here{min-width:55px}.dock .major svg{display:none}}
</style><!--wing-style--></head>
<body><canvas tabindex="0" aria-label="三维步行游园"></canvas>
<div id="lost" role="alert" hidden><strong>三维画面已暂停</strong><span>图形内存不足或渲染中断</span><button id="restore">用省内存模式继续</button></div>
<script>
(function(){
 const ui=document.getElementById('lost'),c=document.querySelector('canvas');
 let boardingPass=null,pending;
 function fallback(){
  clearTimeout(pending);
  let q=new URL(location.href),s=window.walkState?.();q.search='?lite';
  if(boardingPass){
   q.hash='ride';q.searchParams.set('resume',boardingPass)
  }else if(location.hash==='#ride'){
   q.hash='ride';const memo=new URLSearchParams(location.search).get('resume');if(memo)q.searchParams.set('resume',memo)
  }else if(s)q.hash='at='+[s.x,s.z,s.heading,s.tilt].map(x=>x.toFixed(4)).join(',');
  if(q.href===location.href)location.reload();else location.replace(q)
 }
 function pause(e){
  if(location.search.includes('film')||window.lostScene)return;
  window.lostScene=true;ui.hidden=false;
  boardingPass=window.saveRide?.();
  if(!location.search.includes('lite')||(boardingPass&&location.hash!=='#ride')){
   ui.querySelector('span').textContent=boardingPass?'正在恢复座位和乘车进度…':'正在以省内存模式恢复当前位置…';pending=setTimeout(fallback,1200)
  }
 }
 c.addEventListener('webglcontextlost',pause);c.addEventListener('webglcontextcreationerror',pause);
 document.getElementById('restore').onclick=fallback
})()
</script>
<div id="boot"><b></b><b></b><b></b></div>
<div id="app">
<!--wing-panel-->
<div id="musicBox">
<button id="music" type="button" aria-pressed="true" aria-label="背景音乐"><svg viewBox="0 0 24 24"><path d="M9 17V6l12-3v11M9 10l12-3"/><ellipse cx="5.7" cy="17.8" rx="3.3" ry="2.75"/><ellipse cx="17.7" cy="14.8" rx="3.3" ry="2.75"/><path class="slash" d="M3 3l18 18"/></svg><span>音乐开启</span><b aria-hidden="true"><i></i><i></i><i></i><i></i></b></button>
<button id="mixMenu" type="button" aria-label="分区配乐与音量" title="分区配乐与音量" aria-controls="mixPanel" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M4 7h3m5 0h8M4 17h8m5 0h3"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/></svg></button>
<section id="mixPanel" aria-label="配乐设置" hidden>
<header><strong>配乐设置</strong><button id="mixClose" type="button" data-symbol="x" aria-label="收起设置"></button></header>
<label>音乐音量<input id="mixVolume" type="range" min="0" max="100" step="1" value="68"><output id="mixLevel">68%</output></label>
<div id="tracks"></div>
<p id="mixHint"></p>
</section>
</div>
<div id="stick"><b></b></div>
<div id="bottom">
<div class="hints" id="help">WASD 行走　拖动看四周　点地面前往　Shift 快走</div>
<div id="info" hidden><div style="flex:1"><div class="caption"><h2></h2><button id="track">跟看动物</button><button id="hello" hidden>打招呼</button><button id="other" hidden>看海龟</button><button id="sound" aria-label="切换动物声音" aria-pressed="true">声音开</button></div><p></p></div><button class="circle" id="closeInfo" aria-label="收起介绍" data-symbol="x"></button></div>
<div id="routeBar" hidden><span id="direction"></span><span id="distance"></span><button id="speed">快走</button><button id="stop" data-symbol="stop">停止</button></div>
<nav class="dock" id="nav">
<div id="here"><svg viewBox="0 0 24 24"><path d="M12 2C6 2 3 8 6 13l6 9 6-9c3-5 0-11-6-11Z"/><circle cx="12" cy="9" r="2.7"/></svg><div><small></small><strong></strong></div></div>
<button id="atlas" data-symbol="map" class="major">场馆地图</button>
<button id="action">去湖边</button><i></i>
<button id="lighting" aria-label="切换昼夜" title="切换昼夜" data-symbol="sun" class="circle"></button>
<button id="full" aria-label="全屏" title="全屏" data-symbol="full" class="circle"></button>
<button id="hide" aria-label="收起面板" title="收起面板" data-symbol="down" class="circle"></button>
</nav>
<button id="unhide" aria-label="打开面板" data-symbol="up" hidden></button>
</div>
<div id="shade" hidden></div>
<section id="sheet" hidden role="dialog" aria-label="场馆地图">
<header><h2>场馆地图</h2><span>选择目的地</span><button class="circle" data-symbol="x" id="close" aria-label="关闭地图"></button></header>
<div id="map"><svg viewBox="-268 -245 536 575" id="park"></svg><div class="key"><span>我的位置</span><span>目的地</span></div></div>
<div id="catalog"></div>
<footer><div id="picked"></div><button id="quick" data-symbol="pin">直达门口</button><button id="go" class="main" data-symbol="walk">步行前往</button></footer>
</section></div>
<script>if(location.search.includes('film'))document.body.className='film'</script>
<!--inline--></body></html>
