# Bài 16: Ứng dụng Quản lý công việc — To-Do List (`ex16`)

## Mô tả (Description)

Ứng dụng quản lý danh sách công việc hằng ngày (To-Do List) xây dựng bằng HTML5, CSS3 và JavaScript ES6+, cho phép thêm việc mới, đánh dấu hoàn thành, xóa mục, đếm tiến độ và lưu bền vững bằng `localStorage`.

## Cấu trúc thư mục

```text
ex16/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Form thêm công việc mới có kiểm tra chuỗi rỗng, tự động cập nhật danh sách và số lượng công việc hoàn thành ở chân trang.
- Mỗi mục công việc gắn `role="checkbox"`, `aria-checked`, hỗ trợ thao tác chuột lẫn phím `Enter`/`Space`, không dùng `innerHTML` cho dữ liệu người dùng nhập (`textContent` chống XSS).
- Lưu và khôi phục trạng thái danh sách tự động qua `localStorage`, kết hợp lớp `.sr-only` chuẩn `clip-path: inset(50%)`, `:focus-visible`, chế độ tối (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.

## Minh họa mã nguồn nổi bật

```js
const STORAGE_KEY = "cse122_ex16_todos";

function luuDanhSach() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(danhSachViec));
    } catch (_) {
        // Bỏ qua khi trình duyệt tắt quyền lưu trữ
    }
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex16/index.html` trên trình duyệt web hoặc chạy qua lệnh `npm start` / tiện ích **Live Server** trong VS Code.
2. Thêm, đánh dấu hoàn thành, xóa công việc rồi tải lại trang (`F5`) để xác nhận dữ liệu được lưu trong `localStorage`.
