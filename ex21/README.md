# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Mô tả (Description)

Cổng thông tin bài tập Lập trình Web thiết kế bằng CSS Grid Template Areas chia 4 vùng độc lập: Banner đầu trang, Menu điều hướng trái, Nội dung chính ở giữa và Cột quảng cáo bên phải.

## Cấu trúc thư mục

```text
ex21/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Nen6.GIF
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Tính năng & đặc tả giao diện

- Bố cục 4 vùng chuẩn bằng `grid-template-areas` (`200px 1fr 200px`), tự động xếp dọc 1 cột dưới `820px`.
- Banner dùng ảnh nền `Nen_banner.jpg` kết hợp logo `LogoTT.gif` và tiêu đề `h1.sr-only` (`clip-path: inset(50%)`) đảm bảo SEO mà không đè chữ lên ảnh.
- Hỗ trợ chế độ tối đồng bộ biến màu `:root`, `:focus-visible` và `decoding="async"`.
