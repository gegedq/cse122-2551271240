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
