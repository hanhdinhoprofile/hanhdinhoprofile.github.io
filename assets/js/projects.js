/**
 * ============================================================
 * PROJECTS DATA — HANH DINH PORTFOLIO
 * Quản lý tập trung toàn bộ dữ liệu dự án (song ngữ VI / EN).
 * Thêm phần tử mới vào mảng window.PORTFOLIO_PROJECTS để hiển
 * thị tự động mà không cần chỉnh sửa cấu trúc HTML.
 *
 * category hỗ trợ: 'web-development', 'backend', 'saas'
 * ============================================================
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'etruyen',
    title: 'Etruyen',
    description:
      'Nền tảng đọc truyện trực tuyến với hệ thống quản lý nội dung và các chức năng đọc truyện miễn phí, trả phí.',
    image: 'assets/images/projects/etruyen.webp',
    imageAlt: 'Minh họa giao diện nền tảng đọc truyện trực tuyến Etruyen',
    categories: ['web-development', 'backend'],
    categoryLabel: 'Phát triển Web • Backend',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Redis', 'Docker'],
    role: 'Vai trò: [Cập nhật vai trò cụ thể của bạn]',
    details: {
      overview:
        'Nền tảng đọc truyện online có quản lý nội dung, phân quyền thành viên và đọc truyện miễn phí hoặc trả phí.',
      highlights: [
        'Đăng nhập & phân quyền người dùng',
        'Đọc truyện miễn phí & trả phí',
        'Hệ thống quản lý nội dung & chương truyện',
        'Tối ưu tốc độ & thông báo thời gian thực'
      ],
      note: 'Đây là nội dung khởi tạo. Hãy cập nhật mô tả đóng góp cá nhân, thời gian thực hiện và đường dẫn demo/repository trước khi công bố.'
    },
    en: {
      description:
        'Online reading platform with content management plus free and paid reading flows.',
      imageAlt: 'Illustration of the Etruyen online reading platform',
      categoryLabel: 'Web Development • Backend',
      role: 'Role: [Update your specific role]',
      details: {
        overview:
          'Online reading platform supporting content management, member permissions, and both free and paid chapters.',
        highlights: [
          'Auth & user permissions',
          'Free & paid reading flows',
          'Content & chapter management',
          'Fast caching & realtime alerts'
        ],
        note: 'Starter data. Please update your personal contribution, timeline, and live/repo URLs before publishing.'
      }
    },
    demoUrl: '',
    githubUrl: ''
  },
  {
    id: 'feedyrecipes',
    title: 'FeedyRecipes',
    description:
      'Nền tảng nội dung chia sẻ công thức nấu ăn với hệ thống CMS quản trị.',
    image: 'assets/images/projects/feedyrecipes.webp',
    imageAlt: 'Minh họa nền tảng chia sẻ công thức nấu ăn FeedyRecipes',
    categories: ['web-development'],
    categoryLabel: 'Phát triển Web',
    technologies: ['Laravel', 'Tailwind CSS', 'MySQL', 'Docker'],
    role: 'Vai trò: [Cập nhật vai trò cụ thể của bạn]',
    details: {
      overview:
        'Website chia sẻ công thức nấu ăn đi kèm trang quản trị bài viết và môi trường chạy Docker.',
      highlights: [
        'Quản lý nội dung & công thức',
        'Trang quản trị CMS dễ dùng',
        'Giao diện thân thiện đa thiết bị',
        'Môi trường triển khai ổn định'
      ],
      note: 'Đây là nội dung khởi tạo. Hãy xác nhận quyền sở hữu hoặc vai trò tham gia trước khi đưa vào hồ sơ chính thức.'
    },
    en: {
      description:
        'Recipe-sharing content platform powered by an easy-to-use admin CMS.',
      imageAlt: 'Illustration of the FeedyRecipes cooking platform',
      categoryLabel: 'Web Development',
      role: 'Role: [Update your specific role]',
      details: {
        overview:
          'Recipe-sharing website paired with an article/recipe admin CMS and a Docker-based runtime environment.',
        highlights: [
          'Recipe & content management',
          'User-friendly admin CMS',
          'Responsive multi-device UI',
          'Reliable deployment setup'
        ],
        note: 'Starter data. Please confirm project ownership or your exact role before publishing.'
      }
    },
    demoUrl: '',
    githubUrl: ''
  },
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
    role: 'Vai trò: [Cập nhật vai trò cụ thể của bạn]',
    details: {
      overview:
        'Phần mềm quản lý cửa hàng theo hướng SaaS với bảng điều khiển theo dõi gọn gàng.',
      highlights: [
        'Quản lý dữ liệu cửa hàng tập trung',
        'Giao diện bảng điều khiển trực quan',
        'Tự động tổng hợp thông tin vận hành',
        'Dễ mở rộng theo nhu cầu sử dụng'
      ],
      note: 'Đây là nội dung khởi tạo. Hãy bổ sung các module cụ thể bạn đã thực hiện cùng link demo nếu có.'
    },
    en: {
      description:
        'Retail store management web app designed around a SaaS model.',
      imageAlt: 'Illustration of the Store Manager SaaS dashboard',
      categoryLabel: 'SaaS • Web Development',
      role: 'Role: [Update your specific role]',
      details: {
        overview:
          'SaaS-oriented store management web application with a clean operational dashboard.',
        highlights: [
          'Centralized store data',
          'Clean dashboard interface',
          'Operational summaries',
          'Built to scale with needs'
        ],
        note: 'Starter data. Please add the exact modules you worked on and a live demo link if available.'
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
    role: 'Vai trò: [Cập nhật vai trò cụ thể của bạn]',
    details: {
      overview:
        'Website giới thiệu điểm đến và tour du lịch, kết hợp Laravel API và giao diện Vue.js.',
      highlights: [
        'Giới thiệu điểm đến & dịch vụ du lịch',
        'Giao diện khám phá mượt mà',
        'Kết nối dữ liệu linh hoạt',
        'Hiển thị đẹp trên máy tính & điện thoại'
      ],
      note: 'Đây là nội dung khởi tạo. Hãy cập nhật vai trò, phạm vi dự án và liên kết thực tế của bạn.'
    },
    en: {
      description:
        'Travel destination and tour showcase website focused on smooth discovery.',
      imageAlt: 'Vietnam mountain terraced fields illustrating Tours Travel',
      categoryLabel: 'Web Development • API',
      role: 'Role: [Update your specific role]',
      details: {
        overview:
          'Destination and tour showcase combining a Laravel REST API backend with a Vue.js frontend.',
        highlights: [
          'Destinations & tour listings',
          'Smooth browsing experience',
          'Flexible API data layer',
          'Great on desktop & mobile'
        ],
        note: 'Starter data. Please update your role, scope, and real URLs.'
      }
    },
    demoUrl: '',
    githubUrl: ''
  }
];
