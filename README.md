# Hạnh Đinho — Personal Portfolio

Website portfolio cá nhân theo phong cách **Premium Dark Cinematic + Emerald Neon** (hỗ trợ Dark/Light mode), xây dựng thuần bằng **HTML5, CSS3 và Vanilla JavaScript ES6+**. Không cần `npm install`, không cần build, mở trực tiếp `index.html` và deploy thẳng lên **GitHub Pages**.

- **URL dự kiến:** `https://hanhdinho5.github.io`
- **Tech Stack:** HTML5 · CSS3 (Grid, Flexbox, CSS Variables) · Vanilla JS ES6+ · Lucide Icons CDN · Google Fonts (Manrope & Inter) · Intersection Observer API

---

## Cấu trúc thư mục

```text
hanh-portfolio/
├── index.html
├── README.md
├── .gitignore
└── assets/
    ├── css/
    │   ├── style.css          # Design system, layout & components (Dark + Light mode)
    │   ├── animations.css     # Scroll reveal, subtle motion & prefers-reduced-motion
    │   └── responsive.css     # Tối ưu riêng cho Desktop, Tablet & Mobile (320px–1920px)
    ├── js/
    │   ├── config.js          # Cấu hình trung tâm: tên, liên hệ, social, CV, SEO
    │   ├── projects.js        # Dữ liệu danh sách dự án & nội dung modal chi tiết
    │   └── main.js            # Navigation, theme, accordion, filter, modal, mailto form
    ├── images/
    │   ├── avatar.webp        # Ảnh chân dung minh họa (thay bằng ảnh thật của bạn)
    │   ├── about.webp         # Ảnh góc làm việc
    │   ├── services.webp      # Ảnh minh họa dịch vụ & AI automation
    │   ├── og-image.webp      # Ảnh Open Graph (1200x630)
    │   └── projects/          # Ảnh thumbnail dự án (tỷ lệ 16:9)
    │       ├── etruyen.webp
    │       ├── feedyrecipes.webp
    │       ├── store-manager.webp
    │       └── tours-travel.webp
    └── cv/
        └── hanh-dinh-cv.pdf   # File CV placeholder (thay bằng CV thật của bạn)
```

---

## 1. Chạy website tại máy local

### Cách 1: Mở trực tiếp
Mở file `index.html` bằng trình duyệt (Chrome, Edge, Firefox, Safari).

### Cách 2: Chạy bằng HTTP server tĩnh (khuyên dùng khi kiểm thử đầy đủ)
```bash
python3 -m http.server 8000
```
Sau đó truy cập: `http://localhost:8000`

---

## 2. Thay ảnh cá nhân & ảnh dự án

> **Lưu ý:** Ảnh `assets/images/avatar.webp` và các ảnh minh họa hiện tại là **ảnh đồ họa placeholder** theo cùng tông màu Dark Emerald (do dịch vụ tạo ảnh AI tạm thời quá tải HTTP 503 khi khởi tạo). Bạn nên thay bằng ảnh chân dung thật và ảnh chụp giao diện thực tế trước khi public.

| File | Vị trí | Kích thước / Tỷ lệ gợi ý |
| --- | --- | --- |
| `assets/images/avatar.webp` | Hero | 800×1000 px (4:5), nền tối càng đẹp |
| `assets/images/about.webp` | About | 1280×800 px (16:10) |
| `assets/images/services.webp` | Services | 1280×720 px (16:9) |
| `assets/images/og-image.webp` | Open Graph / Social share | 1200×630 px |
| `assets/images/projects/*.webp` | Project Cards & Modal | 1280×720 px (16:9) |

Chỉ cần ghi đè file cùng tên (giữ định dạng `.webp`) hoặc cập nhật đường dẫn trong `index.html` / `assets/js/projects.js`.

---

## 3. Cập nhật thông tin cá nhân & liên hệ

Mở `assets/js/config.js` và thay các giá trị placeholder:

```js
window.PORTFOLIO_CONFIG = {
  brandName: 'Hạnh Đinho',
  englishName: 'Hanh Dinh',
  role: 'Full-stack Developer',
  subRole: 'Backend-oriented Full-stack Developer',
  slogan: 'Code. Create. Inspire.',

  // Đổi thành true nếu bạn đang sẵn sàng nhận cơ hội mới
  showAvailabilityBadge: false,

  email: 'email-that-cua-ban@gmail.com',
  isEmailPlaceholder: false, // Đổi thành false sau khi thay email thật
  phone: '09xx xxx xxx',
  location: 'Hà Nội, Việt Nam',
  currentJobPeriod: 'MM/YYYY – Hiện tại',

  socials: {
    github: 'https://github.com/hanhdinho5',
    linkedin: 'https://www.linkedin.com/in/your-username',
    facebook: 'https://www.facebook.com/your-username'
  },

  cvPath: 'assets/cv/hanh-dinh-cv.pdf',
  websiteUrl: 'https://hanhdinho5.github.io'
};
```

Ngoài ra, bạn cũng nên cập nhật `email`/`sameAs` trong thẻ `<script type="application/ld+json">` ở `index.html` để dữ liệu SEO đồng bộ hoàn toàn.

---

## 4. Thay nội dung văn bản

- Giới thiệu, học vấn, kinh nghiệm, dịch vụ: chỉnh trực tiếp trong `index.html` tại các section `#about`, `#skills`, `#experience`, `#services`.
- Mỗi thông tin chưa xác nhận (như `[Tháng/Năm bắt đầu]`, `[Thành phố, Việt Nam]`) đều nằm rõ ràng để bạn dễ tìm và thay thế.

---

## 5. Thêm / chỉnh sửa dự án

Mở `assets/js/projects.js` và thêm một object mới vào mảng `window.PORTFOLIO_PROJECTS`:

```js
{
  id: 'ten-du-an',
  title: 'Tên dự án',
  description: 'Mô tả ngắn gọn dự án.',
  image: 'assets/images/projects/ten-du-an.webp',
  imageAlt: 'Mô tả ảnh minh họa',
  categories: ['web-development', 'backend'], // 'web-development' | 'backend' | 'saas'
  categoryLabel: 'Web Development • Backend',
  technologies: ['Laravel', 'MySQL', 'Docker'],
  role: 'Vai trò: Backend Developer',
  details: {
    overview: 'Mô tả chi tiết dự án và bài toán đã giải quyết.',
    highlights: ['REST API', 'Authentication', 'Redis Cache'],
    note: 'Ghi chú thêm về dự án.'
  },
  demoUrl: 'https://example.com',
  githubUrl: 'https://github.com/hanhdinho5/repo'
}
```

Không cần chỉnh sửa HTML — giao diện, bộ lọc, carousel di động và modal sẽ tự động cập nhật.

---

## 6. Thay file CV

Thay thế file `assets/cv/hanh-dinh-cv.pdf` bằng CV thật của bạn (giữ nguyên tên file) hoặc cập nhật đường dẫn `cvPath` trong `assets/js/config.js`.

---

## 7. Deploy lên GitHub Pages

1. Tạo repository tên **`hanhdinho5.github.io`** trên GitHub (chế độ Public).
2. Push toàn bộ source code lên nhánh `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/hanhdinho5/hanhdinho5.github.io.git
   git push -u origin main
   ```
3. Vào **Settings → Pages** của repository.
4. Tại mục **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` · `/ (root)`
5. Đợi 1–2 phút và truy cập `https://hanhdinho5.github.io`.

---

## 8. Cấu hình Custom Domain

1. Tại nhà cung cấp tên miền, trỏ bản ghi DNS:
   - 4 bản ghi `A` tới GitHub Pages IP: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - 1 bản ghi `CNAME` cho `www` trỏ tới `hanhdinho5.github.io`.
2. Trên GitHub, vào **Settings → Pages → Custom domain**, nhập domain của bạn và bấm **Save** (sẽ tự tạo file `CNAME`).
3. Bật **Enforce HTTPS** sau khi chứng chỉ SSL được cấp.
4. Cập nhật `websiteUrl` trong `assets/js/config.js` cùng `<link rel="canonical">`, `og:url`, `og:image` trong `index.html`.

