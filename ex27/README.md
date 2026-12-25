# Bài 27: Trang Danh lam thắng cảnh (Card, Dialog & Accordion)

## Mô tả (Description)

Trang sản phẩm du lịch Danh lam thắng cảnh sử dụng **Bootstrap 6.0.0-alpha.2** kết hợp lưới 3 thẻ địa điểm, hộp thoại `<dialog class="dialog">` hiển thị thông tin động và Accordion `<details name="ac">`.

## Cấu trúc thư mục

```text
ex27/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Phân cấp heading chuẩn `h1 → h2`, 3 ảnh địa danh (`2-son-doong.jpg`, `5-mekong.jpg`, `6-phong-nha.jpg`) cao cố định `175px`, đủ `width`/`height`, `loading="lazy"` và `decoding="async"`.
- Hộp thoại `<dialog id="md">` lắng nghe sự kiện `show.bs.dialog` nạp tiêu đề (`#mdTitle`) và lịch trình (`#mdBody`) động từ thuộc tính `data-*`.
- Accordion dùng thẻ chuẩn HTML5 `<details name="ac">` kết hợp biến CSS `:root`, hover, `:focus-visible` và `prefers-reduced-motion`.

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Mở bằng **VS Code** kèm tiện ích **Live Server** (hoặc chạy `npm start`) để `<script type="module">` của Bootstrap 6 hoạt động đúng chuẩn.
