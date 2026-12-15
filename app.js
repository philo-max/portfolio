(() => {
  'use strict';

  const projects = window.PORTFOLIO_PROJECTS;
  const posts = window.PORTFOLIO_POSTS;
  const projectBySlug = new Map(projects.map(project => [project.slug, project]));
  const downloads = projects.flatMap(project => project.downloads.map(file => ({ project, file })));
  const categories = new Map([['all', '全部'], ...projects.map(project => [project.catSlug, project.cat])]);
  const postCategories = ['全部', ...new Set(posts.map(post => post.cat))];
  const profile = 'https://github.com/philo-max';
  const siteTitle = '芳澤 · 作品与手记';
  const app = document.querySelector('#app');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox.querySelector('img');
  const arrow = '<span aria-hidden="true">↗</span>';
  const forward = '<span aria-hidden="true">→</span>';
  let openThumbnail = null;

  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const external = (url, label, className = 'text-link') => `<a class="${className}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ${arrow}</a>`;
  const image = (src, alt = '', className = '', eager = false) => `<img class="${className}" src="${escape(src)}" alt="${escape(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  const routeFor = (project, withDownloads = false) => `#project/${project.slug}${withDownloads ? '/downloads' : ''}`;
  const categoryRoute = key => key === 'all' ? '#work' : `#work/${key}`;
  const downloadButton = file => `<a class="mini-btn" href="${escape(file.url)}" aria-label="${escape(file.label)}">下载 <span aria-hidden="true">↓</span></a>`;
  const tags = items => `<ul class="project-tags" aria-label="技术栈">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
  const badge = project => `<span class="status-badge ${project.status}">${escape(project.statusLabel)}</span>`;
  const heading = (eyebrow, title, href, call) => `<div class="section-heading"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div>${href ? `<a class="text-link" href="${href}">${call} ${forward}</a>` : ''}</div>`;
  const pageHeading = (eyebrow, title, copy = '') => `<section class="page-head"><span class="eyebrow">${eyebrow}</span><h1 class="page-title">${title}</h1>${copy ? `<p>${copy}</p>` : ''}</section>`;

  const mockLabels = {
    'mock-toolbox': ['图像压缩', '批量水印', '导出 ZIP'],
    'mock-vision': ['读取图像', '阈值分割', '几何测量'],
    'mock-subdue': ['导入账单', '识别订阅', '到期提醒'],
    'mock-pipeline': ['分镜 CSV', '合成旁白', '渲染 MP4'],
    'mock-shader': ['选择场景', '调节材质', '实时预览'],
    'mock-cv': ['A4 版面', '间距调节', 'PDF 导出'],
    'mock-mfg': ['仓储物流', '装配工位', '质量检测'],
    'mock-campus': ['校园互助', '预约服务', '进度回执']
  };

  function artwork(project, detail = false) {
    let visual;
    if (project.coverKind === 'phone') {
      visual = `<div class="cover-phone-stage"><div class="cover-phone-frame">${image(project.coverImg, detail ? `${project.name}的界面预览` : '', '', detail)}</div><div class="cover-phone-meta">${project.iconImg ? image(project.iconImg, '', 'cover-app-icon', detail) : ''}<span class="cover-phone-caption">${escape(project.coverCaption)}</span></div></div>`;
    } else if (project.coverKind === 'desktop') {
      visual = `<div class="cover-shot-wrap"><div class="cover-desktop-frame">${image(project.coverImg, detail ? `${project.name}的项目预览` : '', '', detail)}</div></div>`;
    } else if (project.coverKind === 'sprite') {
      visual = `<div class="cover-sprite-stage">${project.gallery.map(tile => image(tile.src, detail ? tile.caption : '', '', detail)).join('')}</div>`;
    } else {
      let content;
      if (project.coverKind === 'mock-lyrics') {
        content = '<div class="mock-lyrics"><span class="mock-lyric-line">00:18　前一句</span><span class="mock-lyric-line active">00:21　当前歌词与译文</span><span class="mock-lyric-line">00:25　下一句</span></div>';
      } else if (project.coverKind === 'mock-steel') {
        content = '<div class="mock-grid"><div><span>VISION INSPECTION</span><div class="mock-metric">YOLO</div><div class="mock-bars"><i style="--h:35%"></i><i style="--h:60%"></i><i style="--h:45%"></i><i style="--h:82%"></i><i style="--h:64%"></i></div></div><div class="mock-scan"></div></div>';
      } else {
        const labels = mockLabels[project.coverKind];
        content = `<div class="mock-chips">${labels.map((label, i) => `<span class="mock-chip"><small>0${i + 1}</small>${label}</span>`).join('')}</div><div class="mock-track"><span></span><span></span><span></span></div>`;
      }
      visual = `<div class="arch-mock" aria-hidden="true"><div class="mock-window ${project.tone === 'slate' ? 'navy' : project.tone === 'ink' ? 'charcoal' : ''}"><div class="mock-top"><span>${escape(project.enName)}</span><span>● ● ●</span></div>${content}</div></div>`;
    }
    const label = project.coverImg ? project.coverKind === 'desktop' || project.coverKind === 'sprite' ? '项目预览' : '界面预览' : '功能示意';
    return `${visual}<span class="cover-corner-badge">${label}</span>`;
  }

  function projectCard(project, index) {
    const href = routeFor(project);
    return `<article class="project-card" style="--index:${Math.min(index, 5)}">
      <div class="project-cover-link tone-${project.tone}" aria-hidden="true">${artwork(project)}</div>
      <div class="project-body">
        <div class="badge-row">${badge(project)}${project.platformTags.map(platform => `<span class="platform-pill">${escape(platform)}</span>`).join('')}</div>
        <div class="project-head"><h3 class="project-title"><a href="${href}">${escape(project.name)}</a></h3><span aria-hidden="true">→</span></div>
        <p class="project-tagline">${escape(project.tagline)}</p>
        ${tags(project.tags.slice(0, 4))}
        <div class="project-footer"><span class="eyebrow">${escape(project.cat)}</span>${project.downloads.length ? `<a class="mini-btn ghost" href="${routeFor(project, true)}" aria-label="${escape(project.name)}的版本下载">版本下载 <span aria-hidden="true">↓</span></a>` : ''}</div>
      </div>
    </article>`;
  }

  const projectGrid = items => items.length ? items.map(projectCard).join('') : '<p class="empty">没有匹配的作品。试试其他关键词，或切换分类。</p>';
  const entry = post => `<a class="entry" href="#post/${post.id}"><small>${escape(post.cat)} / ${escape(post.time)}</small><h3>${escape(post.title)}</h3><p>${escape(post.desc)}</p><span class="arrow" aria-hidden="true">→</span></a>`;
  const aboutCard = () => `<div class="about-box"><div class="monogram" aria-hidden="true">澤</div><div><span class="eyebrow">A LITTLE ABOUT ME</span><h2>你好，我是芳澤。</h2><p>在 GitHub，我是 philo-max。平时写移动应用与桌面工具，也做机器视觉、数据可视化和 AIGC 内容。这里收录了可以试用的作品、还在验证的原型，以及制作过程中的手记。</p>${external(profile, '在 GitHub 找到我')}</div></div>`;
  const metric = (value, label) => `<div class="metric-cell"><span class="metric-value">${value}</span><span class="metric-label">${label}</span></div>`;

  function home() {
    return `<section class="hero">
      <div><span class="eyebrow">PHILO-MAX · BUILDING &amp; WRITING</span><h1>把想法写成代码，<br>把日常<em>留给文字。</em></h1><p class="hero-lead">你好，我是芳澤。我做随手能用的工具，也尝试让机器看懂图像、让分镜变成短片。这里是作品，也记下它们怎么做出来。</p><div class="actions"><a class="primary" href="#work">浏览作品 ${forward}</a><a class="secondary-btn" href="#downloads">下载应用 <span aria-hidden="true">↓</span></a></div></div>
      <div class="art" aria-hidden="true"><div class="sun"></div><div class="hill"></div><div class="hill second"></div><div class="arch"></div><div class="floating">ideas → code → little things</div><span class="art-caption">A GARDEN OF THOUGHTS · 2026</span></div>
    </section>
    <div class="hero-metrics">${metric(projects.length, '项目档案')}${metric(downloads.length, '可下载版本')}${metric(categories.size - 1, '创作方向')}${metric(posts.length, '手记篇目')}</div>
    <section class="section">${heading('SELECTED WORK', '一些想法，正在成为作品', '#work', '全部作品')}<div class="projects-grid">${projectGrid(projects.filter(project => project.featured).slice(0, 4))}</div></section>
    <section class="section home-aigc">${heading('AIGC / DIGITAL CONTENT', '从分镜到成片', '#aigc', '进入 AIGC 展区')}${filmCard()}</section>
    <section class="section">${heading('THE JOURNAL', '项目之外，字里行间', '#journal', '全部手记')}<div class="journal-grid">${posts.slice(0, 3).map(entry).join('')}</div></section>
    <section class="section">${aboutCard()}</section>`;
  }

  const searchField = (label, placeholder, id) => `<input type="search" class="search" id="${id}" aria-label="${label}" placeholder="${placeholder}">`;
  const filterButtons = (values, label) => `<div class="filters" role="group" aria-label="${label}">${values.map((value, index) => `<button type="button" class="filter${index === 0 ? ' active' : ''}" data-filter="${escape(value)}" aria-pressed="${index === 0}">${escape(value)}</button>`).join('')}</div>`;
  const match = (parts, term) => {
    const haystack = parts.join(' ').toLowerCase();
    return term.trim().toLowerCase().split(/\s+/).every(word => haystack.includes(word));
  };

  function workPage(category) {
    return `${pageHeading('THE PORTFOLIO', '作品集', '移动应用、桌面工具、工业视觉与内容制作。每个项目都有独立介绍，能试用的版本也一并收录。')}
      <div class="toolbar"><nav class="filters work-filters" aria-label="作品分类">${[...categories].map(([key, label]) => `<a class="filter${key === category ? ' active' : ''}" href="${categoryRoute(key)}"${key === category ? ' aria-current="page"' : ''}>${escape(label)}</a>`).join('')}</nav><div class="toolbar-right">${searchField('搜索作品', '项目名、平台或技术栈…', 'project-search')}</div></div>
      <p class="results-label" id="project-results" role="status"></p><div class="projects-grid" id="projects"></div>`;
  }

  function wireWork(category) {
    const search = app.querySelector('#project-search');
    const list = app.querySelector('#projects');
    const count = app.querySelector('#project-results');
    function update() {
      const result = projects.filter(project => (category === 'all' || project.catSlug === category) && match([project.name, project.enName, project.cat, project.platform, project.tagline, ...project.tags], search.value));
      list.innerHTML = projectGrid(result);
      count.textContent = `${result.length} 项作品`;
    }
    search.addEventListener('input', update);
    update();
  }

  const bullets = items => `<ul class="bullet-list">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;

  function gallery(project) {
    if (!project.gallery.length) return '';
    return `<section class="detail-gallery-section" aria-labelledby="gallery-title">${heading('PROJECT GALLERY', '<span id="gallery-title">图像与界面</span>')}<div class="detail-gallery">${project.gallery.map((tile, i) => `<button class="gallery-tile" type="button" data-gallery="${i}" aria-label="放大：${escape(tile.caption)}"><span class="gallery-media">${image(tile.src)}</span><span class="gallery-caption">${escape(tile.caption)} ${arrow}</span></button>`).join('')}</div></section>`;
  }

  function detail(project) {
    const position = projects.indexOf(project);
    const previous = projects[position - 1];
    const next = projects[position + 1];
    const sources = project.status === 'open' && project.repoUrl ? external(project.repoUrl, '查看公开仓库', 'secondary-btn') : '';
    const downloadSection = `<section class="download-box" id="project-downloads" tabindex="-1" aria-labelledby="download-title"><span class="eyebrow">AVAILABLE BUILDS</span><h2 id="download-title">版本下载</h2>${project.downloads.map(file => `<div class="download-item"><div><strong>${escape(file.label)}</strong><small>${escape(file.platform)} · ${escape(file.size)}</small><p>${escape(file.note)}</p></div>${downloadButton(file)}</div>`).join('') || '<p>暂未提供公开安装包。</p>'}</section>`;
    return `<div class="detail-crumb"><a class="text-link" href="${categoryRoute(project.catSlug)}"><span aria-hidden="true">←</span> 返回${escape(project.cat)}</a><span class="eyebrow">项目档案 / ${String(position + 1).padStart(2, '0')}</span></div>
      <section class="detail-hero"><div><div class="badge-row">${badge(project)}<span class="version-pill">${escape(project.version)}</span></div><h1 class="detail-title">${escape(project.name)}</h1><p class="detail-summary">${escape(project.summary)}</p>${tags(project.tags)}<div class="detail-actions">${project.downloads.length ? `<a class="primary" href="${routeFor(project, true)}">查看可下载版本 <span aria-hidden="true">↓</span></a>` : ''}${sources}${!sources ? `<span class="closed-notice">源码不公开${project.downloads.length ? '，可下载已发布的体验版本。' : '，仅展示项目。'}</span>` : ''}</div></div>
      <div class="detail-stage-card"><div class="detail-stage-preview tone-${project.tone}">${artwork(project, true)}</div><div class="detail-meta-strip"><div><small>平台</small><strong>${escape(project.platform)}</strong></div><div><small>展示版本</small><strong>${escape(project.version)}</strong></div><div><small>类别</small><strong>${escape(project.cat)}</strong></div></div></div></section>
      ${gallery(project)}
      <div class="case-grid"><section class="case-block"><h2>为什么做</h2><p>${escape(project.positioning)}</p></section><section class="case-block"><h2>主要功能</h2>${bullets(project.features)}</section><section class="case-block"><h2>实现要点</h2>${bullets(project.highlights)}</section>${downloadSection}</div>
      <nav class="detail-nav-footer" aria-label="相邻作品">${previous ? `<a class="detail-nav-link" href="${routeFor(previous)}"><small>← 上一个作品</small><strong>${escape(previous.name)}</strong></a>` : `<a class="detail-nav-link" href="#work"><small>← 作品索引</small><strong>浏览全部作品</strong></a>`}${next ? `<a class="detail-nav-link next" href="${routeFor(next)}"><small>下一个作品 →</small><strong>${escape(next.name)}</strong></a>` : ''}</nav>`;
  }

  function wireGallery(project) {
    app.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
      const tile = project.gallery[Number(button.dataset.gallery)];
      openThumbnail = button;
      lightbox.querySelector('#lightbox-title').textContent = tile.caption;
      lightboxImage.alt = tile.caption;
      lightboxImage.src = tile.src;
      lightbox.showModal();
    }));
  }

  function renderDownloadRows(platform) {
    return downloads.filter(({ file }) => platform === '全部' || file.platform.startsWith(platform)).map(({ project, file }) => `<div class="download-row"><div><a class="download-row-title" href="${routeFor(project)}">${escape(project.name)}</a><p class="download-row-sub">${escape(file.note)}</p></div><div><span class="platform-pill">${escape(file.platform)}</span></div><div class="mono">${escape(file.version)}</div><div class="mono">${escape(file.size)}</div><div>${downloadButton(file)}</div></div>`).join('');
  }

  function downloadPage() {
    return `${pageHeading('DOWNLOADS', '下载中心', '按设备选择 GitHub Release 上已发布的安装包或便携版。展示版本与下载版本不同时，以此处的下载版本为准。')}
      <div class="toolbar">${filterButtons(['全部', 'Android', 'Windows'], '按平台筛选')}</div><div class="download-table"><div class="download-row head" aria-hidden="true"><span>作品</span><span>平台</span><span>版本</span><span>大小</span><span>下载</span></div><div id="download-results">${renderDownloadRows('全部')}</div></div>`;
  }

  function wireFilter(update) {
    const buttons = [...app.querySelectorAll('[data-filter]')];
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(item => {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      update(button.dataset.filter);
    }));
  }

  function journal() {
    return `${pageHeading('NOTES & FRAGMENTS', '字里行间', '整理制作过程里的几个发现，也给项目之外的文字留些空白。')}
      <div class="toolbar">${filterButtons(postCategories, '手记分类')}${searchField('搜索文章', '搜索手记、主题或关键词…', 'journal-search')}</div>
      <p class="results-label" id="post-results" role="status"></p><div class="journal-grid" id="entries"></div>`;
  }

  function wireJournal() {
    const search = app.querySelector('#journal-search');
    let category = '全部';
    function update() {
      const result = posts.filter(post => (category === '全部' || post.cat === category) && match([post.title, post.desc, post.cat, ...post.sections.flat()], search.value));
      app.querySelector('#entries').innerHTML = result.length ? result.map(entry).join('') : '<p class="empty">没有匹配的手记。</p>';
      app.querySelector('#post-results').textContent = `${result.length} 篇手记`;
    }
    wireFilter(value => { category = value; update(); });
    search.addEventListener('input', update);
    update();
  }

  const article = post => `<article class="article"><a class="text-link" href="#journal">← 返回手记</a><h1>${escape(post.title)}</h1><p class="eyebrow">${escape(post.cat)} · ${escape(post.time)}</p><p class="notice">编辑草稿 · 根据项目材料整理，尚待作者审阅。</p>${post.sections.map(([title, body]) => `<section><h2>${escape(title)}</h2><p>${escape(body)}</p></section>`).join('')}</article>`;

  function filmCard() {
    return `<article class="aigc-card film-card"><video class="aigc-video" controls playsinline preload="none" poster="./media/solar-system-poster.jpg" aria-labelledby="solar-title"><source src="./media/solar-system.mp4" type="video/mp4"><a href="./media/solar-system.mp4">打开 MP4</a></video><div class="aigc-copy"><div class="aigc-meta"><span class="aigc-status">可播放</span><span class="eyebrow">SHORT FILM / 01</span></div><h3 id="solar-title">探索太阳系：八大行星</h3><p class="aigc-description">一部天文科普短片，用动态插画和字幕介绍太阳系的八颗行星。</p><ul class="aigc-tags" aria-label="视频信息"><li>约 55 秒</li><li>720p</li><li>内嵌中文字幕</li></ul>${external('./media/solar-system.mp4', '在新标签页播放', 'text-link aigc-video-link')}</div></article>`;
  }

  const flow = (title, steps) => `<div class="aigc-flow"><div class="aigc-flow-label"><strong>${title}</strong><span>WORKFLOW</span></div><ol role="list">${steps.map(([name, copy], i) => `<li><span class="aigc-step-no" aria-hidden="true">0${i + 1}</span><div><strong>${name}</strong><small>${copy}</small></div></li>`).join('')}</ol></div>`;

  function aigcPage() {
    const frame = projectBySlug.get('frame-room');
    const pipeline = projectBySlug.get('shorts-pipeline');
    return `<div class="aigc">${pageHeading('AIGC / DIGITAL CONTENT', '从分镜到成片', '本地漫剧制作台、可复用的视频自动化流程，以及一部天文科普短片。')}
      <div class="aigc-stack">
        <article class="aigc-feature"><div class="aigc-copy"><div class="aigc-meta">${badge(frame)}<span class="eyebrow">WINDOWS / STUDIO</span></div><h2>${escape(frame.name)}</h2><p class="aigc-description">在同一个桌面空间排分镜、对比候选图、复用角色参考，并逐镜试听配音。</p><div class="aigc-actions"><a class="primary" href="${routeFor(frame)}">查看项目 ${forward}</a><a class="text-link" href="${routeFor(frame, true)}">获取 Windows 便携版 ↓</a></div></div>${flow('从排镜到保存', [['排分镜', '按剧集管理，在画布上调整镜头。'], ['选画面、试听配音', '对比候选画面，预览单镜 MP3 或 WAV。'], ['保护本地存档', '检测旧标签页的保存冲突，避免覆盖新版本。']])}</article>
        <article class="aigc-feature"><div class="aigc-copy"><div class="aigc-meta">${badge(pipeline)}<span class="eyebrow">RENDERING PIPELINE</span></div><h2>${escape(pipeline.name)}</h2><p class="aigc-description">更换分镜表和配图，就能复用同一套模板合成旁白、同步字幕并渲染 MP4。</p><div class="aigc-actions"><a class="primary" href="${routeFor(pipeline)}">查看项目 ${forward}</a>${external(`${pipeline.repoUrl}/blob/master/test-data/storyboard.csv`, '查看分镜 CSV 示例')}</div></div>${flow('视频制作流程', [['准备分镜', '在 CSV 中填写镜头编号、台词和图片文件名。'], ['合成配音', '校验图片，用 ElevenLabs 或 Windows SAPI 合成旁白。'], ['对齐字幕与画面', '按配音时长安排字幕、转场和背景音乐。'], ['导出 MP4', '使用 Remotion 渲染，也可由 n8n 触发。']])}</article>
      </div>
      <div class="aigc-grid">${filmCard()}<article class="aigc-card"><div class="aigc-storyboard">${image('./manga-storyboard.svg', '四个连续镜头的分镜示意')}</div><div class="aigc-copy"><div class="aigc-meta"><span class="aigc-status aigc-status--planned">研发规划</span><span class="eyebrow">AI STORYBOARD</span></div><h3>MangaFlow Studio</h3><p class="aigc-description">尝试把剧本拆成可修改的镜头，关联人物设定和画面素材，再串成配音时间线。这个方向尚未发布可用版本。</p></div></article></div>
      </div>`;
  }

  const missing = (title, href, label) => `${pageHeading('NOT FOUND', title, '这个地址没有对应的内容，可能是链接过期了。')}<p><a class="primary" href="${href}">${label} ${forward}</a></p>`;

  function routeView(hash) {
    const path = hash.replace(/^#/, '') || 'home';
    const [page, item, subsection, ...extra] = path.split('/');
    if (page === 'project' || path === 'work/frame-room') {
      const project = projectBySlug.get(path === 'work/frame-room' ? 'frame-room' : item);
      if (!project || extra.length || (subsection && subsection !== 'downloads')) return { page: 'work', title: '作品未找到', html: missing('作品未找到', '#work', '返回作品集') };
      const focus = subsection === 'downloads' ? '#project-downloads' : '';
      return { page: 'work', title: project.name, html: detail(project), mount: () => wireGallery(project), focus };
    }
    if (page === 'work') {
      const category = item === 'visualization' ? 'vision' : categories.has(item) ? item : 'all';
      return { page, title: category === 'all' ? '作品集' : `${categories.get(category)} · 作品集`, html: workPage(category), mount: () => wireWork(category), workFilter: true };
    }
    if (page === 'post') {
      const post = !subsection && posts.find(entry => entry.id === item);
      return { page: 'journal', title: post ? post.title : '手记未找到', html: post ? article(post) : missing('手记未找到', '#journal', '返回手记') };
    }
    switch (path) {
      case 'home': return { page: 'home', html: home() };
      case 'aigc': return { page, title: 'AIGC 展区', html: aigcPage() };
      case 'downloads': return { page, title: '下载中心', html: downloadPage(), mount: () => wireFilter(value => { app.querySelector('#download-results').innerHTML = renderDownloadRows(value); }) };
      case 'journal': return { page, title: '手记', html: journal(), mount: wireJournal };
      case 'about': return { page, title: '关于我', html: `${pageHeading('BEHIND THE WORK', '关于我')}<section class="section">${aboutCard()}</section>` };
      default: return { title: '页面未找到', html: missing('页面未找到', '#home', '返回首页') };
    }
  }

  function navigate(event) {
    const fromFilter = document.activeElement.closest('.work-filters');
    const view = routeView(location.hash);
    if (lightbox.open) lightbox.close();
    app.innerHTML = view.html;
    document.title = view.title ? `${view.title} · 芳澤` : siteTitle;
    document.querySelectorAll('.main-nav a').forEach(link => {
      const active = link.hash === `#${view.page}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    view.mount?.();
    if (view.focus) {
      const focus = app.querySelector(view.focus);
      focus.focus({ preventScroll: true });
      focus.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (event) {
        const target = fromFilter && view.workFilter ? app.querySelector('.work-filters [aria-current]') : app.querySelector('h1');
        if (target.tagName === 'H1') target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }
  }

  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('close', () => {
    lightboxImage.removeAttribute('src');
    if (openThumbnail?.isConnected) openThumbnail.focus();
    openThumbnail = null;
  });
  document.querySelector('.skip-link').addEventListener('click', event => {
    event.preventDefault();
    app.focus();
  });
  window.addEventListener('hashchange', navigate);
  navigate();
})();
