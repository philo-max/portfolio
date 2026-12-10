# portfolio

芳澤的个人作品集与博客。纯静态页面，直接由 GitHub Pages 托管，无需构建。

## 本地预览

在仓库根目录运行 `python3 -m http.server 8000`，打开 `http://localhost:8000/#aigc`。也可访问 `/#work/aigc` 直接查看作品集的 AIGC 分类。

## 维护 AIGC 专区

- 专区内容和入口在 `index.html`，样式在 `aigc.css`，漫剧分镜示意在 `manga-storyboard.svg`。
- 短视频流水线依据 [youtube-shorts-pipeline](https://github.com/philo-max/youtube-shorts-pipeline) 的公开文档和实现整理。仓库中的分镜 CSV 是该项目自带的示例，与太阳系短片无关。
- 太阳系成片在 `media/solar-system.mp4`（1280×720，约 55 秒，内嵌中文字幕），封面 `media/solar-system-poster.jpg` 取自原片。MP4 仅调整封装结构以便边下边播，未重编码。播放器不自动播放、不预载视频；发布时请把 `media/` 一并上传，并验证播放和拖动进度。
- MangaFlow Studio 当前标为研发规划；有公开原型或仓库时，再添加目标链接并更新状态。
