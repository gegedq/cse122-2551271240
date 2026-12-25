# Bài 26: Biểu mẫu Đăng ký Câu lạc bộ Lập trình Web (Bootstrap 6)

## Mô tả (Description)

Biểu mẫu đăng ký thành viên Câu lạc bộ Lập trình Web xây dựng bằng **Bootstrap 6.0.0-alpha.2** (`.club-card`, `.form-control`, `.radio`, `.check`, `.btn-solid`) kết hợp **JavaScript (ES6+)** kiểm tra tính hợp lệ, bảo vệ null toàn diện và hiển thị thông báo kết quả đăng ký an toàn.

## Cấu trúc thư mục

```text
ex26/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Khung thẻ `.club-card` có `max-width: 720px;` trực tiếp cùng quy tắc tường minh `.d-flex.flex-wrap { flex-wrap: wrap; }` cho nhóm radio/checkbox.
- Đầy đủ trường dữ liệu theo đặc tả: `#frmClb`, `#hoTen`, `#maSv`, `#email`, `#lop`, nhóm radio kỹ năng (`#knHtml`, `#knJs`, `#knBs`), `#mucTieu`, `#camKet` và vùng thông báo `#ketQua`.
- `js/script.js` nạp với `defer` (không bọc `DOMContentLoaded` thừa), có null guard cho toàn bộ phần tử DOM, cập nhật `aria-invalid`, xử lý `submit` và `reset` chuẩn.

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Mở bằng **VS Code** kèm tiện ích **Live Server** (hoặc chạy `npm start`) để `<script type="module">` của Bootstrap 6 hoạt động đúng chuẩn.

## Minh họa mã nguồn nổi bật

```css
.club-card {
    max-width: 720px;
}

.d-flex.flex-wrap {
    flex-wrap: wrap;
}
```

```js
if (!frmClb.checkValidity()) {
    fields.forEach((el) => el.setAttribute("aria-invalid", String(!el.checkValidity())));
    frmClb.reportValidity();
    ketQua.classList.add("d-none");
    return;
}
```

## Hướng dẫn chạy (Usage)

1. Mở tệp `ex26/index.html` qua **Live Server** trong VS Code hoặc `npm start`.
2. Thử gửi biểu mẫu khi bỏ trống trường bắt buộc để kiểm tra validation, sau đó nhập đầy đủ thông tin và bấm **Đăng ký** / **Làm lại**.

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Kiểm tra hợp lệ | Bỏ trống Họ tên / Mã SV và bấm Đăng ký | Hiển thị cảnh báo trình duyệt, gắn `aria-invalid="true"`, ẩn `#ketQua` |
| Đăng ký thành công | Nhập đủ thông tin hợp lệ và bấm Đăng ký | Hiển thị dòng `Đăng ký thành công: ...` an toàn bằng `textContent` |
| Nút Làm lại (Reset) | Bấm nút Reset sau khi đăng ký | Xóa toàn bộ `aria-invalid`, ẩn và làm trống vùng `#ketQua` |
| Responsive (`576px` / `375px`) | Thu nhỏ khung trình duyệt | Nhóm radio tự xuống dòng (`flex-wrap: wrap`), `.card-body` co đệm gọn gàng |

## Công nghệ sử dụng

- HTML5 Semantic Forms & ARIA (`aria-invalid`, `required`, `pattern`)
- Bootstrap 6.0.0-alpha.2 (ESM, Cards, Form Controls, Flex Utilities)
- JavaScript ES6+ (`checkValidity`, `reportValidity`, null guard, `defer`)
- CSS3 (Custom Properties, `.d-flex.flex-wrap`, Responsive, `prefers-reduced-motion`)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex26/](https://gegedq.github.io/cse122-2551271240/ex26/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
