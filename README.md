# GitHub Daily Radar
直接打开 dist/index.html，页面可离线查看。外部仓库链接需要网络。收藏和主题存在浏览器本地，换地址、清除缓存或浏览器限制本地存储时可能丢失。

## 本地更新
安装 Node.js 24，在解压目录运行 npm ci，随后运行 npm run update，重新打开页面。只重新打包运行 npm run build。验证运行 npm test 和 node smoke.mjs。若网络失败，检查 GitHub API 连接及请求限额，稍后重试。构建脚本只从项目目录执行。

## 发布
1. 新建空 GitHub 仓库，使用 main 分支。用 Git 将本目录内容提交并推送至仓库根目录，保留 .github/workflows/daily.yml 和锁文件。不要上传 node_modules 或密钥。
2. 在仓库 Settings → Pages → Build and deployment 中选 GitHub Actions。允许工作流写入 data.json，确保 main 的保护规则允许机器人提交。
3. 在 Actions → Daily Radar 中点击 Run workflow。成功后打开部署记录里的 Pages 地址。默认分支每日 UTC 00:00（北京时间 08:00）触发，可能排队延迟。检查 Actions 记录确认运行。若不希望自动更新，禁用该工作流。
4. 可选中文解读：在仓库 Actions secrets 中配置 SUMMARY_URL（可信的 HTTPS Chat Completions 完整端点）、SUMMARY_KEY、SUMMARY_MODEL。仅将待处理的公开仓库名和简介发送给指定服务，可能产生费用。默认复用已保存的中文摘要，新条目无配置时显示原文。API 密钥不要写入代码。

## 排名规则
- 热门按 GitHub Trending 日榜原顺序。页面连接或解析异常时改取从北京时间日期减 7 天起新建的仓库，按总星排序。页面注明所用来源。
- 技能取 agent-skills 主题仓库，可能包含工具或合集。潜力取从日期减 30 天起新建的仓库。两个榜各从非 fork、未归档且至少 2 星的搜索结果中取总星前 100 名为候选。优先比较昨日也有记录的仓库的净增星数，再按总星补足十条。无基线不显示增量。昨日对照是两次采集间隔，未必刚好 24 小时。
- 每天只留最后一次成功快照，页面保留最近 90 期。Git 提交历史仍包含以往数据。三榜独立，可能重复。公开仓库不保证具有开源许可，使用前确认 LICENSE。项目简介未经独立验证。
