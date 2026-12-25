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
