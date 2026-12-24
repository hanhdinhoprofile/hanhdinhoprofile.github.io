# Hạnh Đinho — Portfolio

Website cá nhân của **Hạnh Đinho** (Full-stack Developer tại Hà Nội), viết thuần bằng HTML, CSS, JavaScript. Không cần cài đặt hay build, deploy thẳng lên GitHub Pages.

- **Link dự kiến:** `https://hanhdinho5.github.io`

## Chạy local
Mở trực tiếp `index.html`, hoặc:
```bash
python3 -m http.server 8000
```

## Chỉnh sửa nhanh
| Cần sửa | File |
| --- | --- |
| Email, SĐT, mạng xã hội, đường dẫn CV | `assets/js/config.js` |
| Danh sách & chi tiết dự án | `assets/js/projects.js` |
| Nội dung giới thiệu, năng lực, kinh nghiệm, dịch vụ | `index.html` |
| Ảnh chân dung | `assets/images/avatar.webp` |
| Ảnh dự án (16:9) | `assets/images/projects/*.webp` |
| File CV | `assets/cv/hanh-dinh-cv.pdf` |

## Deploy GitHub Pages
1. Tạo repo Public tên `hanhdinho5.github.io`.
2. Push toàn bộ source code lên nhánh `main`.
3. Vào **Settings → Pages → Deploy from a branch** → chọn `main` / `(root)`.
