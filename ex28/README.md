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

## Minh họa mã nguồn nổi bật

```html
<div id="trinh" class="carousel carousel-overlay slide rounded overflow-hidden shadow" data-bs-autoplay="true">
  <div class="carousel-inner">...</div>
  <div class="carousel-overlay-controls">...</div>
</div>
```

## Hướng dẫn chạy (Usage)

1. Mở thư mục bài tập bằng **VS Code** và chạy tệp `ex28/index.html` qua tiện ích **Live Server** (bắt buộc để `<script type="module">` của Bootstrap 6 hoạt động chuẩn, tránh lỗi CORS).
2. Kiểm tra chuyển slide bằng nút Trước/Tiếp, các chấm chỉ mục và chuyển đổi 3 tab **Giới thiệu / Lịch trình / Chi phí**.

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Carousel (`1280px`) | Mở qua Live Server | Slide cao `360px` tự chạy (`autoplay`), nút Trước/Tiếp và 3 chấm chỉ mục hoạt động chuẩn |
| Nav Pills Tabs | Bấm lần lượt 3 tab `#t1`, `#t2`, `#t3` | Nội dung tab chuyển mượt, đúng `aria-selected` và trạng thái `.active` |
| Responsive (`576px` / `375px`) | Thu nhỏ khung trình duyệt | Ảnh slide tự thu về `240px`, hộp chú thích co chữ gọn gàng, không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, `visually-hidden`, `decoding="async"` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 Semantic & ARIA (`role="tablist"`, `role="tabpanel"`)
- Bootstrap 6.0.0-alpha.2 (ESM, Carousel Overlay, Nav Pills Tabs)
- CSS3 (Custom Properties, Responsive `576px`, `prefers-reduced-motion`)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex28/](https://gegedq.github.io/cse122-2551271240/ex28/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
