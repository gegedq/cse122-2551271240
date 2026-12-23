# Bài 15: Máy tính bỏ túi với JavaScript (`ex15`)

## Mô tả (Description)

Ứng dụng máy tính bỏ túi tương tác xây dựng bằng HTML5, CSS3 Grid và JavaScript ES6+, hỗ trợ nhập biểu thức liên tiếp, bàn phím vật lý, cảnh báo `<noscript>` và bộ phân tích biểu thức đệ quy an toàn (không dùng `eval`).

## Cấu trúc thư mục

```text
ex15/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Bố cục bàn phím 4 cột dùng CSS Grid, phân màu rõ phím số, phép toán, phím xóa (`C`, `⌫`) và phím bằng (`=`).
- Bộ phân tích biểu thức `tinhBieuThucAnToan()` xử lý đúng thứ tự ưu tiên `+`, `-`, `*`, `/`, `%`, ngoặc tròn và bắt lỗi chia cho `0`.
- Hỗ trợ vùng thông báo kết quả `aria-live="polite"`, lớp `.sr-only` dùng `clip-path: inset(50%)`, vòng lấy nét `:focus-visible`, chế độ tối (`prefers-color-scheme: dark`), `<noscript>` và `prefers-reduced-motion`.

## Minh họa mã nguồn nổi bật

```js
function tinhBieuThucAnToan(rawExpr) {
    const expr = rawExpr
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/\s+/g, "");

    if (!/^[0-9+\-*/%.()]+$/.test(expr)) {
        throw new Error("Biểu thức không hợp lệ");
    }
    // Phân tích đệ quy (Recursive Descent Parser) không dùng eval
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex15/index.html` trên trình duyệt web hoặc chạy qua lệnh `npm start` / tiện ích **Live Server** trong VS Code.
2. Thử bấm các phím phép tính trên giao diện hoặc gõ trực tiếp từ bàn phím (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Escape`).

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Tính toán biểu thức | Nhập `12 + 8 × 3` rồi bấm `=` | Trả về đúng `36` theo thứ tự ưu tiên phép tính |
| Bắt lỗi chia cho 0 | Nhập `10 ÷ 0` rồi bấm `=` | Hiển thị thông báo lỗi an toàn, không treo giao diện |
| Responsive (`768px` / `375px`) | Thu nhỏ DevTools | Khung máy tính căn giữa, các nút vừa tay, không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, `aria-live`, `clip-path: inset(50%)` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 (Semantic HTML, `aria-live`, `<noscript>`, `defer`)
- CSS3 (CSS Variables `:root`, CSS Grid, Responsive `@media`, Dark Mode)
- JavaScript ES6+ (Recursive Descent Parser, Keyboard Events)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex15/](https://gegedq.github.io/cse122-2551271240/ex15/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
