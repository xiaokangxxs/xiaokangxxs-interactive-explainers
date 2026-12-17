# 语音资产 · Speech assets

这八段音频由本地 FFmpeg `libflite` 过滤器生成，不调用云服务，不模仿指定真人。示范为可听的合成语音小样，不作为真人口语或语流标准；标有“放慢”的选项把同一条轨道降到 0.78 倍速。逐段音频重合成，片段边界不能拿来推断整句的自然连读。

- `hotel.mp3`、`hotel-answer.mp3`：Flite 的 `rms` 示例语音。
- `station.mp3`、`station-answer.mp3`、`repeat.mp3`、`could-you.mp3`、`say-that.mp3`、`again-please.mp3`：Flite 的 `slt` 示例语音。
- `slt` 与 `rms` 语音代码和模型均未随仓库分发。使用 `python3 scripts/audio.py` 重建音频时须自行安装带 `libflite` 的 FFmpeg；播放及构建 HTML 不需要安装它。
- MP3 是原创台词通过公开许可工具生成的波形，做了高低通、响度调整和结尾留白。工具与语音的上游署名和许可指向 [Flite 许可声明](https://github.com/festvox/flite/blob/master/COPYING) 和 [项目素材说明](../../NOTICE.md)。未获得真人审音、音色许可或背书，不使用真人身份对外宣传。
