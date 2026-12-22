# Bài 15: Máy tính bỏ túi với JavaScript (ex15)

## Mô tả
Ứng dụng máy tính hỗ trợ nhập biểu thức, tính toán an toàn không dùng eval, hỗ trợ bàn phím và aria-live.

## Kỹ thuật sử dụng
- HTML5 semantic, CSS Grid, JavaScript parser biểu thức an toàn (không dùng eval)
- Accessibility: thứ tự heading chuẩn, thuộc tính ARIA, :focus-visible, hỗ trợ prefers-reduced-motion.

## Cấu trúc thư mục
```text
ex15/
├── index.html
├── README.md
├── css/style.css
├── js/script.js
```

## Cách chạy & Kiểm thử
- Mở trực tiếp index.html trên trình duyệt hoặc chạy bằng **Live Server** trên VS Code.
- Kiểm tra hiển thị responsive trên Desktop (1280px), Tablet (768px) và Mobile (375px).
- Kiểm tra DevTools **Console** và **Network** không phát sinh lỗi 404 hoặc lỗi JavaScript.

## Bảng kiểm thử (Test Cases)
| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (1280px) | Mở qua Live Server | Bố cục, màu sắc và ảnh hiển thị khớp đặc tả, 0 lỗi Console |
| Responsive (768px / 375px) | Thu nhỏ DevTools | Tự co giãn linh hoạt, không tràn ngang (scrollWidth <= viewport) |
| Accessibility & Hiệu năng | Duyệt bằng phím Tab | Có vòng :focus-visible, thuộc tính ARIA, decoding="async" và prefers-reduced-motion |

## Demo trực tuyến (GitHub Pages)
- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex15/](https://gegedq.github.io/cse122-2551271240/ex15/)

## Tác giả
- **Sinh viên:** Nguyễn Đình Vũ — **MSV:** `2551271240`
- **GitHub:** [gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
