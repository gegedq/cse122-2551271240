# Bài 13: Đồng hồ số chạy theo thời gian thực ($(System.Collections.Hashtable.id))

## Mô tả
Hiển thị đồng hồ số bằng bộ ảnh chữ số 00.gif–09.gif và haicham.gif, cập nhật liên tục mỗi giây.

## Kỹ thuật sử dụng
- HTML5 semantic, CSS3 (:root, @media), JavaScript setInterval & Date
- Accessibility: thứ tự heading chuẩn, thuộc tính ARIA, :focus-visible, hỗ trợ prefers-reduced-motion.

## Cấu trúc thư mục
```text
ex13/
├── index.html
├── README.md
├── css/style.css
├── js/script.js
└── images/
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
- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex13/](https://gegedq.github.io/cse122-2551271240/ex13/)
