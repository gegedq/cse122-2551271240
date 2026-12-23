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

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Thêm & Xóa công việc | Nhập nội dung và bấm Thêm / Xóa | Mục mới hiển thị an toàn bằng `textContent`, bộ đếm cập nhật ngay |
| Lưu trữ `localStorage` | Đánh dấu hoàn thành rồi bấm `F5` | Trạng thái và danh sách công việc được khôi phục nguyên vẹn |
| Responsive (`768px` / `375px`) | Thu nhỏ DevTools | Khung danh sách tự co giãn, không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` / `Space` | Có `role="checkbox"`, `aria-checked`, `:focus-visible` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 (Semantic HTML, ARIA `role="checkbox"`, `aria-checked`, `defer`)
- CSS3 (CSS Variables `:root`, Flexbox, Responsive `@media`, Dark Mode)
- JavaScript ES6+ (DOM Manipulation an toàn, `localStorage`, Keyboard Events)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex16/](https://gegedq.github.io/cse122-2551271240/ex16/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
