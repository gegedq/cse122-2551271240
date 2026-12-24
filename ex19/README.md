# Bài 19: Trang địa danh Mũi Né – Huyền bí và quyến rũ

## Mô tả (Description)

Trang giới thiệu địa danh du lịch Mũi Né – Phan Thiết – Hòn Rơm kết hợp bố cục 2 cột CSS Grid (`300px 1fr`), ảnh minh họa đổ bóng, tiêu đề vàng đồng có `text-shadow` và khung nội dung viền nét đứt màu cam.

## Cấu trúc thư mục

```text
ex19/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## Tính năng & đặc tả giao diện

- Tiêu đề màu vàng đồng `#C9A227` kèm hiệu ứng bóng chữ đa lớp `text-shadow`.
- Hộp nội dung `.hop-noi-dung` viền `2px dashed #E07B00`, nhấn mạnh địa danh Phan Thiết và Hòn Rơm màu đỏ đậm `#C62828`.
- Ảnh `muine.jpg` khai báo đủ `width="500" height="325"` và `decoding="async"`; tự chuyển 1 cột dưới `720px`.

## Minh họa mã nguồn nổi bật

```css
.bo-cuc-muine {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 26px;
}

.hop-noi-dung {
    border: 2px dashed var(--orange-border);
    border-radius: 8px;
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex19/index.html` trên trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
2. Mở DevTools (`F12`) kiểm tra giao diện trên Desktop (`1280px`), Tablet (`768px`) và Mobile (`375px`).

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (`1280px`) | Mở qua Live Server | Bố cục, màu sắc, ảnh và thành phần khớp đặc tả, 0 lỗi Console/Network |
| Responsive (`768px` / `375px`) | Thu nhỏ khung trình duyệt | Tự co giãn theo `@media` / Bootstrap Grid, không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, thuộc tính ARIA, `decoding="async"` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 (Semantic Tags: `main`, `article`, `header`)
- CSS3 (CSS Variables, CSS Grid, `text-shadow`, Responsive `@media`, Dark Mode)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex19/](https://gegedq.github.io/cse122-2551271240/ex19/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
