/**
 * ============================================================
 * PROJECTS DATA — HANH DINH PORTFOLIO
 * Quản lý tập trung toàn bộ dữ liệu dự án tại đây.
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
    categoryLabel: 'Web Development • Backend',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Redis', 'Docker'],
    role: 'Vai trò: [Cập nhật vai trò cụ thể của bạn]',
    details: {
      overview:
        'Dữ liệu khởi tạo mô tả nền tảng đọc truyện trực tuyến tích hợp quản trị nội dung, phân quyền người dùng và luồng đọc truyện miễn phí / trả phí.',
      highlights: [
        'Authentication',
        'JWT',
        'REST API',
        'Queue',
        'Redis',
        'SSE'
      ],
      note: 'Đây là nội dung khởi tạo. Hãy cập nhật mô tả đóng góp cá nhân, thời gian thực hiện và đường dẫn demo/repository trước khi công bố.'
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
    categoryLabel: 'Web Development',
    technologies: ['Laravel', 'Tailwind CSS', 'MySQL', 'Docker'],
    role: 'Vai trò: [Cập nhật vai trò cụ thể của bạn]',
    details: {
      overview:
        'Dữ liệu khởi tạo mô tả website chia sẻ công thức ẩm thực đi kèm hệ thống CMS quản trị nội dung và môi trường phát triển bằng Docker.',
      highlights: [
        'Content Management',
        'Admin CMS',
        'Frontend Integration',
        'Docker Environment'
      ],
      note: 'Đây là nội dung khởi tạo. Hãy xác nhận quyền sở hữu hoặc vai trò tham gia trước khi đưa vào hồ sơ chính thức.'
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
    categoryLabel: 'SaaS • Web Development',
    technologies: ['Laravel', 'MySQL', 'JavaScript'],
    role: 'Vai trò: [Cập nhật vai trò cụ thể của bạn]',
    details: {
      overview:
        'Dữ liệu khởi tạo mô tả ứng dụng web hỗ trợ quản lý cửa hàng theo hướng mô hình SaaS với giao diện bảng điều khiển trực quan.',
      highlights: [
        'Quản lý dữ liệu cửa hàng',
        'Kiến trúc backend Laravel',
        'Cơ sở dữ liệu MySQL',
        'Tương tác giao diện JavaScript'
      ],
      note: 'Đây là nội dung khởi tạo. Hãy bổ sung các module cụ thể bạn đã thực hiện cùng link demo nếu có.'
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
    categoryLabel: 'Web Development • API',
    technologies: ['Laravel', 'Vue.js', 'REST API'],
    role: 'Vai trò: [Cập nhật vai trò cụ thể của bạn]',
    details: {
      overview:
        'Dữ liệu khởi tạo mô tả website giới thiệu điểm đến và dịch vụ du lịch, kết hợp backend Laravel cung cấp REST API và giao diện Vue.js.',
      highlights: [
        'Thiết kế REST API với Laravel',
        'Tích hợp frontend Vue.js',
        'Tối ưu trải nghiệm khám phá điểm đến',
        'Hiển thị tương thích đa thiết bị'
      ],
      note: 'Đây là nội dung khởi tạo. Hãy cập nhật vai trò, phạm vi dự án và liên kết thực tế của bạn.'
    },
    demoUrl: '',
    githubUrl: ''
  }
];

