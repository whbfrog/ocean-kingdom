<button id="board" data-symbol="coaster">鹦鹉过山车</button>
<section id="wings" aria-label="鹦鹉过山车" hidden>
 <div id="wingTools">
  <button id="leaveWing" aria-label="下车返回园区" data-symbol="back">回园区</button>
  <button id="wingMute" aria-label="乘车音效" aria-pressed="true"></button>
  <button id="wingLight" aria-label="切换昼夜" data-symbol="sun"></button>
  <button id="wingScreen" aria-label="全屏" data-symbol="full"></button>
  <button id="wingXR" hidden>进入 VR</button>
  <button id="wingHide" aria-label="隐藏乘车面板" data-symbol="down"></button>
 </div>
 <section id="platform">
  <div class="wingHead"><div><small>雨林飞翔　/　宽翼列车</small><h2>鹦鹉过山车</h2></div><span id="profile"></span></div>
  <div class="wingFacts"><b>1,278 <i>米全程</i></b><b>50 <i>米最高点</i></b><b>108 <i>公里 / 时</i></b><b>3 <i>次翻转</i></b></div>
  <div id="seats" role="group" aria-label="选择视角">
   <button data-place="-1">前排左翼</button><button data-place="1">前排右翼</button><button data-place="-2">末排外侧</button><button data-place="0">车头机位</button>
  </div>
  <div class="wingPrefs"><button id="wingPace" data-symbol="clock" aria-label="切换单圈时长"><span>标准 2:00</span></button><button id="steady" aria-pressed="false">减弱震动</button></div>
  <button id="launchWing" data-symbol="play"><span>发车</span></button>
  <p id="wingHelp">拖动画面环顾四周，空格暂停。模拟包含高速俯冲和翻转。</p>
 </section>
 <div id="inFlight" hidden>
  <div id="telemetry"><span><b id="kmh">0</b> km/h</span><span><b id="elevation">5</b> m</span><span><b id="gravity">1.0</b> G</span></div>
  <div id="wingStrip">
   <button id="wingHold" aria-label="暂停"></button>
   <div class="flightBody"><div><strong id="sectionName">出站</strong><span id="wingElapsed"></span></div><div id="progressWing"><b></b></div></div>
   <button id="wingSkip" title="直达坡顶" data-symbol="skip">到坡顶</button>
   <button id="wingView" title="切换座位" aria-label="切换座位" data-symbol="chair"></button>
   <button id="wingReset" aria-label="重新选座" title="重新选座" data-symbol="replay"></button>
  </div>
 </div>
 <div id="seatNote" role="status" hidden></div>
 <button id="wingShow" data-symbol="up" aria-label="显示乘车面板" hidden></button>
</section>
