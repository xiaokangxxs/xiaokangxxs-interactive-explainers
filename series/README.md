# 小康看懂卡 · 三个系列的第一张

![实际卡内场景：等高线、房号确认和雪道盲区](preview.jpg)

下载并解压项目，在浏览器打开本目录的 `index.html`。也可以只带走其中一个 HTML 文件，离线打开，一张就是一份完整的练习。GitHub 的源码预览不会执行卡片，请先下载文件。

| 系列 | 正面：动手找答案 | 背面：换个场景 | 单张文件 |
|---|---|---|---|
| 学生教材 | 拖动滑块，从同一座山的俯视图转到立体图，比较两侧坡度 | 山顶偏到另一侧，哪个坡更陡？ | [contours.html](contours.html) |
| 英语口语学习 | 听酒店前台报房号，没听清时请对方确认 | 火车站换成了站台号，练习逐位核对 | [room-number.html](room-number.html) |
| 滑雪教程 | 从上坡望下去，观察凸坡如何遮住停留的人 | 两个人都能被看见，谁还会挡住别人？ | [ski-stop.html](ski-stop.html) |

### 首批扩充 · 2026-12-18

教材： [杠杆](lever-arm.html)、[漂浮与排水](floating-block.html)；英语口语：[拼写确认](spell-it.html)、[询问座位](seat-taken.html)、[询问取物地点](pickup-counter.html)；滑雪：[关闭标识](trail-closure.html)、[并道观察](trail-merge.html)。

新增口语卡的示范音频由 CMU Flite 本地合成，只用于对照跟读。滑雪卡为判读练习，不替代雪场现场指引。

开发：更新本目录的卡片目录和题目数据后运行 `python3 scripts/build_series.py`，再运行 `python3 scripts/check.py`。原版根目录和三张首发卡保持独立。

### 卡片怎样工作

- 点击选项获得解释，选错可以重试。「翻到背面」可直接换题，「重来」回到最初状态。键盘用 Tab、Enter 或空格；地形滑块也支持方向键。
- 图景由 SVG、投影计算与分层插图绘制，卡面用 CSS 3D 翻转。开启系统的减少动态效果后，操作直接切换到结果。不是实时物理模拟，也不需要 WebGL。
- 英语卡含 7 句 CMU Flite 合成英语音频，可慢听、看原句、跟读；不使用麦克风，不上传或评分。设备不支持 MP3 时仍可看文字。
- 首发对照配图为同目录的 `preview.jpg`。首发三张单卡不依赖该图片或其他文件。不会自动发起网络请求，只有手动访问资料链接时才需要联网。

### 内容核对

地形为原创教学模型。等高距 50 米，两侧都是从 100 米上升到 300 米。俯视时正面 A、B 的水平距离分别为 400、800 米，背面为 750、450 米。比较的是平均坡度，不是徒步耗时或难度。参考 [USGS 地图符号说明](https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide)。

滑雪卡只讨论停留位置和视线，不教授动作。避开狭窄和视线受限处，不能挡住通行。实际以当地雪场标识、教练与巡逻人员指引为准。参考 [FIS 第 6、8 条](https://assets.fis-ski.com/f/252177/49280306c8/fis-code-of-conduct-for-skiers-and-snowboarders-en.pdf) 与 [NSAA 安全守则](https://www.nsaa.org/nsaa/safety/)。
