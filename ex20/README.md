# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Mô tả (Description)

Ứng dụng tương tác minh họa 13 hiệu ứng xử lý ảnh hiện đại bằng CSS3 `filter`, `transform`, `mask-image`, `box-shadow` và bộ lọc SVG nội tuyến (`feTurbulence` + `feDisplacementMap`).

## Cấu trúc thư mục

```text
ex20/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── hoahong.gif
```

## Tính năng & đặc tả giao diện

- Trình diễn 13 hiệu ứng chuyển đổi tức thời: Gray, Xray, Invert, Flip H, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave (`url(#song)`), Mask và Alpha.
- Chữ nghệ thuật gradient vàng kim bằng `background-clip: text`.
- JavaScript nạp với `defer`, cập nhật trạng thái nút đang chọn và hỗ trợ điều hướng bàn phím `:focus-visible`.

## Minh họa mã nguồn nổi bật

```css
.fx-wave {
    filter: url(#song);
}

.fx-glow {
    filter: brightness(1.25) drop-shadow(0 0 18px rgba(255, 215, 0, 0.9));
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex20/index.html` trên trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
2. Mở DevTools (`F12`) kiểm tra giao diện trên Desktop (`1280px`), Tablet (`768px`) và Mobile (`375px`).

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (`1280px`) | Mở qua Live Server | Bố cục, màu sắc, ảnh và thành phần khớp đặc tả, 0 lỗi Console/Network |
| Responsive (`768px` / `375px`) | Thu nhỏ khung trình duyệt | Tự co giãn theo `@media` / Bootstrap Grid, không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, thuộc tính ARIA, `decoding="async"` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 (Inline SVG Filter `<filter id="song">`, Semantic `nav`)
- CSS3 (Filter, Transform, Mask, Gradient Text, Responsive)
- JavaScript ES6+ (Event Delegation, `defer`)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex20/](https://gegedq.github.io/cse122-2551271240/ex20/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
