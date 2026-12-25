# Bài 25: Trang du lịch CSE.TLU Travel với Bootstrap 6

## Mô tả (Description)

Trang giới thiệu du lịch CSE.TLU Travel xây dựng bằng **Bootstrap 6.0.0-alpha.2** (ESM), bao gồm thanh điều hướng Navbar Drawer responsive, khối Hero Banner, lưới 3 địa danh nổi bật và chân trang.

## Cấu trúc thư mục

```text
ex25/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Tính năng & đặc tả giao diện

- Nạp chuẩn **Bootstrap 6.0.0-alpha.2** với `<script type="module">` và `data-bs-theme="light"` đảm bảo độ tương phản cao trên mọi trình duyệt.
- Navbar có menu Drawer thích ứng trên màn hình nhỏ, lưới 3 thẻ địa danh (`#vinh-ha-long`, `#thac-ban-gioc`, `#fansipan`) có chiều cao ảnh đồng nhất `180px` (`object-fit: cover`).
- Tùy chỉnh `css/style.css` với biến `:root`, hiệu ứng `.card:hover`, `.card:target`, `:focus-visible`, responsive tiêu đề Hero và `prefers-reduced-motion`.

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Mở bằng **VS Code** kèm tiện ích **Live Server** (hoặc chạy `npm start`) để `<script type="module">` của Bootstrap 6 hoạt động đúng chuẩn.

## Minh họa mã nguồn nổi bật

```html
<html lang="vi" data-bs-theme="light">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

## Hướng dẫn chạy (Usage)

1. Mở thư mục bài tập bằng **VS Code** và chạy tệp `ex25/index.html` qua tiện ích **Live Server** (bắt buộc để `<script type="module">` của Bootstrap 6 hoạt động chuẩn, tránh lỗi CORS).
2. Mở DevTools (`F12`) kiểm tra giao diện trên Desktop (`1280px`), Tablet (`768px`) và Mobile (`375px`).

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (`1280px`) | Mở qua Live Server | Navbar, Hero Banner, lưới 3 thẻ địa danh cao `180px` khớp đặc tả, 0 lỗi Console/Network |
| Điều hướng neo đích | Bấm "Xem thêm" từng thẻ | Cuộn mượt tới đúng `#vinh-ha-long`, `#thac-ban-gioc`, `#fansipan` kèm viền `.card:target` |
| Responsive (`768px` / `375px`) | Thu nhỏ khung trình duyệt | Drawer Navbar hoạt động mượt, lưới thẻ tự co giãn theo Bootstrap Grid, không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, thuộc tính ARIA, `decoding="async"` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 Semantic & ARIA
- Bootstrap 6.0.0-alpha.2 (ESM, Navbar Drawer, Grid, Cards)
- CSS3 (Custom Properties, `.card:target`, Responsive, `prefers-reduced-motion`)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex25/](https://gegedq.github.io/cse122-2551271240/ex25/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
