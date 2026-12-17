<p align="right"><a href="README.md">中文</a> · <strong>English</strong></p>

![Interactive Explainers by xiaokangxxs](assets/readme/hero-en.png)

# Interactive Explainers · 小康看懂卡

What happens between two diagrams in a textbook? What can you say when you miss something on the phone? If two tasks can each slip by a day, when does the delivery date actually move?

The first edition has three cards. Make a prediction, then change one thing.

[**Download the offline HTML**](https://github.com/xiaokangxxs/xiaokangxxs-interactive-explainers/raw/refs/heads/main/index.html) · [Preview](#preview) · [Assumptions and limits](docs/NOTES.md) · [Contribute a card](CONTRIBUTING.md)

## Quick start

Download `index.html` and open it in a browser. Or choose **Code → Download ZIP**, extract it, and double-click `index.html`. No installation, server, or account is needed. The interface is in Simplified Chinese.

Try the first card: raise the Sun from **30° to 60°**. The reference shadow stays in place while the new one shrinks from **1.73 m to 0.58 m**.

## Preview

| Card | Try this | Look for |
| :--- | :--- | :--- |
| 01 · Sun and shadow | Change the elevation angle or double the pole height | Compare the shadow with the 30° reference |
| 02 · Sorry, could you repeat that? | Listen first, reply out loud, and then hear an example | Normal and slower playback, replayable phrases, captions, and two scenarios |
| 03 · Which task delays delivery? | Delay A or B separately, then delay both | The dependency join, delivery day, and critical path |

[![The shadow card at 60 degrees](assets/readme/card-01.png)](assets/readme/card-01.png)
[![The hotel call setup and example reply](assets/readme/card-02.png)](assets/readme/card-02.png)
[![Delivery moves to day six as task B starts a day late](assets/readme/card-03.png)](assets/readme/card-03.png)

These screenshots show the working offline demo. The English audio is bundled synthetic speech with text alternatives, not a human performance. Slower playback uses the same recordings. The page does not record or score speech. The scheduling example is fictional; this release does not include a WeChat Mini Program.

## Build and test

Python 3.8+ (standard library only). The independent model tests also use Node.js 18+ and its built-in test runner.

```sh
python3 scripts/build.py
node --test tests/model.test.cjs
python3 scripts/check.py
```

[Changelog](CHANGELOG.md) · [Privacy](SECURITY.md) · [Test guide](tests/README.md) · [Credits and asset rights](NOTICE.md)

Source code: [MIT](LICENSE). See the notice for brand and audio assets. Maintained by [xiaokangxxs](https://github.com/xiaokangxxs).
