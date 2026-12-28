# 环海漫步 · Ocean Kingdom

从水母天幕下出发，走到湖边，穿过鲸鲨馆的玻璃隧道。沿路可以探访 16 处动物展区与剧场，在池边跟看海豚母子，或坐在看台前看三只海狮接力顶球。

**[下载离线游园网页](https://github.com/whbfrog/ocean-kingdom/raw/refs/heads/main/index.html)**　·　[原版游园演示](https://github.com/whbfrog/ocean-kingdom/releases/download/v1.0.0/ocean-kingdom-1080p.mp4)　·　[操作说明](使用说明.md)

![海洋大街、鲸鲨馆、动物近景与夜间水幕](预览.jpg)

## 新增鹦鹉过山车

按 **R** 或打开 **场馆地图 → 鹦鹉过山车 → 上车选座**。也可以步行到站台入口。选前排左翼、前排右翼、末排外侧或车头机位，点 **发车**，标准圈约两分钟。按 **J** 直达坡顶，拖动环顾，空格暂停，按 **M** 下车回地图。

![车头视角越过提升坡](过山车预览.jpg)

[乘车说明与重建依据](过山车说明.md)　·　[标准画面](标准画面对照.jpg)　·　[轻量画面](轻量画面对照.jpg)

## 开始游园

下载上方的 HTML 文件，用支持 WebGL 2 的浏览器打开。也可以下载仓库后双击 `index.html`。首次打开时，浏览器需要几秒钟来生成场景。模型、纹理和声音均由代码在本地生成，无需联网。

| 操作 | 键鼠或触屏 |
| --- | --- |
| 移动与转头 | WASD 或左侧摇杆，拖动画面环顾四周 |
| 导航 | M 或「场馆地图」，选择「步行前往」或「直达门口」 |
| 看动物 | 进馆后点动物打招呼，按 T 跟看，按 G 互动 |
| 声音 | 首次点击或按键后可听到音乐。B 控制配乐，V 控制动物声音，右上角可分区调节 |
| 昼夜 | L 切换日间、落日和夜景 |

[查看导览图](导览.jpg)　·　[动物近景](动物近景.jpg)　·　[海狮传球](机位对照/09-海狮传球.jpg)　·　[竖屏与配乐](机位对照/08-竖屏与配乐.jpg)　·　[版本对照](机位对照.md)

## 从源码构建

在仓库根目录运行以下命令，仅需 Node.js 即可重新生成网页。

```sh
node src/walk/build.cjs
```

如需运行浏览器测试或导出影片，先安装 Playwright 和 Chromium。导出还需把 FFmpeg、FFprobe 加入系统 PATH。可以用环境变量 `CHROME_PATH` 指定已安装的 Chrome 浏览器。

```sh
npm install --no-save playwright
npx playwright install chromium
node src/walk/verify4.cjs
node src/walk/tour4.cjs
```

影片按 1920 × 1080、30 帧每秒渲染，缓存目录为 `work/frames3`。请给临时帧和成片预留约 2 GB 磁盘空间。渲染中断后可继续，修改场景后请设置环境变量 `OVERWRITE=1` 重新渲染。

```sh
node src/walk/render.cjs
node src/walk/foley.cjs
node src/walk/finish.cjs
```

## 关于场景

这是参考珠海海洋主题乐园公开资料制作的非官方三维作品。园区比例、展馆布局、动物活动和演出均为模拟，不能作为现场导航或演出安排。程序内含 [Three.js](https://threejs.org/) r180，保留了[原始许可声明](src/three.js)。
