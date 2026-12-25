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
