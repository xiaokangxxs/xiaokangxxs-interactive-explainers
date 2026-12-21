<p align="right"><a href="README.md">中文</a> · <strong>English</strong></p>

![Interactive Explainers · Field Notes](assets/readme/hero-en.png)

# Interactive Explainers · 小康看懂卡

**One idea per interactive pop-up card.** Change the view or listen before answering. Then flip the card and try the same idea in a different setting.

[**Three-series collection (HTML source)**](series/index.html) · [**Download repository ZIP**](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/archive/refs/heads/main.zip)

There are **31 cards: 11 textbook, 10 speaking and 10 skiing**. Try [refolding a paper strip](series/same-whole.html), [changing an existing appointment](series/move-booking.html), or [asking a lift attendant for help](series/ask-lift-staff.html).

Extract the ZIP and open `series/index.html`, or open any card on its own. Use the links at the bottom of any card to return to the collection or open the next card. No setup, account, or connection is needed. GitHub displays HTML source; GitHub Pages is currently off. The cards are in Simplified Chinese, with English phrases in the speaking card.

## The three cards

[![Three pop-up explainers for textbooks, spoken English, and skiing](series/preview.jpg)](series/)

| Series | Card | What to try |
| --- | --- | --- |
| School subjects | [Which slope is steeper?](series/contours.html) | Lift the landform, then return to the same map. |
| Spoken English | [Did you say thirteen or thirty?](series/room-number.html) | Hear a number, choose how to confirm it, and try a second setting. |
| Skiing lessons | [Can I stop here?](series/ski-stop.html) | View the slope from uphill to spot a blind area. |

The ski card covers visibility and stopping etiquette, not skiing technique, and does not replace resort signs or instructions. The speech examples are generated offline; the card does not record you.

## Preserved Field Notes prototypes

[Download original offline HTML](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/raw/refs/heads/main/index.html) · [Browser previews](#browser-previews) · [Assumptions and limits](docs/NOTES.md) · [Roadmap](docs/ROADMAP.md)

Open the original root `index.html` to revisit the original three experiments.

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
