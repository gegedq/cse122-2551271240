# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả (Description)

Ứng dụng chuyển đổi giao diện Sáng / Tối (Dark / Light Mode) sử dụng **CSS Custom Properties (`:root` và `body.toi`)**, nút gạt tương tác `64×32px` chuẩn trợ năng (`role="switch"`, `aria-checked`), lưu trạng thái bằng `localStorage` và tự động nhận diện `prefers-color-scheme: dark`.

## Cấu trúc thư mục

```text
ex22/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Khai báo đầy đủ 9 mã màu đặc tả cho chế độ Sáng (`:root`) và Tối (`body.toi`): `#ffffff`, `#0f172a`, `#f1f5f9`, `#1e293b`, `#e2e8f0`, `#334155`, `#2563eb`, `#60a5fa`, `#cbd5e1`.
- Công tắc gạt `.cong-gat` kích thước `64×32px`, nút tròn `24px` dịch chuyển mượt `translateX(32px)` khi bật chế độ tối.
- Bố cục lưới 3 cột `.luoi-the` (`repeat(3, 1fr)`), tự động thu về 1 cột ở `<= 720px`; JavaScript có đầy đủ null guard và `try/catch` khi truy cập `localStorage`.

## Cài đặt (Installation)

1. Clone kho lưu trữ về máy:
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. Yêu cầu trình duyệt hiện đại (Chrome, Edge, Firefox) và tiện ích **Live Server** (VS Code) hoặc chạy `npm start`.

## Minh họa mã nguồn nổi bật

```css
:root {
    --nen: #ffffff;
    --chu: #0f172a;
    --the: #f1f5f9;
    --vien: #e2e8f0;
    --nhan: #2563eb;
}

body.toi {
    --nen: #0f172a;
    --chu: #e2e8f0;
    --the: #1e293b;
    --vien: #334155;
    --nhan: #60a5fa;
}
```

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex22/index.html` trên trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
2. Bấm vào công tắc gạt hoặc nhấn `Space`/`Enter` khi focus để chuyển đổi Sáng / Tối, sau đó tải lại trang (`F5`) để kiểm tra trạng thái lưu trong `localStorage`.

## Kiểm thử (Test Cases)

| Hạng mục | Điều kiện kiểm tra | Kết quả mong đợi |
| :--- | :--- | :--- |
| Chuyển chế độ Sáng / Tối | Bấm nút `.cong-gat` | `body` bật/tắt class `.toi`, `aria-checked` và dòng trạng thái cập nhật khớp |
| Lưu trạng thái | Đổi sang Tối rồi nhấn `F5` | Trang giữ nguyên chế độ Tối từ `localStorage` |
| Responsive (`720px` / `375px`) | Thu nhỏ khung trình duyệt | Lưới 3 thẻ tự chuyển về 1 cột gọn gàng, không tràn ngang |
| Accessibility | Duyệt bằng phím `Tab` | Có viền `:focus-visible`, `role="switch"` và `prefers-reduced-motion` |

## Công nghệ sử dụng

- HTML5 Semantic & ARIA (`role="switch"`, `aria-checked`, `aria-live`)
- CSS3 (CSS Variables `:root` / `body.toi`, CSS Grid, Responsive `@media`, `prefers-reduced-motion`)
- JavaScript ES6+ (`localStorage`, `matchMedia`, null guard, nạp với `defer`)

## Demo trực tuyến (GitHub Pages)

- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex22/](https://gegedq.github.io/cse122-2551271240/ex22/)

## Tác giả (Author)

- **Sinh viên**: Nguyễn Đình Vũ
- **Mã sinh viên**: `2551271240`
- **Môn học**: CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository**: [https://github.com/gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
