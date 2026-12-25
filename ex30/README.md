# Bài 30: Bảng điều khiển quản trị Admin Dashboard

## Mô tả (Description)

Giao diện **Bảng điều khiển quản trị – CSE.TLU Admin** toàn màn hình xây dựng bằng **Bootstrap 6.0.0-alpha.2**, kết hợp Sidebar cố định `230px`, 4 thẻ chỉ số KPI kèm thanh tiến độ `6px` và danh sách Tiến độ theo chương.

## Cấu trúc thư mục

```text
ex30/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Tính năng & đặc tả giao diện

- Khung toàn màn hình `.container-fluid.px-0 > .row.g-0.min-vh-100` với `data-bs-theme="light"` đảm bảo độ tương phản chuẩn.
- Sidebar `aside.sidebar.bg-inverse.fg-white` rộng `230px`, tự động chuyển lên toàn chiều rộng (`100%`) ở màn hình nhỏ (`< 768px`).
- 4 thẻ KPI (`.md:col-3`) hiển thị Sinh viên (`128`), Đã nộp (`96`), Chưa nộp (`32`), Điểm TB (`7.8`) kèm thanh tiến độ `6px` (`--bs-progress-height: 6px`) và khối `ul.list-group.list-group-flush` 4 chương (`100%`, `85%`, `70%`, `50%`).

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Mở bằng **VS Code** kèm tiện ích **Live Server** (hoặc chạy `npm start`) để `<script type="module">` của Bootstrap 6 hoạt động đúng chuẩn.
