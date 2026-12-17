<p align="right"><strong>中文</strong> · <a href="README.en.md">English</a></p>

![小康看懂卡：把看不懂的地方，动一下](assets/readme/hero-zh.png)

# 小康看懂卡

书上的两张图之间发生了什么？电话里没听清，下一句怎么接？两项任务都晚一天，交付日一定会变吗？

首版用三张互动卡演示三个问题。先猜一个结果，再亲手改一个条件。

[**下载离线 HTML**](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/raw/refs/heads/main/index.html) · [浏览器实测截图](#浏览器实测截图) · [原理与边界](docs/NOTES.md) · [贡献一张卡](CONTRIBUTING.md)

## 快速开始

下载并用浏览器打开 `index.html`。也可以选择 **Code → Download ZIP**，解压后双击 `index.html`。不用安装依赖、注册账号或启动服务器。

第一次打开，试试把太阳从 **30°** 调到 **60°**：旧影留在原处，新影从 **1.73 米** 变成 **0.58 米**。

## 浏览器实测截图

| 卡片 | 动一下 | 看什么 |
| :--- | :--- | :--- |
| 01 · 太阳与影子 | 改高度角，或在同一角度下把杆高翻倍 | 旧影虚线、光线与地面的交点、影长 |
| 02 · 电话里没听清 | 先听上句，再自己接话；随后听示范和回应 | 常速/放慢、分段试听、台词开关、换场景 |
| 03 · 两条任务谁要先催 | 让 A 或 B 晚开一天，再试两条同时拖晚 | 汇合点、最终交付日和瓶颈 |

**01 · 从 30° 到 60°，看见影子缩短**

[![太阳高度角调到 60° 后，画面显示 0.58 米影长与 30° 对照](assets/readme/card-01.png)](assets/readme/card-01.png)

**02 · 先听对方说，再轮到你**

[![场景卡显示酒店前台台词和请对方重复的示范表达](assets/readme/card-02.png)](assets/readme/card-02.png)

**03 · B 晚开一天，交付从第 5 天变成第 6 天**

[![并行任务排期在 B 晚开一天后显示第 6 天交付](assets/readme/card-03.png)](assets/readme/card-03.png)

截图来自可运行的离线页面。语音为随包的美式英语合成示例，不是真人配音，不录音、不自动纠音；关掉声音仍可读中英文台词。放慢是对同一录音变速。排期用虚构示例，不代表任何实际项目。首版没有微信小程序。

## 从源码构建

需要 Python 3.8+（标准库）；运行纯模型测试另需 Node.js 18+，不用安装 npm 依赖。

```sh
python3 scripts/build.py
node --test tests/model.test.cjs
python3 scripts/check.py
```

[更新记录](CHANGELOG.md) · [隐私说明](SECURITY.md) · [测试方法](tests/README.md) · [素材与授权](NOTICE.md)

源码采用 [MIT](LICENSE)。品牌和音频的使用范围见素材说明。由 [xiaokangxxs](https://github.com/xiaokangxxs) 维护。
