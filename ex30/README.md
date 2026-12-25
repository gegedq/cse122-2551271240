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

## Minh họa mã nguồn nổi bật

```css
.sidebar {
  width: 230px;
  flex-shrink: 0;
}

.progress {
  height: 6px;
  --bs-progress-height: 6px;
}
```

## Hướng dẫn chạy (Usage)

1. Mở thư mục bài tập bằng **VS Code** và chạy tệp `ex30/index.html` qua tiện ích **Live Server** (bắt buộc để `<script type="module">` của Bootstrap 6 hoạt động chuẩn, tránh lỗi CORS).
2. Mở DevTools (`F12`) kiểm tra bố cục Sidebar + 4 thẻ KPI trên Desktop (`1280px`) và chuyển bố cục dọc trên Mobile (`< 768px`).

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (`1280px`) | Mở qua Live Server | Sidebar `230px`, 4 thẻ KPI (`128 / 96 / 32 / 7.8`), thanh tiến độ `6px` khớp đặc tả |
| Tiến độ theo chương | Kiểm tra danh sách 4 chương | Hiển thị đủ 4 mốc `100%`, `85%`, `70%`, `50%` kèm thanh tiến độ và badge tương ứng |
| Responsive (`767.98px` / `375px`) | Thu nhỏ khung trình duyệt | Sidebar chuyển rộng `100%`, lưới KPI tự xếp dọc theo Bootstrap Grid, không tràn ngang |
| Accessibility | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, ARIA progressbar và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 Semantic (`aside`, `nav`, `main`, `article`, ARIA progressbar)
- Bootstrap 6.0.0-alpha.2 (ESM, Grid `md:col-3`, Progress, List Group, Badges)
- CSS3 (Custom Properties, Hover, `:focus-visible`, Responsive `767.98px`)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex30/](https://gegedq.github.io/cse122-2551271240/ex30/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
