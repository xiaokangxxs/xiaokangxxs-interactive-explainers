<p align="right"><a href="README.md">中文</a> · <strong>English</strong></p>

![Interactive Explainers · Field Notes](assets/readme/hero-en.png)

# Interactive Explainers · 小康看懂卡

**Make a guess. Then change one thing.** Raise the Sun, take your turn in a phone call, or move a task on the timeline. Three questions you can work through for yourself.

[**Try online**](https://xiaokangxxs.github.io/xiaokangxxs-interactive-explainers/) · [**Download offline HTML**](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/raw/refs/heads/main/index.html) · [Browser previews](#browser-previews) · [Assumptions and limits](docs/NOTES.md) · [Roadmap](docs/ROADMAP.md)

Open `index.html` in any recent browser, or choose **Code → Download ZIP** and open it after extracting. No setup, account, or connection is needed. The interface is in Simplified Chinese.

## Browser previews

### 01 · Sun and shadow

Drag the Sun or choose **60°**. The shadow shrinks from **1.73 m** at 30° to **0.58 m**, with the old length marked for comparison.

[![The shadow card running in a browser at 60 degrees](assets/readme/card-01.png)](assets/readme/card-01.png)

### 02 · Could you say that again?

Listen to the front desk, try replying, then reveal the example. Switch to the train station for a variation. Bilingual captions are available without sound.

[![The dialogue card running in a browser](assets/readme/card-02.png)](assets/readme/card-02.png)

### 03 · Which task delays delivery?

Drag either task directly. If A alone starts a day late, delivery stays on day **5**. If B alone starts a day late, delivery moves to day **6**.

[![The scheduling card running in a browser, showing delivery on day six](assets/readme/card-03.png)](assets/readme/card-03.png)

> These screenshots show the working offline page. The English audio is bundled synthetic speech, not a human performance or pronunciation assessment. The scheduling example is fictional. This release does not include a WeChat Mini Program.

## Build and contribute

Build with Python 3.8+ (standard library only) and run model tests with Node.js 18+. No npm packages are required.

```sh
python3 scripts/build.py
node --test tests/model.test.cjs
python3 scripts/check.py
```

[Report an issue](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/issues/new/choose) · [Contribute](CONTRIBUTING.md) · [Testing](tests/README.md) · [Changelog](CHANGELOG.md)

Source code: [MIT](LICENSE). See the [privacy notice](SECURITY.md) and [asset credits](NOTICE.md).

## Star History

[![GitHub snapshot: zero stars as of December 17, 2026; no trend data yet](assets/readme/star-history.png)](https://www.star-history.com/?repos=xiaokangxxs%2Fxiaokangxxs-interactive-explainers&type=date)

[Open Star History](https://www.star-history.com/?repos=xiaokangxxs%2Fxiaokangxxs-interactive-explainers&type=date) · [Snapshot source and update instructions](docs/STAR-HISTORY.md)
