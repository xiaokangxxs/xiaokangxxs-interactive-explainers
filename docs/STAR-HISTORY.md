# Star History 数据说明

README 的本地图是快照。2026-12-17 UTC 通过 [GitHub 仓库 REST API](https://api.github.com/repos/xiaokangxxs/xiaokangxxs-interactive-explainers) 查得 `stargazers_count: 0`，所以只展示空状态，不从 0 星画出假曲线。离线 HTML 本身不连接 GitHub 或 Star History。

[Star History 看板](https://www.star-history.com/?repos=xiaokangxxs%2Fxiaokangxxs-interactive-explainers&type=date)是单独的外部链接。README 不包含任何 API token，也没有用第三方图床作必要依赖。

## 更新快照

1. 在仓库维护终端核对当下总数及现存收藏记录的时间：
   ```sh
   gh api repos/xiaokangxxs/xiaokangxxs-interactive-explainers --jq .stargazers_count
   gh api --paginate -H 'Accept: application/vnd.github.star+json' \
     repos/xiaokangxxs/xiaokangxxs-interactive-explainers/stargazers \
     --jq '.[].starred_at'
   ```
2. 仍为 0 时，只更新快照时间。如果已获得足够的记录，按日期排序，再按当天有效记录累计出图。接口只列现在仍给项目加星的账户，取消的历史星标可能缺失；不要把累计曲线写成全量历史。
3. 只提交新的 `assets/readme/star-history.png` 和对应文案日期，勿提交 API 令牌、请求头或用户名列表。保留 README 的看板链接。

参考：[GitHub 的 Stargazers API 说明](https://docs.github.com/en/rest/activity/starring#list-stargazers)、[Star History 官方嵌入指南](https://www.star-history.com/blog/how-to-use-github-star-history/#how-to-embed-the-chart-in-your-readme)。
