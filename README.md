<p align="right"><strong>中文</strong> · <a href="README.en.md">English</a></p>

![小康看懂卡 · 观察手记](assets/readme/hero-zh.png)

# 小康看懂卡

**先猜一猜，再动一下。** 拨高太阳、接一句英语、拖晚一项任务。三个具体问题，三个可以亲手改变的结果。

[**在线体验**](https://xiaokangxxs.github.io/xiaokangxxs-interactive-explainers/) · [**下载离线 HTML**](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/raw/refs/heads/main/index.html) · [浏览器实测](#浏览器实测) · [原理与边界](docs/NOTES.md) · [后续计划](docs/ROADMAP.md)

下载后用浏览器打开 `index.html`。也可以点 **Code → Download ZIP**，解压后双击；无需安装、注册或联网。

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
