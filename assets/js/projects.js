/**
 * ============================================================
 * PROJECTS DATA — HANH DINH PORTFOLIO
 * Quản lý tập trung toàn bộ dữ liệu dự án (song ngữ VI / EN).
 * Thêm phần tử mới vào mảng window.PORTFOLIO_PROJECTS để hiển
 * thị tự động mà không cần chỉnh sửa cấu trúc HTML.
 *
 * category hỗ trợ: 'web-development', 'backend', 'saas', 'ai', 'automation', 'game'
 * ============================================================
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'store-manager',
    title: 'Store Manager',
    description:
      'Phần mềm quản lý cửa hàng hướng đến mô hình SaaS.',
    image: 'assets/images/projects/store-manager.webp',
    imageAlt: 'Minh họa dashboard phần mềm quản lý cửa hàng SaaS Store Manager',
    categories: ['saas', 'web-development'],
    categoryLabel: 'SaaS • Phát triển Web',
    technologies: ['Laravel', 'MySQL', 'JavaScript'],
    details: {
      overview:
        'Phần mềm quản lý cửa hàng theo hướng SaaS với bảng điều khiển theo dõi gọn gàng.',
      highlights: [
        'Quản lý dữ liệu cửa hàng tập trung',
        'Giao diện bảng điều khiển trực quan',
        'Tự động tổng hợp thông tin vận hành',
        'Dễ mở rộng theo nhu cầu sử dụng'
      ],
    },
    en: {
      description:
        'Retail store management web app designed around a SaaS model.',
      imageAlt: 'Illustration of the Store Manager SaaS dashboard',
      categoryLabel: 'SaaS • Web Development',
      details: {
        overview:
          'SaaS-oriented store management web application with a clean operational dashboard.',
        highlights: [
          'Centralized store data',
          'Clean dashboard interface',
          'Operational summaries',
          'Built to scale with needs'
        ],
      }
    },
    demoUrl: '',
    githubUrl: ''
  },
  {
    id: 'tours-travel',
    title: 'Tours Travel',
    description:
      'Website giới thiệu điểm đến và các dịch vụ du lịch, tập trung vào trải nghiệm khám phá.',
    image: 'assets/images/projects/tours-travel.webp',
    imageAlt: 'Phong cảnh núi non và ruộng bậc thang Việt Nam minh họa dự án Tours Travel',
    categories: ['web-development', 'backend'],
    categoryLabel: 'Phát triển Web • API',
    technologies: ['Laravel', 'Vue.js', 'REST API'],
    details: {
      overview:
        'Website giới thiệu điểm đến và tour du lịch, kết hợp Laravel API và giao diện Vue.js.',
      highlights: [
        'Giới thiệu điểm đến & dịch vụ du lịch',
        'Giao diện khám phá mượt mà',
        'Kết nối dữ liệu linh hoạt',
        'Hiển thị đẹp trên máy tính & điện thoại'
      ],
    },
    en: {
      description:
        'Travel destination and tour showcase website focused on smooth discovery.',
      imageAlt: 'Vietnam mountain terraced fields illustrating Tours Travel',
      categoryLabel: 'Web Development • API',
      details: {
        overview:
          'Destination and tour showcase combining a Laravel REST API backend with a Vue.js frontend.',
        highlights: [
          'Destinations & tour listings',
          'Smooth browsing experience',
          'Flexible API data layer',
          'Great on desktop & mobile'
        ],
      }
    },
    demoUrl: '',
    githubUrl: ''
  },
  {
    id: 'ai-studio',
    title: 'AI Studio',
    description:
      'Nền tảng tích hợp AI, hỗ trợ xử lý dữ liệu và tạo nội dung tự động bằng AI.',
    image: 'assets/images/projects/ai-studio.webp',
    imageAlt: 'Minh họa nền tảng tích hợp và tạo nội dung AI Studio',
    categories: ['web-development', 'ai', 'automation'],
    categoryLabel: 'Phát triển Web • AI Integration',
    technologies: ['AI APIs', 'Laravel', 'React', 'Queue', 'Docker'],
    role: 'Vai trò: Phát triển Backend & tích hợp AI',
    details: {
      overview:
        'Nền tảng tích hợp AI, cung cấp luồng xử lý tác vụ AI, quản lý phiên làm việc và tạo nội dung thông minh.',
      highlights: [
        'Tích hợp đa mô hình và dịch vụ AI',
        'Xử lý tác vụ tạo nội dung qua hàng đợi nền',
        'Quản lý dữ liệu đầu vào & kết quả rõ ràng',
        'Dễ mở rộng thêm tính năng AI mới'
      ],
    },
    en: {
      description:
        'AI-powered platform for processing workflows and generating content automatically.',
      imageAlt: 'Illustration of the AI Studio content platform',
      categoryLabel: 'Web Development • AI Integration',
      role: 'Role: Backend Development & AI Integration',
      details: {
        overview:
          'AI integration platform built for AI task pipelines, session handling, and intelligent content generation.',
        highlights: [
          'Multi-provider AI integration',
          'Background queue processing for AI jobs',
          'Structured input & output management',
          'Built to plug in new AI workflows easily'
        ],
      }
    },
    demoUrl: '',
    githubUrl: ''
  },
  {
    id: 'tts-service',
    title: 'TTS Service',
    description:
      'Hệ thống chuyển đổi văn bản thành giọng nói, tích hợp nhiều dịch vụ TTS qua API.',
    image: 'assets/images/projects/tts-service.webp',
    imageAlt: 'Minh họa hệ thống chuyển văn bản thành giọng nói TTS Service',
    categories: ['ai', 'backend', 'saas'],
    categoryLabel: 'AI • Backend • API',
    technologies: ['REST API', 'TTS Engines', 'Queue', 'Redis', 'Docker'],
    role: 'Vai trò: Thiết kế API & tích hợp dịch vụ TTS',
    details: {
      overview:
        'Hệ thống Text-to-Speech (tts.eplapp.com) cho phép kết nối linh hoạt nhiều nhà cung cấp giọng đọc AI qua một API thống nhất.',
      highlights: [
        'Tích hợp nhiều dịch vụ TTS qua cùng một giao diện',
        'Tự động xử lý & lưu trữ file âm thanh',
        'Quản lý hạn mức, hàng đợi và trạng thái tác vụ',
        'Triển khai ổn định bằng Docker'
      ],
      note: 'Hệ thống triển khai tại tts.eplapp.com.'
    },
    en: {
      description:
        'Text-to-speech service integrating multiple voice synthesis providers behind a unified API.',
      imageAlt: 'Illustration of the TTS Service voice API platform',
      categoryLabel: 'AI • Backend • API',
      role: 'Role: API Design & TTS Integration',
      details: {
        overview:
          'Text-to-Speech platform (tts.eplapp.com) unifying multiple AI voice providers behind a single reliable API.',
        highlights: [
          'Multi-provider TTS adapter architecture',
          'Automated audio synthesis & storage',
          'Job queue, status tracking & quota control',
          'Containerized deployment with Docker'
        ],
        note: 'Deployed at tts.eplapp.com.'
      }
    },
    demoUrl: '',
    githubUrl: ''
  },
  {
    id: 'video-tin-tuc-bao',
    title: 'Video Tin Tức Báo',
    description:
      'Hệ thống tự động tạo video tin tức từ bài báo, xử lý giọng đọc và phụ đề đồng bộ.',
    image: 'assets/images/projects/video-tin-tuc-bao.webp',
    imageAlt: 'Minh họa hệ thống tự động tạo video tin tức Video Tin Tức Báo',
    categories: ['ai', 'automation', 'web-development'],
    categoryLabel: 'Automation • AI • Video Processing',
    technologies: ['Automation', 'TTS', 'FFmpeg', 'AI Pipeline', 'Docker'],
    role: 'Vai trò: Xây dựng luồng tự động hóa & xử lý video',
    details: {
      overview:
        'Công cụ tự động hóa sản xuất video tin tức (videotintucbao.eplapp.com) từ nội dung báo chí, ghép giọng đọc AI, hình ảnh và phụ đề tự động.',
      highlights: [
        'Tự động chuyển bài viết thành kịch bản video',
        'Tạo giọng đọc AI & đồng bộ phụ đề chính xác',
        'Tự động dựng khung hình, âm thanh & xuất video',
        'Giảm mạnh thời gian sản xuất nội dung thủ công'
      ],
      note: 'Hệ thống triển khai tại videotintucbao.eplapp.com.'
    },
    en: {
      description:
        'Automated pipeline that turns news articles into finished videos with voiceover and synced subtitles.',
      imageAlt: 'Illustration of the automated news video generator',
      categoryLabel: 'Automation • AI • Video Processing',
      role: 'Role: Automation Pipeline & Video Processing',
      details: {
        overview:
          'News video automation platform (videotintucbao.eplapp.com) combining AI voiceover, media assets, and synchronized subtitles.',
        highlights: [
          'Article-to-video script automation',
          'AI narration with synced subtitles',
          'Automated rendering, audio & export flow',
          'Dramatically cuts manual editing time'
        ],
        note: 'Deployed at videotintucbao.eplapp.com.'
      }
    },
    demoUrl: '',
    githubUrl: ''
  },
  {
    id: 'tiktok-live-game',
    title: 'TikTok Live Game',
    description:
      'Hệ thống trò chơi tương tác trực tiếp với livestream TikTok, quản lý phòng chơi và overlay.',
    image: 'assets/images/projects/tiktok-live-game.webp',
    imageAlt: 'Minh họa trò chơi tương tác livestream TikTok Live Game',
    categories: ['game', 'backend'],
    categoryLabel: 'Game Development • Real-time Systems',
    technologies: ['WebSocket', 'Real-time', 'Overlay UI', 'Node.js', 'Docker'],
    role: 'Vai trò: Phát triển hệ thống realtime & phòng chơi',
    details: {
      overview:
        'Hệ thống game tương tác realtime với livestream TikTok (tiktoklivegame.eplapp.com), hỗ trợ quản lý phòng chơi, sự kiện người xem và overlay hiển thị mượt.',
      highlights: [
        'Đồng bộ sự kiện livestream theo thời gian thực',
        'Quản lý phòng chơi và trạng thái người tham gia',
        'Overlay hiển thị gọn nhẹ, tối ưu khi phát trực tiếp',
        'Hoạt động ổn định khi có tương tác liên tục'
      ],
      note: 'Hệ thống triển khai tại tiktoklivegame.eplapp.com.'
    },
    en: {
      description:
        'Interactive TikTok livestream game system featuring real-time room management and overlays.',
      imageAlt: 'Illustration of the TikTok Live Game interactive system',
      categoryLabel: 'Game Development • Real-time Systems',
      role: 'Role: Real-time System & Room Logic',
      details: {
        overview:
          'Real-time interactive game system for TikTok Live (tiktoklivegame.eplapp.com), managing game rooms, viewer events, and live overlays.',
        highlights: [
          'Real-time livestream event synchronization',
          'Room & player state management',
          'Lightweight stream-ready overlay UI',
          'Resilient under continuous viewer bursts'
        ],
        note: 'Deployed at tiktoklivegame.eplapp.com.'
      }
    },
    demoUrl: '',
    githubUrl: ''
  },
  {
    id: 'unity-mini-games',
    title: 'Unity Mini Games',
    description:
      'Bộ trò chơi giải trí tương tác như bắn bóng, cờ vua, cờ caro phát triển bằng Unity 6.',
    image: 'assets/images/projects/unity-mini-games.webp',
    imageAlt: 'Minh họa bộ trò chơi Unity Mini Games gồm bắn bóng, cờ vua và cờ caro',
    categories: ['game'],
    categoryLabel: 'Game Development • Interactive Games',
    technologies: ['Unity 6', 'C#', 'WebGL', 'Facebook Instant Games'],
    role: 'Vai trò: Lập trình gameplay & xuất bản WebGL',
    details: {
      overview:
        'Tuyển tập các mini game giải trí (bắn bóng, cờ vua, cờ caro) được xây dựng trên Unity 6, tối ưu để chơi mượt trực tiếp trên trình duyệt và nền tảng game nhanh.',
      highlights: [
        'Đa dạng thể loại: bắn bóng, cờ vua, cờ caro',
        'Tối ưu hiệu năng Unity 6 WebGL trên web & mobile',
        'Giao diện nhẹ, dễ chơi ngay không cần cài đặt',
        'Sẵn sàng tích hợp SDK & xuất bản đa nền tảng'
      ],
      note: 'Phát triển bằng Unity 6.'
    },
    en: {
      description:
        'Collection of casual interactive games including bubble shooter, chess, and tic-tac-toe built with Unity 6.',
      imageAlt: 'Illustration of Unity Mini Games: bubble shooter, chess, and tic-tac-toe',
      categoryLabel: 'Game Development • Interactive Games',
      role: 'Role: Gameplay Programming & WebGL Build',
      details: {
        overview:
          'Casual game suite (bubble shooter, chess, tic-tac-toe) developed in Unity 6 and optimized for instant browser play.',
        highlights: [
          'Multiple genres: bubble shooter, chess & tic-tac-toe',
          'Optimized Unity 6 WebGL performance',
          'Instant-play lightweight UI with no install',
          'Ready for SDK & cross-platform publishing'
        ],
        note: 'Built with Unity 6.'
      }
    },
    demoUrl: '',
    githubUrl: ''
  }
];
