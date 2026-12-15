window.PORTFOLIO_PROJECTS = [
  {
    slug: 'lightyear-camera',
    name: '光年相机 · LightYear Camera',
    enName: 'LIGHTYEAR CAMERA',
    cat: '移动应用',
    catSlug: 'mobile',
    status: 'open',
    statusLabel: '仓库公开',
    version: 'v1.0.0',
    platform: 'Android 8.0+',
    platformTags: ['Android APK'],
    featured: true,
    tone: 'forest',
    coverKind: 'phone',
    coverImg: './media/projects/lightyear-live.jpg',
    iconImg: './media/projects/lightyear-icon.png',
    coverCaption: 'GPU 实时滤镜 · HydraSharp V2 · 约 2 MB',
    tagline: '在约 2 MB 的 Android 安装包里，做实时 GPU 滤镜、手动调色和电子水平仪。',
    summary: '一台真正装进兜里就能拍的专业 Android 相机：支持 8 种实时 GPU 滤镜、HydraSharp V2 超清降噪锐化、720p 至 8K / 24-240fps 硬件能力自适应录制、前置三色温柔光环，以及双传感器融合电子水平仪，底层同步保留 CIE Lab / ΔE00 测色能力。',
    tags: ['Kotlin', 'Camera2', 'OpenGL ES', 'R8 Shrink', 'ΔE00'],
    repoUrl: 'https://github.com/philo-max/spectradesk-android',
    positioning: '在保留核心拍摄、调色和防抖的前提下，用原生 Camera2、GLSL 片元着色器和 R8 压缩，把正式安装包从 12.4 MB 缩减到约 2 MB。',
    features: [
      '8 种实时 GPU 滤镜与 0-100% 连续强度调节，配套 10 项手动调色滑杆与 7 组风格预设',
      'HydraSharp V2 超清管线：Y 域 3x3 双边保边降噪、各向同性自适应锐化与 2.0x 多尺度微反差',
      '动态探测机身硬件上限，支持 720p-8K / 24-240fps 滑动录制、96 Mbps 高码率与 EIS/OIS 防抖',
      '双传感器融合（TYPE_GRAVITY + 低通滤波加速度计）10° 迟滞防抖横竖屏旋转与电子水平仪',
      '前置屏幕峰值亮度三色柔光环（暖阳/冷白/蜜桃）与四角可定制 4K JPEG 水印合成'
    ],
    highlights: [
      '经过 Motorola XT2551-3 (Android 16)、vivo V2352A (Android 16) 与 API 34 模拟器真机实测验证',
      '内置 80 项单元测试并修复折叠屏外屏虚拟前置摄像头误选等边缘兼容性问题',
      '自适应图标由脚本 8x 超采样生成，Δ 三角取景准星语义呼应 ΔE00 色差测量底层'
    ],
    gallery: [
      { src: './media/projects/lightyear-live.jpg', caption: '实时取景与底部参数控制' },
      { src: './media/projects/lightyear-params.jpg', caption: '10 项专业调色滑杆面板' },
      { src: './media/projects/lightyear-film.jpg', caption: '胶片风格滤镜实拍预览' }
    ],
    downloads: [
      {
        label: '下载正式版 Android APK (v1.0.0)',
        platform: 'Android APK',
        version: 'v1.0.0',
        size: '2.00 MB',
        note: 'R8 压缩精简正式版，支持 Android 8.0+。GitHub 发布标签为 v1.0.0，安装后显示 v0.1.0。',
        url: 'https://github.com/philo-max/spectradesk-android/releases/download/v1.0.0/LightYear-Camera-v1.0.0.apk'
      },
      {
        label: '下载调试日志版 APK (v1.0.0-debug)',
        platform: 'Android APK',
        version: 'v1.0.0',
        size: '18.0 MB',
        note: '含完整调试日志，供兼容性排查。GitHub 发布标签为 v1.0.0，安装后显示 v0.1.0。',
        url: 'https://github.com/philo-max/spectradesk-android/releases/download/v1.0.0/LightYear-Camera-v1.0.0-debug.apk'
      }
    ]
  },
  {
    slug: 'frame-room',
    name: '格间 · Frame Room Studio',
    enName: 'FRAME ROOM STUDIO',
    cat: 'AIGC 与桌面创作',
    catSlug: 'aigc',
    status: 'open',
    statusLabel: '开源发布',
    version: 'v0.2.1',
    platform: 'Windows x64',
    platformTags: ['Windows EXE'],
    featured: true,
    tone: 'slate',
    coverKind: 'desktop',
    coverImg: './media/projects/frame-room-canvas.jpg',
    coverCaption: 'Electron 34 · 无限分镜画布 · 本地制片工作台',
    tagline: '单人本地 AI 漫剧制作台：把剧本、分镜画布、候选图对比、角色参考复用和配音时间线装进同一个桌面空间。',
    summary: '面向单人创作者的本地 AI 漫剧桌面制作台。按剧集与镜头管理创作资产，在无限画布上拖拽编排分镜，对比多组候选画面，复用角色设定参考图，并在同一窗口逐镜试听旁白与配音音频。',
    tags: ['React 19', 'TypeScript', 'Electron 34', 'IndexedDB', 'Playwright'],
    repoUrl: 'https://github.com/philo-max/frame-room-studio',
    positioning: '传统 AI 漫剧生产过程割裂在十几个文件夹和浏览器标签之间。格间把分镜编排、提示词迭代、配音试听与本地持久化收拢为一个不依赖云端的本地桌面工作台。',
    features: [
      '按剧集组织镜头列表，支持无限画布自由缩放、分组与拖拽排镜',
      '单镜内多版本候选图对比与角色参考图一键绑定复用',
      '逐镜试听 MP3 / WAV 配音音频，内置一键制片管线控制面板',
      '多标签页存档冲突检测与数据安全锁，防止旧标签误覆盖最新进度'
    ],
    highlights: [
      '数据全部持久化在本地 IndexedDB 与工作目录，无外部强制登录门禁',
      '配套完整 Playwright E2E 端到端测试与自动化制片验收流程',
      '提供 Windows x64 单文件便携版，无需安装'
    ],
    gallery: [
      { src: './media/projects/frame-room-canvas.jpg', caption: '无限画布分镜节点编排' },
      { src: './media/projects/frame-room-desktop.jpg', caption: 'v0.2.1 内置制片管线桌面视图' },
      { src: './media/projects/frame-room-home.jpg', caption: '剧集与项目总览工作台' }
    ],
    downloads: [
      {
        label: '下载 Windows x64 便携版 (v0.2.1)',
        platform: 'Windows EXE',
        version: 'v0.2.1',
        size: '81.0 MB',
        note: '单文件便携可执行程序，自动配音与渲染导出按仓库文档配置本地依赖',
        url: 'https://github.com/philo-max/frame-room-studio/releases/download/v0.2.1/FrameRoom-Studio-0.2.1-win-x64-portable.exe'
      }
    ]
  },
  {
    slug: 'titanhub',
    name: 'Titanhub · 跨端 ACG 工作台',
    enName: 'TITANHUB MONOREPO',
    cat: '移动应用',
    catSlug: 'mobile',
    status: 'open',
    statusLabel: '仓库公开',
    version: 'v1.1.6',
    platform: 'Android / Windows / Web',
    platformTags: ['Android APK', 'Windows EXE'],
    featured: true,
    tone: 'warm',
    coverKind: 'desktop',
    coverImg: './media/projects/titanhub-hero.jpg',
    iconImg: './media/projects/titanhub-icon.png',
    coverCaption: 'Turborepo 四端架构 · Wasm 沙箱 · WebDAV 双向同步',
    tagline: '面向番剧、漫画与轻小说的跨平台阅读与播放工作台，打通 Next.js、Electron、Flutter 与 Hono 四端架构。',
    summary: '采用 Turborepo + pnpm 管理的跨四端 ACG 内容与阅读工作台：Web 端基于 Next.js 15 与 GSAP 动效，Windows 桌面端内置 Electron 34 服务与 SQLite，移动端采用 Flutter 3（Riverpod + Drift + media_kit），并通过通用插件适配层与 WebDAV 实现本地优先的跨端续读。',
    tags: ['Flutter 3', 'Next.js 15', 'Electron 34', 'Hono', 'QuickJS Wasm'],
    repoUrl: 'https://github.com/philo-max/Titanhub',
    positioning: '把分散在桌面与手机之间的追番、漫画阅读、轻小说排版与弹幕播放体验统一到同一套数据模型下，并支持无中心账号的本地 SQLite + 可选 WebDAV 手动双向同步。',
    features: [
      '多类型内容阅读与播放：漫画翻页/长条缩放、轻小说 4 套 Zen 排版主题、HLS/media_kit 弹幕播放',
      'QuickJS Wasm 沙箱与跨引擎插件适配层，在 Web Worker、后端与移动端隔离运行扩展规则',
      '本地优先存储架构：无需注册云端账号，收藏与进度保存在本机数据库',
      '基于 WebDAV 的 Titanhub/sync/v1 协议，完成 Windows 与 Android 跨设备续读双向同步'
    ],
    highlights: [
      '单一 Monorepo 统一维护 Web、Windows 安装包、Android APK 与 Hono API 服务',
      '支持大陆直连与代理探测自动切换，并配备完整的 GitHub Actions 双端构建工作流',
      '移动端与桌面端均内置离线与本地资料导出/管理入口'
    ],
    gallery: [
      { src: './media/projects/titanhub-hero.jpg', caption: 'Titanhub 视觉主图与角色形象' },
      { src: './media/projects/titanhub-icon.png', caption: '手绘拟人应用图标' }
    ],
    downloads: [
      {
        label: '下载 Android arm64-v8a 安装包 (v1.1.6)',
        platform: 'Android APK',
        version: 'v1.1.6',
        size: '78.2 MB',
        note: '适配主流 64 位 Android 设备，支持本机数据库与 WebDAV 同步',
        url: 'https://github.com/philo-max/Titanhub/releases/download/v1.1.6/Titanhub-1.1.6-arm64-v8a.apk'
      },
      {
        label: '下载 Windows x64 安装向导 (v1.1.2)',
        platform: 'Windows EXE',
        version: 'v1.1.2',
        size: '104.3 MB',
        note: '最新公开 Windows x64 安装包；修复使用 TUN 代理时的桌面连接问题，覆盖升级保留本地资料',
        url: 'https://github.com/philo-max/Titanhub/releases/download/v1.1.2/Titanhub-Setup-1.1.2-x64.exe'
      }
    ]
  },
  {
    slug: 'banci',
    name: '伴词 · 通用歌词播放器',
    enName: 'BANCI LYRICS',
    cat: '移动应用',
    catSlug: 'mobile',
    status: 'commercial',
    statusLabel: '商业化筹备 · 闭源',
    version: 'v0.3.0',
    platform: 'Android 8.0+',
    platformTags: ['Android APK'],
    featured: true,
    tone: 'ink',
    coverKind: 'mock-lyrics',
    coverCaption: 'MediaSession 通用接管 · 桌面穿透浮窗 · 纯净原生',
    tagline: '轻量、通用、零广告的 Android 歌词伴侣：不绑定特定音乐账号，通过系统 MediaSession 实时识别并同步展示双语与罗马音歌词。',
    summary: '从单播放器补词工具演进为通用歌词展示平台。音乐仍由原 App 播放，伴词专注负责曲目识别、四路词源隔离检索、精确时间戳双语合并、每歌独立毫秒级校准，以及四套与数据完全解耦的视觉舞台模式和桌面悬浮窗。',
    tags: ['Android Native', 'Java 8', 'MediaSession', 'Floating Overlay', 'Zero-Dep'],
    repoUrl: '',
    positioning: '专为海外流媒体与外语歌听众打造的极简歌词伴侣：不索取录音、定位、通讯录或音乐账号密码，零第三方臃肿 SDK，只处理系统媒体元数据。',
    features: [
      '通用 MediaSession 接管：自动锁定活跃音乐会话，支持手选播放器包名与进度防误跳保护',
      '四套解耦视觉舞台：沉浸留白、旋转黑胶唱片、专辑氛围光、装饰流光，配套 4 种强调色',
      '精确时间戳双语/罗马音合并与单曲 ±30 秒偏移记忆，拒绝瞎猜机器对齐',
      '桌面悬浮窗支持顶部拖拽、底柄调宽与锁定点击穿透（适配 Android 12+ 触摸遮挡上限规则）'
    ],
    highlights: [
      '纯原生 Android Java 8 与 Canvas 渲染实现，零第三方运行时依赖',
      '私有缓存 v1→v2 平滑升级，单项严格限额，无广告与统计 SDK',
      '当前 v0.3.0 规划商业化发行中，下载中心先行提供 v0.1.0 早期体验测试版 APK'
    ],
    gallery: [],
    downloads: [
      {
        label: '下载早期体验测试版 APK (v0.1.0-beta)',
        platform: 'Android APK',
        version: 'v0.1.0-beta',
        size: '53 KB',
        note: 'v0.1.0 公开体验包（当前产品线已内部迭代至 v0.3.0 播放器体验版，后续版本待正式发行）',
        url: 'https://github.com/philo-max/portfolio/releases/download/downloads-v1/BanCi-v0.1.0-beta.apk'
      }
    ]
  },
  {
    slug: 'xbox',
    name: 'XBox · 离线工具箱',
    enName: 'XBOX TOOLBOX',
    cat: '移动应用',
    catSlug: 'mobile',
    status: 'commercial',
    statusLabel: '商业化筹备 · 闭源',
    version: 'v0.2.0',
    platform: 'Android 8.0+',
    platformTags: ['Android APK'],
    featured: true,
    tone: 'forest',
    coverKind: 'mock-toolbox',
    coverCaption: '28 项高频离线工具 · 零联网权限 · 批量压图水印',
    tagline: '零广告、零登录、零联网权限的 28 合一纯净 Android 离线工具箱，内置目标 KB 级批量压图与平铺文字水印导出。',
    summary: '独立重写的免费 Android 离线工具箱（包名 dev.xbox.toolbox，295 KB 极致体量）。涵盖计算换算、文本编码/摘要、图像创作与设备快照四大类共 28 项工具，不申请网络权限，所有输入文本与图片均在本地沙箱处理。',
    tags: ['Android WebView', 'Java Host', 'ZXing', 'Batch Canvas', 'Offline-First'],
    repoUrl: '',
    positioning: '针对应用商店工具箱普遍夹带开屏广告、诱导会员与后台传数据的痛点，做一款真正离线可用、权限极度克制的日常效率口袋工具。',
    features: [
      '28 项高频离线工具：单位换算、倒数日、密码/UUID 生成、Base64/JSON/摘要计算、二维码、九宫格切图等',
      'v0.2.0 批量图片处理：多选最多 20 张图片，支持“指定目标 KB 大小”智能质量+尺寸搜索压缩',
      '批量文字水印：支持五定位与斜向全图平铺、颜色/透明度/角度调节与首张实时预览，一键打包导出 ZIP',
      '无任何联网、相机、通讯录与全盘存储权限，选图和导出严格走系统 SAF 文档选择器'
    ],
    highlights: [
      '无 Gradle 纯 Java 原生宿主 + 本地资源构建链路，安装包仅 295 KB',
      '配备 ZXing 编解码回环测试、ZIP 中央目录字节回读与真实 Chromium Canvas 像素验证',
      '逐张解码释放与旧任务竞态隔离，避免批量处理大图引发 OOM'
    ],
    gallery: [],
    downloads: [
      {
        label: '下载正式签名体验包 APK (v0.2.0)',
        platform: 'Android APK',
        version: 'v0.2.0',
        size: '295 KB',
        note: 'Android 8.0+，零联网权限，支持批量压缩/水印与 ZIP 导出',
        url: 'https://github.com/philo-max/portfolio/releases/download/downloads-v1/XBox-0.2.0.apk'
      }
    ]
  },
  {
    slug: 'eiheiaha',
    name: '诶嘿啊哈 · 口袋游乐场',
    enName: 'EIHEIAHA ARCADE',
    cat: '移动应用',
    catSlug: 'mobile',
    status: 'commercial',
    statusLabel: '商业化筹备 · 闭源',
    version: 'v1.2.0',
    platform: 'Android 7.0+ / WebSocket',
    platformTags: ['Android APK'],
    featured: false,
    tone: 'warm',
    coverKind: 'phone',
    coverImg: './media/projects/eiheiaha-lobby.png',
    coverCaption: '7 款轻量本地玩法 · 五子棋联机 · 零广告',
    tagline: '集休闲益智、原创横版机甲格斗、桌面聚会骰子与实时 WebSocket 五子棋联机于一体的口袋游乐场。',
    summary: '一款专为聚会与碎片时间设计的轻量 Android 娱乐合集，收录 2048、搭桥过河、今天吃啥、原创机甲碰碰拳、七袋墙踢俄罗斯方块、15x15 五子棋以及桌游俱乐部图鉴，内置中文开源字体，无广告或第三方追踪 SDK。',
    tags: ['HTML5 Canvas', 'Android Container', 'Node.js 24', 'WebSocket', 'Playwright'],
    repoUrl: '',
    positioning: '把朋友聚会与通勤途中最常打开的几种轻量小玩法放进一个干净的本地大厅里，离线直接开玩，同时也预留了可自建的六位码五子棋联机房间服务。',
    features: [
      '7 个独立模块：含原创双人/人机五子棋、机甲碰碰拳格斗、七袋旋转墙踢方块与 2048 存档',
      '大厅支持分类浏览、收藏、最近游玩记录与本机最高分自动持久化',
      '配套 Node.js 24 + ws 权威状态五子棋双人联机服务端与六位房间码协议',
      '严格保留第三方开源字体（OFL）与经典算法版权声明，零外部 CDN 依赖'
    ],
    highlights: [
      '构建包含 9 套自动化规则、触屏适配、WS 房间非法落子与小屏布局回归测试',
      '切后台自动暂停状态并妥善处理物理返回键两步退出确认',
      '当前提供 v1.1.0 娱乐合集体验包下载，v1.2.0 持续完善联机与玩法矩阵'
    ],
    gallery: [
      { src: './media/projects/eiheiaha-lobby.png', caption: 'v1.2.0 口袋游乐场大厅界面预览' }
    ],
    downloads: [
      {
        label: '下载娱乐合集体验包 APK (v1.1.0)',
        platform: 'Android APK',
        version: 'v1.1.0',
        size: '1.27 MB',
        note: 'Android 7.0+ 公开体验包，内含多款离线小游戏；展示版本 v1.2.0 暂未提供公开下载',
        url: 'https://github.com/philo-max/portfolio/releases/download/downloads-v1/EiHeiAHa-v1.1.0.apk'
      }
    ]
  },
  {
    slug: 'steeleye',
    name: 'SteelEye · 钢铁表面缺陷检测平台',
    enName: 'STEELEYE VISION',
    cat: '机器视觉与工业',
    catSlug: 'vision',
    status: 'open',
    statusLabel: '仓库公开',
    version: 'v1.0.0 / v3.0',
    platform: 'Windows x64 / Web',
    platformTags: ['Windows ZIP'],
    featured: true,
    tone: 'forest',
    coverKind: 'mock-steel',
    coverCaption: 'YOLOv8s + VLM + RAG · mAP50 = 0.906',
    tagline: '工业级钢铁表面缺陷智能检测平台，融合 YOLOv8s 实时检测、多模态 VLM 复判与工艺知识库 RAG 检索。',
    summary: '针对带钢表面划痕、夹杂、氧化皮等微米级缺陷打造的智能质检工作站与数字孪生大屏。实现 YOLOv8s（mAP50=0.906）高精定位、多模态大模型可解释成因分析与 RAG 维修建议生成，并迭代至 C++ 推理后端与 Vue 3 中控界面。',
    tags: ['YOLOv8s', 'FastAPI', 'Vue 3', 'VLM + RAG', 'C++ Inference'],
    repoUrl: 'https://github.com/philo-max/steel-defect-detection',
    positioning: '解决传统工业视觉只报框不解释的痛点，将高速缺陷目标检测与多模态知识检索结合，直接辅助质检员定位产线工艺成因。',
    features: [
      '三引擎协同流水线：YOLOv8s 目标定位 + 视觉语言模型语义研判 + RAG 历史缺陷工艺库匹配',
      '支持热轧/冷轧多类表面缺陷识别，测试集达到 mAP50 = 0.906 精度基准',
      '异步检测队列与实时数字孪生中控仪表盘，支持质量报表与告警联动',
      '封装完整 Windows 客户端打包版本，开箱即可进行本地样本推理演示'
    ],
    highlights: [
      '历经 v2.2.2 异步流水线到 v3.0 C++ 高性能推理后端三次大版本演进',
      '针对 Windows 客户端提供独立打包环境，免去繁琐的 CUDA/Python 现场配置',
      '工程化覆盖训练数据管线、国标缺陷映射与前后端可视化联调'
    ],
    gallery: [],
    downloads: [
      {
        label: '下载 SteelEye Windows 客户端包 (v1.0.0)',
        platform: 'Windows ZIP',
        version: 'v1.0.0',
        size: '371.4 MB',
        note: '含完整模型权重与 Windows x64 运行环境，解压即用',
        url: 'https://github.com/philo-max/steel-defect-detection/releases/download/v1.0.0/SteelDefectDetection-v1.0.0-win64.zip'
      }
    ]
  },
  {
    slug: 'navivision',
    name: 'NaviVision Studio · 轻量机器视觉 IDE',
    enName: 'NAVIVISION STUDIO',
    cat: '机器视觉与工业',
    catSlug: 'vision',
    status: 'open',
    statusLabel: '仓库公开',
    version: 'v1.1.0',
    platform: 'Windows x64 / Web',
    platformTags: ['Windows EXE'],
    featured: true,
    tone: 'slate',
    coverKind: 'mock-vision',
    coverCaption: '算子流水线 · 级联指纹缓存 · 类 HDevelop 架构',
    tagline: '轻量机器视觉工作台，用可视化算子流水线和级联指纹缓存加快图像处理调试。',
    summary: '将复杂的 OpenCV 图像处理链路抽象为可拖拽、可单步调试的视觉算子流水线。从读图、滤波、阈值分割到几何测量，上游参数调整自动通过级联指纹传播到下游并复用未变更缓存节点，让视觉算法验证变得直观高效。',
    tags: ['Python', 'FastAPI', 'OpenCV', 'React', 'Pipeline Cache'],
    repoUrl: 'https://github.com/philo-max/NaviVision-Studio',
    positioning: '商业机器视觉软件授权高昂且封闭，NaviVision Studio 用轻量化 Web + Desktop IDE 降低教学与产线前期视觉方案验证门槛。',
    features: [
      '可视化算子流程编辑：读图、形态学、边缘提取、轮廓测量与自定义节点参数面板',
      '级联指纹缓存引擎：仅重算参数发生变化节点的下游链路，大幅缩短反复调参等待时间',
      '实时图像视口与 ROI 交互叠加，直观比对每个算子节点的中间输出图像',
      '支持工程配置序列化保存与单文件 Windows 桌面可执行包交付'
    ],
    highlights: [
      '核心流水线依赖拓扑与指纹缓存逻辑清晰解耦，便于扩展新视觉算子',
      '已打包发布 NaviVisionStudio.exe 桌面版，无需手动配 Python 环境即可打开试用'
    ],
    gallery: [],
    downloads: [
      {
        label: '下载 NaviVision Studio 桌面版 (v1.1.0)',
        platform: 'Windows EXE',
        version: 'v1.1.0',
        size: '97.4 MB',
        note: 'Windows x64 单文件桌面程序',
        url: 'https://github.com/philo-max/NaviVision-Studio/releases/download/v1.1.0/NaviVisionStudio.exe'
      }
    ]
  },
  {
    slug: 'subdue',
    name: 'Subdue · 订阅刺客追踪器',
    enName: 'SUBDUE TRACKER',
    cat: '移动应用',
    catSlug: 'mobile',
    status: 'open',
    statusLabel: '仓库公开',
    version: 'v1.0.0',
    platform: 'Android / Web',
    platformTags: ['Android APK'],
    featured: false,
    tone: 'ink',
    coverKind: 'mock-subdue',
    coverCaption: '隐私优先 · 微信/支付宝 CSV 解析 · 局域网同步',
    tagline: '无广告、本地优先的订阅管理与到期涨价提醒工具，支持导入微信/支付宝账单 CSV 自动挖掘周期扣费。',
    summary: '帮你看清每月自动续费究竟花在了哪里。Subdue 把所有账单数据留在本地（Web 端 IndexedDB / 移动端 AsyncStorage），通过局域网加密通道在电脑与手机之间同步，并提供微信、支付宝与银行导出 CSV 的周期性交易识别脚本。',
    tags: ['React Native', 'Expo', 'TypeScript', 'Python', 'LAN Sync'],
    repoUrl: 'https://github.com/philo-max/Subdue',
    positioning: '记账软件要绑卡又要传云端，Subdue 反其道而行之：完全不设云端服务器，用本地账单解析和局域网点对点同步守护敏感消费隐私。',
    features: [
      '智能 CSV 账单解析：自动从微信/支付宝流水里识别按月、按年扣费的隐形订阅服务',
      '到期与自动续费预警：在扣款前通过本地系统通知主动发出提醒',
      '多端局域网同步（LAN Sync）：手机与电脑网页端在同一局域网内建立本地双向加密通道同步',
      '附带软著申报规范文档、测试数据生成器与完整 PRD 需求说明书'
    ],
    highlights: [
      '纯本地持久化与零云端上传设计，彻底打消财务流水泄露顾虑',
      '配套完整的 Python 辅助分析脚本与 Android 正式安装包'
    ],
    gallery: [],
    downloads: [
      {
        label: '下载 Subdue Android 客户端 (v1.0.0)',
        platform: 'Android APK',
        version: 'v1.0.0',
        size: '75.5 MB',
        note: '隐私优先本地订阅管理工具，支持本地通知与局域网同步',
        url: 'https://github.com/philo-max/Subdue/releases/download/v1.0.0/subdue-mobile.apk'
      }
    ]
  },
  {
    slug: 'shorts-pipeline',
    name: '自动化视频生成流水线',
    enName: 'SHORTS PIPELINE',
    cat: 'AIGC 与桌面创作',
    catSlug: 'aigc',
    status: 'open',
    statusLabel: '开源发布',
    version: 'v1.0.0',
    platform: 'Windows / Android / Node.js',
    platformTags: ['Windows EXE', 'Android APK'],
    featured: false,
    tone: 'forest',
    coverKind: 'mock-pipeline',
    coverCaption: 'CSV + 图片 → 配音 + Remotion 渲染 MP4',
    tagline: '基于 Remotion 与 n8n 的短视频自动化生产流水线，一份分镜表即可驱动旁白合成、字幕对齐与成片渲染。',
    summary: '输入分镜 CSV 表格与配图素材，脚本自动完成图片完整性校验、ElevenLabs 或 Windows SAPI 旁白生成、语音时长测量与字幕时间轴对齐，并调用 Remotion 渲染带动态推拉镜、转场与背景音的成片，还配套了 Android 远控端。',
    tags: ['Remotion', 'Node.js', 'n8n', 'TTS', 'Android'],
    repoUrl: 'https://github.com/philo-max/youtube-shorts-pipeline',
    positioning: '把重复性极高的科普与资讯类短视频剪辑变成标准可复用模板，让创作者专注写脚本与选画面。',
    features: [
      '分镜 CSV 驱动：结构化表格一键映射台词、画面、字体、强调色与转场样式',
      '双轨 TTS 旁白：支持云端 ElevenLabs 与离线 Windows SAPI 语音合成并精确测量每句时长',
      'Remotion 编程式视频渲染：自动生成 Ken Burns 动态缩放镜头与时间轴字幕',
      '提供 Windows Studio 桌面端、Android 控制端 APK 与 n8n Webhook 自动化触发'
    ],
    highlights: [
      '本作品集 AIGC 展区内的《探索太阳系：八大行星》短片即基于相关流水线理念创作',
      '支持渲染进度与成片通知回传，适合无人值守批量出片'
    ],
    gallery: [],
    downloads: [
      {
        label: '下载 Windows Studio 桌面端 (v1.0.0)',
        platform: 'Windows EXE',
        version: 'v1.0.0',
        size: '103.7 MB',
        note: 'Windows 桌面自动化视频渲染工作台',
        url: 'https://github.com/philo-max/youtube-shorts-pipeline/releases/download/v1.0.0/YouTube-Shorts-Studio.exe'
      },
      {
        label: '下载 Android 遥控端 APK (v1.0.0)',
        platform: 'Android APK',
        version: 'v1.0.0',
        size: '4.2 MB',
        note: '手机端任务触发与状态查看控制器',
        url: 'https://github.com/philo-max/youtube-shorts-pipeline/releases/download/v1.0.0/YouTube-Shorts-Controller.apk'
      }
    ]
  },
  {
    slug: 'agy-wallpaper',
    name: 'AGY Wallpaper Engine · 动态壁纸引擎',
    enName: 'AGY WALLPAPER ENGINE',
    cat: 'AIGC 与桌面创作',
    catSlug: 'aigc',
    status: 'commercial',
    statusLabel: '商业化筹备 · 闭源',
    version: 'v1.0.0',
    platform: 'Windows / Antigravity Sidecar',
    platformTags: ['Desktop Plugin'],
    featured: false,
    tone: 'ink',
    coverKind: 'mock-shader',
    coverCaption: 'WebGL2 GLSL · Steam 壁纸库桥接 · 全局毛玻璃',
    tagline: '桌面 IDE 动态壁纸与毛玻璃视觉增强引擎，把交互式 WebGL2 GLSL 着色器与 Steam Wallpaper Engine 场景无缝嵌入工作台。',
    summary: '通过本地桥接服务与实时着色器渲染管线，让开发者在桌面端直接加载交互式 WebGL2 流体/极光 GLSL 着色器或本地 Steam Wallpaper Engine 视频/网页壁纸库，并精细控制全窗口毛玻璃透明度与视觉对比度。',
    tags: ['WebGL2', 'GLSL Shaders', 'Node.js', 'Glassmorphism', 'Sidecar'],
    repoUrl: '',
    positioning: '把单调枯燥的代码工作台变成兼顾可读性与氛围感的个人数字桌面，支持一键挂载、卸载与多材质参数实时微调。',
    features: [
      '内置多种交互式 WebGL2 GLSL 着色器（霓虹流体极光、星云网格等）与鼠标响应物理场',
      '无缝扫描并桥接本地 Steam Wallpaper Engine 视频与 WebGL 场景库',
      '细粒度全窗口毛玻璃折射与透明度滑杆调节，兼顾背景动态美感与代码阅读清晰度',
      '提供一键挂载/卸载脚本与独立本地 HTTP 控制台'
    ],
    highlights: [
      '支持后台静默挂起与独立热更新，不干扰主工作区文件结构',
      '当前作为商业化美化引擎闭源打磨中，暂未公开分发安装包'
    ],
    gallery: [],
    downloads: []
  },
  {
    slug: 'remielle-pet',
    name: '灵绘桌宠 · 蕾米桌面伴侣',
    enName: 'REMIELLE COMPANION',
    cat: 'AIGC 与桌面创作',
    catSlug: 'aigc',
    status: 'commercial',
    statusLabel: '商业化筹备 · 闭源',
    version: 'v1.0',
    platform: 'Windows Desktop (PyQt5)',
    platformTags: ['Windows Desktop'],
    featured: false,
    tone: 'warm',
    coverKind: 'sprite',
    coverImg: './media/projects/remielle-idle.png',
    coverCaption: '透明无边框 · 9 态动画 · 物理拖拽弹跳',
    tagline: '基于 PyQt5 与定制角色序列帧的轻量透明桌面伴侣，支持状态感知切换、物理掉落弹跳、多档缩放与系统托盘控制。',
    summary: '围绕原创 Q 版绘画小天使形象打造的桌面陪伴应用矩阵（覆盖多角色与状态表情体系）。无边框透明窗口直接悬浮于桌面所有窗口之上，支持左键自由拖拽抛落物理弹跳、点击随机互动、4 档比例切换与工作状态联动。',
    tags: ['Python', 'PyQt5', 'Pillow', 'Desktop Sprite', 'AIGC Art'],
    repoUrl: '',
    positioning: '把 AIGC 生成的高一致性角色序列帧落地成真正低占用、可互动、能在桌面陪写代码的轻量桌面伴侣产品。',
    features: [
      '纯透明无边框置顶渲染，支持 7-9 种精细动作状态（待机、奔跑、挥手、连续绘画、得意庆祝等）',
      '物理拖拽松手自由落体与桌面边缘回弹动效，点击触发随机表情反馈',
      '系统托盘常驻管理：支持快速隐藏/显示、动作切换与 4 档比例（极小至大尺寸）调整',
      '同步沉淀商业化与版权资产规范文档、端到端状态校验脚本与 PyInstaller 打包流'
    ],
    highlights: [
      '同一套引擎抽象出 Angelina、Misaka、Remielle、XiaoLemi 等多角色桌面伴侣体系',
      '内存占用极低，开箱即用无需额外运行库'
    ],
    gallery: [
      { src: './media/projects/remielle-idle.png', caption: '待机态 · Idle' },
      { src: './media/projects/remielle-draw.png', caption: '专注工作中 · Drawing' },
      { src: './media/projects/remielle-smug.png', caption: '任务完成庆祝 · Celebration' }
    ],
    downloads: []
  },
  {
    slug: 'cv-craft',
    name: 'CV Craft & Convert · 简历排版编辑器',
    enName: 'CV CRAFT & CONVERT',
    cat: '效率与实验工具',
    catSlug: 'tools',
    status: 'open',
    statusLabel: '仓库公开',
    version: 'v1.1.1',
    platform: 'Windows / Web',
    platformTags: ['Windows EXE'],
    featured: false,
    tone: 'slate',
    coverKind: 'mock-cv',
    coverCaption: '微米级 A4 排版 · 3x 高清导出 · 离线白噪音',
    tagline: '专为极客与技术求职者设计的模块化简历排版系统，支持单页智能缩放、3x 无损长图导出与本地 BGE-M3 岗位匹配提示。',
    summary: '把 CSS 精确排版带入简历制作流程：提供边距/行距/模块间距微米级滑块、一键压缩至单页 A4、3 倍精度离线 Canvas PNG 与分页/单页双轨 PDF 导出，还内置 YOLOv8 证件照规范检测动画与 Web Audio 合成雨声白噪音。',
    tags: ['React', 'Tauri / Electron', 'jsPDF', 'Canvas 3x', 'Web Audio'],
    repoUrl: 'https://github.com/philo-max/CV-Craft-Convert',
    positioning: '告别 Word 调一处格式全页崩掉的痛苦，用所见即所得的前端排版引擎精准掌控每一毫米的 A4 简历版面。',
    features: [
      '微米级版面调控：实时调节页面边距、模块间距、行高、配色与标题装饰风格',
      '智能单页拟合：内容略超一页时自动按黄金比例微缩间距，确保完整落入单页 A4',
      '双轨导出：3x 超清长图 PNG、A4 自动切片图、单页自适应 PDF 与多页分页 PDF',
      '内置岗位关键词匹配评分提示与完全离线的 Web Audio 雨声白噪音专注环境'
    ],
    highlights: [
      '安装包仅 4.06 MB（Tauri/NSIS 轻量桌面打包），支持更新签名校验',
      '离线克隆节点渲染，彻底解决网页滚动条截断与侧栏挤压导出难题'
    ],
    gallery: [],
    downloads: [
      {
        label: '下载 Windows 安装包 (v1.1.1)',
        platform: 'Windows EXE',
        version: 'v1.1.1',
        size: '4.06 MB',
        note: 'Windows x64 安装向导，支持一键更新与离线 PDF/PNG 导出',
        url: 'https://github.com/philo-max/CV-Craft-Convert/releases/download/v1.1.1/CV.Craft_1.1.1_x64-setup.exe'
      }
    ]
  },
  {
    slug: 'smart-mfg',
    name: '智能制造 · 五模块数据可视化大屏',
    enName: 'SMART MFG DASHBOARD',
    cat: '机器视觉与工业',
    catSlug: 'vision',
    status: 'open',
    statusLabel: '仓库公开',
    version: 'v3.0',
    platform: 'Web (1920x1080)',
    platformTags: ['Web App'],
    featured: false,
    tone: 'forest',
    coverKind: 'mock-mfg',
    coverCaption: '仓库 · 物流 · AGV · 装配 · 检测 因果联动',
    tagline: '基于 Vue 3 + ECharts 的五模块工业基建数字孪生大屏，完整呈现产线物料流转与跨模块异常因果演练。',
    summary: '参照《明日方舟》RIIC 基建视觉语言打造的 1920x1080 等比缩放制造中控大屏。围绕“线上仓库 → 物流 → AGV → 装配 → 检测”真实产线数据模型构建 5 大下钻房间，并内置可注入故障的演练控制台观察连锁传导。',
    tags: ['Vue 3', 'TypeScript', 'Vite', 'ECharts', 'PLC Telemetry'],
    repoUrl: 'https://github.com/philo-max/smart-mfg-dashboards',
    positioning: '不堆砌毫无关系的假柱状图，而是用真实的“物流链、质量链、库存链”三条因果模型，把离散产线指标串联成可探索的业务故事。',
    features: [
      '基建总览与 5 大模块下钻：仓储站、调度站、制造站、检测站（5 子页）、贸易站',
      '演练控制台（按 S 呼出）：可主动注入 AGV 阻塞、装配故障或库存堆积，实时观察级联告警',
      '包含拧紧扭矩工艺窗口曲线、Cpk 孔径公差监控、RFID 物料追踪表与质量日报导出',
      '支持单模块 URL 参数直达模式（?unit=inspection），可直接嵌入工业组态 iframe'
    ],
    highlights: [
      '业务模型对齐真实笔记本电脑产线实训 PLC 点位表',
      '兼顾硬核工业视觉设计美感与 1x/2x/4x 时间倍速仿真调试'
    ],
    gallery: [],
    downloads: []
  },
  {
    slug: 'ying-live',
    name: '映现场 · YING LIVE 移动直播原型',
    enName: 'YING LIVE PROTOTYPE',
    cat: '效率与实验工具',
    catSlug: 'tools',
    status: 'prototype',
    statusLabel: '原型验证 · 闭源',
    version: 'v0.3.0',
    platform: 'Android 8.0+ / Mobile Web',
    platformTags: ['Android', 'Mobile WebRTC'],
    featured: false,
    tone: 'ink',
    coverKind: 'phone',
    coverImg: './media/projects/ying-live-immersive.png',
    coverCaption: 'Android 独立原型 · 两步开播 · 竖屏沉浸换台',
    tagline: '从移动网页演进到可独立运行的 Android 直播原型，保留两步确认开播和竖屏滑动换台。',
    summary: 'v0.3.0 新增 Android 独立原型，无需另起 Node 服务即可在设备上体验。摄像头只在主动开启本机预览后使用，确认画面后再开播。默认分享链接仅在同一设备有效；跨手机互动需要连接另行部署的兼容 HTTPS 服务。',
    tags: ['Android', 'WebRTC', 'WebSocket', 'Mobile Web', 'Playwright'],
    repoUrl: '',
    positioning: '验证移动网页与 Android 上的音视频采集、竖屏手势和直播信令，区分单机体验与跨设备联机。',
    features: [
      '两步防误开播：第一步仅本地开启摄像头预览，检查环境后再确认创建房间并推流',
      '观众竖屏沉浸模式：450ms 手势防抖切台，聊天滚屏与底部视频控件区智能隔离手势',
      '切换频道与离开房间时严格关闭旧 RTCPeerConnection 并释放媒体采集轨道',
      '配套单元/集成测试与合成摄像头 Playwright 浏览器自动化验收报告'
    ],
    highlights: [
      'Android 版可单机体验，不包含已部署的公网后台',
      'Android v0.3.0 仅作原型展示，暂未提供公开安装包'
    ],
    gallery: [
      { src: './media/projects/ying-live-home.png', caption: '早期 Web 原型：发现首页与频道分区' },
      { src: './media/projects/ying-live-immersive.png', caption: '早期 Web 原型：竖屏沉浸观看与实时聊天' }
    ],
    downloads: []
  },
  {
    slug: 'zhihui-campus',
    name: '智汇校园与社区助老跨端系统',
    enName: 'ZHIHUI CAMPUS & ELDERCARE',
    cat: '效率与实验工具',
    catSlug: 'tools',
    status: 'commercial',
    statusLabel: '商业化筹备 · 闭源',
    version: 'v1.0.0',
    platform: 'H5 / 微信小程序 / Android',
    platformTags: ['uni-app Cross-Platform'],
    featured: false,
    tone: 'warm',
    coverKind: 'mock-campus',
    coverCaption: 'uni-app + Vue 3 + TypeScript · 多端构建流',
    tagline: '面向高校与社区助老场景的跨端互助服务系统，一套 Vue 3 代码同步输出 H5、微信小程序与 Android 原生应用。',
    summary: '采用 uni-app + Vue 3 + TypeScript 架构的跨端服务平台，打通了开发/预发/生产多环境构建管线、自动化包体体积检查、全量 TypeScript 类型校验以及端到端 Android Gradle 原生出包脚本。',
    tags: ['uni-app', 'Vue 3', 'TypeScript', 'WeChat MiniProgram', 'Android'],
    repoUrl: '',
    positioning: '将校园志愿服务与社区助老预约、状态追踪和适老化交互统一到一个跨端底座上，兼顾长辈端清晰度与小程序触达率。',
    features: [
      '一套代码同时编译交付 H5 网页、微信小程序（staging/prod）与 Android 安装包',
      '工程化完善：内置 vue-tsc 类型检查、ESLint、包体积门禁校验与 CI 构建脚本',
      '支持服务预约、状态回执、分类导航与多角色端协同视图'
    ],
    highlights: [
      '具备完整的生产级多端构建脚本与版本发布审计规范（NEXT_RELEASE_AUDIT）',
      '当前作为商业化落地方案持续打磨中'
    ],
    gallery: [],
    downloads: []
  }
];
