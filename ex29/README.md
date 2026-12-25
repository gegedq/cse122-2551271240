# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Mô tả (Description)

Giao diện "Bảng kết quả học tập" chuẩn quản trị xây dựng bằng **Bootstrap 6.0.0-alpha.2**, gồm bảng phản hồi `.table-responsive` với đầu bảng nền tối `data-bs-theme="dark"`, huy hiệu trạng thái `.badge.theme-*` và thanh phân trang tương tác.

## Cấu trúc thư mục

```text
ex29/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Tính năng & đặc tả giao diện

- Thanh tiêu đề gồm `<h1>` và huy hiệu `.badge.badge-lg.theme-primary` (`Học kỳ 2 - 2026`).
- Bảng 6 cột (`min-width: 640px`) với `<caption class="visually-hidden">`, `scope="col"`, 5 sinh viên kèm huy hiệu `.theme-success` (`Đạt`) và `.theme-warning` (`Thi lại`), tự cuộn ngang trên màn hình nhỏ `375px`.
- Thanh phân trang `Trước / 1 / 2 / 3 / Sau` (`#student-pagination`) có script ES module cập nhật động lớp `.active`, `aria-current="page"` và trạng thái `.disabled`.

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Mở bằng **VS Code** kèm tiện ích **Live Server** (hoặc chạy `npm start`) để `<script type="module">` của Bootstrap 6 hoạt động đúng chuẩn.

## Minh họa mã nguồn nổi bật

```html
<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <thead data-bs-theme="dark">...</thead>
  </table>
</div>
```

## Hướng dẫn chạy (Usage)

1. Mở thư mục bài tập bằng **VS Code** và chạy tệp `ex29/index.html` qua tiện ích **Live Server** (bắt buộc để `<script type="module">` của Bootstrap 6 hoạt động chuẩn, tránh lỗi CORS).
2. Bấm các nút phân trang **Trước / 1 / 2 / 3 / Sau** và thu nhỏ màn hình xuống `375px` để kiểm tra cuộn ngang `.table-responsive`.

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Bảng điểm (`1280px`) | Mở qua Live Server | Đầu bảng nền tối, đủ 5 dòng sinh viên và badge `Đạt` / `Thi lại`, 0 lỗi Console |
| Phân trang tương tác | Bấm trang `1`, `2`, `3`, `Trước`, `Sau` | Cập nhật đúng `.active`, `aria-current="page"` và trạng thái `.disabled` ở biên |
| Responsive (`576px` / `375px`) | Thu nhỏ khung trình duyệt | Bảng giữ `min-width: 640px` và cuộn ngang mượt trong `.table-responsive` |
| Accessibility | Duyệt bằng phím `Tab` | Có `<caption class="visually-hidden">`, `scope="col"`, `:focus-visible` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 Table Accessibility (`caption`, `scope="col"`)
- Bootstrap 6.0.0-alpha.2 (ESM, Tables, Badges `theme-*`, Pagination)
- JavaScript ES Module (Interactive Pagination)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex29/](https://gegedq.github.io/cse122-2551271240/ex29/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
