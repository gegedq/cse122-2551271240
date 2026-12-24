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
- JavaScript nạp với `defer`, cập nhật trạng thái nút đang chọn (`aria-pressed`, `aria-live="polite"`) và hỗ trợ điều hướng bàn phím mũi tên (`ArrowLeft`/`ArrowRight`) cùng `:focus-visible`.
