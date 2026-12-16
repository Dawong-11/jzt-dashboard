# 京准通看板（公域静态版）

京准通投放在线看板 · 每份静态产物对应一次数据快照。

- 总览：`/`
- 年度总览：`/annual.html`
- 口径说明：`/definitions.html`
- 核心关键词趋势：`/core-keyword/`

页面为单一 `index.html`，内嵌总览、年度总览、口径说明、核心关键词四个视图。
数据文件为 `assets/data.json.gz`（约 20 MB），页面首次打开会下载并在浏览器内解压。

更新方式：本地数据重建后重新生成静态包并推送到本仓库，Cloudflare Pages 会自动部署。
