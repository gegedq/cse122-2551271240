# Bài 28: Trình chiếu ảnh Carousel & Nav Pills Tabs

## Mô tả (Description)

Trang giới thiệu hành trình du lịch kết hợp bộ trình chiếu ảnh **Bootstrap 6 Carousel Overlay** (dựng trên CSS `scroll-snap`) với 3 điểm đến nổi bật và thanh **Nav Pills / Tab Content** chuyển đổi thông tin.

## Cấu trúc thư mục

```text
ex28/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Tính năng & đặc tả giao diện

- Khung `.container` giới hạn tối đa `900px`; Carousel `#trinh.carousel.carousel-overlay.slide` có `data-bs-autoplay="true"`, 3 slide cao `360px` desktop (`240px` mobile) kèm `object-fit: cover` và hộp chú thích phủ nền đen mờ.
- Hàng điều khiển `.carousel-overlay-controls` gồm nút Trước, 3 chấm chỉ mục `.carousel-indicators` và nút Tiếp.
- Thanh `ul.nav.nav-pills` căn giữa với 3 tab (`Giới thiệu`, `Lịch trình`, `Chi phí`) dùng `data-bs-toggle="tab"` tới `#t1`, `#t2`, `#t3`.

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Mở bằng **VS Code** kèm tiện ích **Live Server** (hoặc chạy `npm start`) để `<script type="module">` của Bootstrap 6 hoạt động đúng chuẩn.
