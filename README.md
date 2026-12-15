# 芳澤 · 作品与手记

个人作品集、下载索引和创作手记。站点由 GitHub Pages 从仓库根目录托管，无需 Node.js 依赖或构建步骤。

## 本地预览

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，打开 <http://127.0.0.1:8000/>。

- `#work`：作品索引；`#work/mobile`、`#work/aigc`、`#work/vision`、`#work/tools` 为分类。
- `#project/lightyear-camera`：项目详情；加 `/downloads` 跳到该项目的版本区。
- `#downloads`：下载中心，可按 Android 与 Windows 筛选。
- `#aigc`：AIGC 展区，保留原有太阳系短片及 MangaFlow 规划。`#work/frame-room` 仍可打开格间详情页。
- `#journal`：手记索引。现有手记根据项目资料整理，发布前可按作者意见修订。

## 更新内容

- 项目文案、封面、图库和版本下载维护在 `data/projects.js`，手记在 `data/posts.js`，媒体在 `media/`。
- 只有公开仓库才填 `repoUrl`；商业化和原型项目不写私有仓库、本机路径或未发布安装包。安装包链接指向实际发布的 GitHub Release 资产，注明平台、体积和对应的下载版本。
- 没有截图的项目使用标明「功能示意」的封面。上传截图前核对其中没有私人资料、密钥或本机路径。
- 太阳系短片为 1280×720、约 55 秒，内嵌中文字幕。保留封面与 MP4，页面不会自动播放或预加载短片。

## 验证

安装测试依赖 `python -m pip install playwright`，然后用 `python -m playwright install chromium` 安装测试浏览器。运行 `python tests/smoke.py`；也可把环境变量 `PORTFOLIO_BROWSER` 设为 `chrome` 或 `msedge` 来使用对应的本机浏览器。测试在 `/portfolio/` 子路径启动临时 HTTP 服务，验证直达链接、筛选、图库、视频播放及 320px 窄屏。
