# Bài 27: Trang Danh lam thắng cảnh (Card, Dialog & Accordion)

## Mô tả (Description)

Trang sản phẩm du lịch Danh lam thắng cảnh sử dụng **Bootstrap 6.0.0-alpha.2** kết hợp lưới 3 thẻ địa điểm, hộp thoại `<dialog class="dialog">` hiển thị thông tin động và Accordion `<details name="ac">`.

## Cấu trúc thư mục

```text
ex27/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Phân cấp heading chuẩn `h1 → h2`, 3 ảnh địa danh (`2-son-doong.jpg`, `5-mekong.jpg`, `6-phong-nha.jpg`) cao cố định `175px`, đủ `width`/`height`, `loading="lazy"` và `decoding="async"`.
- Hộp thoại `<dialog id="md">` lắng nghe sự kiện `show.bs.dialog` nạp tiêu đề (`#mdTitle`) và lịch trình (`#mdBody`) động từ thuộc tính `data-*`.
- Accordion dùng thẻ chuẩn HTML5 `<details name="ac">` kết hợp biến CSS `:root`, hover, `:focus-visible` và `prefers-reduced-motion`.

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Mở bằng **VS Code** kèm tiện ích **Live Server** (hoặc chạy `npm start`) để `<script type="module">` của Bootstrap 6 hoạt động đúng chuẩn.

## Minh họa mã nguồn nổi bật

```js
md.addEventListener("show.bs.dialog", (event) => {
    const btn = event.relatedTarget;
    if (!btn) return;
    mdTitle.textContent = btn.dataset.title || "Chi tiết điểm đến";
    mdBody.textContent = btn.dataset.info || "";
});
```

## Hướng dẫn chạy (Usage)

1. Mở thư mục bài tập bằng **VS Code** và chạy tệp `ex27/index.html` qua tiện ích **Live Server** (bắt buộc để `<script type="module">` của Bootstrap 6 hoạt động chuẩn, tránh lỗi CORS).
2. Bấm nút **Chi tiết** trên từng thẻ địa danh để mở hộp thoại `<dialog id="md">` và đóng mở các mục Accordion bên dưới.

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (`1280px`) | Mở qua Live Server | 3 thẻ ảnh cao `175px`, Accordion 2 mục hoạt động độc lập, 0 lỗi Console/Network |
| Hộp thoại Dialog | Bấm "Chi tiết" từng địa danh | `#mdTitle` và `#mdBody` cập nhật chính xác dữ liệu từ `data-title` / `data-info` |
| Responsive (`768px` / `375px`) | Thu nhỏ khung trình duyệt | Lưới thẻ tự co giãn theo Bootstrap Grid (`sm:col-6`, `lg:col-4`), không tràn ngang |
| Accessibility & Hiệu năng | Duyệt bằng phím `Tab` | Có vòng `:focus-visible`, thuộc tính ARIA, `decoding="async"` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 Native `<dialog>` & `<details>`
- Bootstrap 6.0.0-alpha.2 (ESM, Cards, Dialog, Accordion)
- CSS3 (Custom Properties, Hover, `:focus-visible`, Responsive, `prefers-reduced-motion`)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex27/](https://gegedq.github.io/cse122-2551271240/ex27/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
