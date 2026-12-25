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
