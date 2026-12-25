# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Mô tả (Description)

Thư viện ảnh 6 danh thắng Việt Nam trên lưới 3 cột CSS Grid, mỗi thẻ `<figure class="o-anh">` bo góc `12px`, cắt tràn `overflow: hidden`, hiệu ứng phóng to mượt `scale(1.12)` và lớp phủ chuyển sắc chuẩn đặc tả `rgba(0, 0, 0, 0.75)`.

## Cấu trúc thư mục

```text
ex23/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Lưới 3 cột desktop, tự chuyển 2 cột (`<= 768px`) và 1 cột (`<= 480px`).
- Lớp phủ `.lop-phu` dùng chính xác `linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.75) 100%)`.
- Không đặt `cursor: pointer` thừa trên `<figure>` tĩnh; đầy đủ `width`/`height`, `loading="lazy"`, `decoding="async"`, dark mode và `prefers-reduced-motion`.

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Yêu cầu trình duyệt hiện đại (Chrome, Edge, Firefox) và tiện ích **Live Server** (VS Code) hoặc chạy `npm start`.

## Minh họa mã nguồn nổi bật

```css
.o-anh:hover img,
.o-anh:focus-within img {
    transform: scale(1.12);
}

.lop-phu {
    background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.75) 100%);
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex23/index.html` trên trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
2. Mở DevTools (`F12`) kiểm tra giao diện trên Desktop (`1280px`), Tablet (`768px`) và Mobile (`375px`).

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (`1280px`) | Mở qua Live Server | Lưới 3×2 ảnh cao `180px`, phóng to mượt `scale(1.12)` khi hover, 0 lỗi Console/Network |
| Responsive (`768px` / `480px`) | Thu nhỏ khung trình duyệt | Tự co giãn theo `@media` (3 cột → 2 cột → 1 cột), không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, `loading="lazy"`, `decoding="async"` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 (Semantic `figure`/`figcaption`, `loading="lazy"`, `decoding="async"`)
- CSS3 (CSS Variables, CSS Grid, `transform: scale`, Responsive `@media`, Dark Mode)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex23/](https://gegedq.github.io/cse122-2551271240/ex23/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
