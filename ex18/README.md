# Bài 18: Bài viết Bông điên điển & Danh sách ẩm thực 2 cột

## Mô tả (Description)

Trang bài viết ẩm thực "Bông điên điển – Món ngon mùa nước nổi" kết hợp bố cục 2 cột bằng CSS Grid (`2fr 1fr`), chữ cái đầu rơi Drop Cap (`::first-letter`) ở đoạn đầu và hộp `<aside>` "Hương vị miền Nam" chia 7 đặc sản thành 2 cột bằng `columns: 2`.

## Cấu trúc thư mục

```text
ex18/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── icon_list_c.gif
```

## Tính năng & đặc tả giao diện

- Tiêu đề 2 dòng màu cam đậm `#E65100` (`30px`, dòng phụ `0.6em`), khung bài viết tối đa `860px`.
- Chữ cái đầu Drop Cap `3rem` màu cam nổi bật chỉ áp dụng cho đoạn văn đầu tiên.
- Hộp `<aside class="huong-vi">` viền xanh lá `2px solid #2E7D32`, nền xanh nhạt `#f4fbf4`, danh sách chia 2 cột tự chuyển 1 cột dưới `680px`.
- Hỗ trợ chế độ tối (`prefers-color-scheme: dark`), `:focus-visible` và `decoding="async"`.

## Minh họa mã nguồn nổi bật

```css
.cot-bai {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
}

.huong-vi ul {
    columns: 2;
    column-gap: 28px;
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex18/index.html` trên trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
2. Mở DevTools (`F12`) kiểm tra giao diện trên Desktop (`1280px`), Tablet (`768px`) và Mobile (`375px`).

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (`1280px`) | Mở qua Live Server | Bố cục, màu sắc, ảnh và thành phần khớp đặc tả, 0 lỗi Console/Network |
| Responsive (`768px` / `375px`) | Thu nhỏ khung trình duyệt | Tự co giãn theo `@media` / Bootstrap Grid, không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, thuộc tính ARIA, `decoding="async"` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 (Semantic Tags: `main`, `article`, `header`, `aside`)
- CSS3 (CSS Variables, CSS Grid, Multi-column `columns`, Drop Cap, Responsive, Dark Mode)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex18/](https://gegedq.github.io/cse122-2551271240/ex18/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
