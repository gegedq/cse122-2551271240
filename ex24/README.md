# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Mô tả (Description)

Thiết kế bảng giá khóa học 3 gói (Starter, Pro, Team) bằng CSS Grid 3 cột, làm nổi bật gói phổ biến nhất (Pro) bằng viền nhấn `#4f46e5` và hiệu ứng nâng nhẹ, dùng thẻ `<button type="button">` chuẩn ngữ nghĩa và hỗ trợ đầy đủ Dark Mode.

## Cấu trúc thư mục

```text
ex24/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Tính năng & đặc tả giao diện

- 3 thẻ đồng chiều cao (`align-items: stretch`, `flex: 1` cho danh sách quyền lợi) giúp 3 nút hành động luôn thẳng hàng.
- Gói nổi bật `.plan.hot` có viền `2px solid var(--primary)` (`#4f46e5`) và hiệu ứng `translateY(-10px)`.
- Sử dụng `<button type="button">` thay vì link neo rỗng; tự động xếp 1 cột dưới `768px` và hỗ trợ chế độ tối.

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Yêu cầu trình duyệt hiện đại (Chrome, Edge, Firefox) và tiện ích **Live Server** (VS Code) hoặc chạy `npm start`.

## Minh họa mã nguồn nổi bật

```css
.pricing-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
}

.plan.hot {
    border: 2px solid var(--primary);
    transform: translateY(-10px);
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex24/index.html` trên trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
2. Mở DevTools (`F12`) kiểm tra giao diện trên Desktop (`1280px`), Tablet (`768px`) và Mobile (`375px`).

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Giao diện Desktop (`1280px`) | Mở qua Live Server | 3 thẻ gói đồng chiều cao, gói Pro nổi bật viền `#4f46e5` và nâng `-10px`, 0 lỗi Console |
| Responsive (`768px` / `375px`) | Thu nhỏ khung trình duyệt | Tự xếp 1 cột gọn gàng theo `@media`, bỏ dịch chuyển nổi gói Pro, không tràn ngang |
| Accessibility & Dark Mode | Duyệt phím `Tab` & bật Dark Mode | Có vòng `:focus-visible`, giữ đúng sắc nhấn `#4f46e5` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 (Semantic `article`, `header`, `button`)
- CSS3 (CSS Variables, CSS Grid & Flexbox, Responsive `@media`, Dark Mode)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex24/](https://gegedq.github.io/cse122-2551271240/ex24/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
