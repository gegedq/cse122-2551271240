# Bài 17: Biểu mẫu đăng ký & Kiểm tra dữ liệu thời gian thực (Form Validation)

## Mô tả (Description)

Trang biểu mẫu đăng ký tài khoản sử dụng HTML5, CSS3 và JavaScript để kiểm tra hợp lệ theo thời gian thực cho 4 trường: Họ và tên, Email, Mật khẩu và Xác nhận mật khẩu, kết hợp phản hồi trực quan và trợ năng ARIA.

## Cấu trúc thư mục

```text
ex17/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
```

## Tính năng & đặc tả giao diện

- Khung form trung tâm độ rộng tối đa `560px`, viền `#fed7aa`, nút chính `#c2410c`.
- Kiểm tra thời gian thực sự kiện `input` và `submit`, tự động cập nhật `aria-invalid` và liên kết `aria-describedby` với từng vùng báo lỗi `aria-live="polite"`.
- Hỗ trợ chế độ tối (`@media (prefers-color-scheme: dark)`), responsive dưới `480px` và `prefers-reduced-motion`.

## Minh họa mã nguồn nổi bật

```js
function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
    inputEl.classList.remove("loi", "ok");
    tbEl.classList.remove("loi", "ok");
    inputEl.setAttribute("aria-invalid", String(!hopLe));
    inputEl.classList.add(hopLe ? "ok" : "loi");
    tbEl.textContent = hopLe ? "✓ Hợp lệ" : "✗ " + thongBao;
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex17/index.html` trên trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
2. Mở DevTools (`F12`) kiểm tra giao diện trên Desktop (`1280px`), Tablet (`768px`) và Mobile (`375px`).
