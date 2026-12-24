# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Mô tả (Description)

Cổng thông tin bài tập Lập trình Web thiết kế bằng CSS Grid Template Areas chia 4 vùng độc lập: Banner đầu trang, Menu điều hướng trái, Nội dung chính ở giữa và Cột quảng cáo bên phải.

## Cấu trúc thư mục

```text
ex21/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Nen6.GIF
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Tính năng & đặc tả giao diện

- Bố cục 4 vùng chuẩn bằng `grid-template-areas` (`200px 1fr 200px`), tự động xếp dọc 1 cột dưới `820px`.
- Banner dùng ảnh nền `Nen_banner.jpg` kết hợp logo `LogoTT.gif` và tiêu đề `h1.sr-only` (`clip-path: inset(50%)`) đảm bảo SEO mà không đè chữ lên ảnh.
- Hỗ trợ chế độ tối đồng bộ biến màu `:root`, `:focus-visible` và `decoding="async"`.

## Minh họa mã nguồn nổi bật

```css
.luoi-cong-thong-tin {
    display: grid;
    grid-template-columns: 200px 1fr 200px;
    grid-template-areas:
        "banner banner banner"
        "menu main qc";
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex21/index.html` trên trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
2. Mở DevTools (`F12`) kiểm tra giao diện trên Desktop (`1280px`), Tablet (`768px`) và Mobile (`375px`).

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (`1280px`) | Mở qua Live Server | Bố cục, màu sắc, ảnh và thành phần khớp đặc tả, 0 lỗi Console/Network |
| Responsive (`768px` / `375px`) | Thu nhỏ khung trình duyệt | Tự co giãn theo `@media` / Bootstrap Grid, không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, thuộc tính ARIA, `decoding="async"` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 (Semantic Tags: `header`, `nav`, `main`, `aside`)
- CSS3 (CSS Grid Template Areas, CSS Variables, Responsive, Dark Mode)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex21/](https://gegedq.github.io/cse122-2551271240/ex21/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
