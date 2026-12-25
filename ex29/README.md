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
