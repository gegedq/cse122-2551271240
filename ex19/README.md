# Bài 19: Trang địa danh Mũi Né – Huyền bí và quyến rũ

## Mô tả (Description)

Trang giới thiệu địa danh du lịch Mũi Né – Phan Thiết – Hòn Rơm kết hợp bố cục 2 cột CSS Grid (`300px 1fr`), ảnh minh họa đổ bóng, tiêu đề vàng đồng có `text-shadow` và khung nội dung viền nét đứt màu cam.

## Cấu trúc thư mục

```text
ex19/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## Tính năng & đặc tả giao diện

- Tiêu đề màu vàng đồng `#C9A227` kèm hiệu ứng bóng chữ đa lớp `text-shadow`.
- Hộp nội dung `.hop-noi-dung` viền `2px dashed #E07B00`, nhấn mạnh địa danh Phan Thiết và Hòn Rơm màu đỏ đậm `#C62828`.
- Ảnh `muine.jpg` khai báo đủ `width="500" height="325"` và `decoding="async"`; tự chuyển 1 cột dưới `720px`.
