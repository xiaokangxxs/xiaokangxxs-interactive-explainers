<p align="right"><strong>中文</strong> · <a href="README.en.md">English</a></p>

![小康看懂卡 · 观察手记](assets/readme/hero-zh.png)

# 小康看懂卡

**把一个知识点做成一张能动手的立体卡。** 先改变画面，再做选择；翻到背面，换个情境检验刚才的方法。

[**三系列选卡入口（HTML 源文件）**](series/index.html) · [**下载仓库 ZIP**](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/archive/refs/heads/main.zip)

现在能翻开 **31 张卡：教材 11 张 · 口语 10 张 · 滑雪 10 张**。试试[同一张纸怎么折](series/same-whole.html)、[把原来的预约改期](series/move-booking.html)，或[缆车入口怎么求助](series/ask-lift-staff.html)。其余题目按系列放在[卡架](series/index.html)。

下载解压后，双击 `series/index.html`，或单独打开任意一张卡。每张卡底部都能回到卡架或打开下一张。无需安装、账号或联网。GitHub 文件页展示源码，不是在线播放器。当前不使用 GitHub Pages。

## 三系列 · 立体样卡

[![教材、英语口语和滑雪三张立体样卡](series/preview.jpg)](series/)

| 系列 | 样卡 | 亲手做什么 |
| --- | --- | --- |
| 学生教材 | [等高线：哪一面更陡？](series/contours.html) | 拉起山体，再落回同一张地图，比较两侧坡度。 |
| 英语口语学习 | [刚才说的是 13 还是 30？](series/room-number.html) | 听前台报数字，选择确认说法，再换一个场景。 |
| 滑雪教程 | [这里能停吗？](series/ski-stop.html) | 换到上坡来人的视角，辨认狭处和雪包后的视线盲区。 |

滑雪样卡只解释雪道视线与停留原则，不替代雪场标识、巡逻员指令或在场指导。英语音频为离线合成示例，不采集录音。

## 观察手记 · 保留的原版实验

[下载原版单文件 HTML](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/raw/refs/heads/main/index.html) · [浏览器实测](#浏览器实测) · [原理与边界](docs/NOTES.md) · [后续计划](docs/ROADMAP.md)

原版依然可以双击根目录的 `index.html` 离线体验。

## 浏览器实测

### 01 · 太阳与影子

拖图里的太阳，或点 **60°**。原来的虚线留在 **1.73 米**，新影子缩到 **0.58 米**。试着在同一角度下换成两米杆。

[![影长观测卡浏览器实测，在 60° 下比较新旧两条影子](assets/readme/card-01.png)](assets/readme/card-01.png)

### 02 · 电话里没听清

先听前台给你报房间号，自己试着接一句，再点示范。可切到车站场景，或在无声环境中打开中英文台词。

[![口语卡浏览器实测，前台台词和 Could you say that again, please? 示范](assets/readme/card-02.png)](assets/readme/card-02.png)

### 03 · 哪件事会拖晚交付

直接拖动两条任务。A 单独晚开一天，仍是第 **5** 天交付；B 单独晚开一天，交付移到第 **6** 天。

[![排期卡浏览器实测，B 晚一天后交付从第 5 天变到第 6 天](assets/readme/card-03.png)](assets/readme/card-03.png)

> 上图由可运行的离线 HTML 截得。英语是离线合成示例，不是真人录音；不录音、不评分。排期是虚构示例。当前版为离线网页，不包含微信小程序。

## 构建与贡献

Python 3.8+（标准库）用于构建，Node.js 18+ 用于模型测试，不需安装 npm 依赖。

```sh
python3 scripts/build.py
node --test tests/model.test.cjs
python3 scripts/check.py
```

[反馈问题](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/issues/new/choose) · [贡献新卡](CONTRIBUTING.md) · [复核方法](tests/README.md) · [更新记录](CHANGELOG.md)

源码采用 [MIT](LICENSE)。另见[隐私说明](SECURITY.md)和[素材授权](NOTICE.md)。

## Star History · 收藏趋势

[![GitHub 数据快照：2026 年 12 月 17 日，0 Stars，暂未形成趋势](assets/readme/star-history.png)](https://www.star-history.com/?repos=xiaokangxxs%2Fxiaokangxxs-interactive-explainers&type=date)

[查看 Star History](https://www.star-history.com/?repos=xiaokangxxs%2Fxiaokangxxs-interactive-explainers&type=date) · [快照来源与更新方法](docs/STAR-HISTORY.md)
