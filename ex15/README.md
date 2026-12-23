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
