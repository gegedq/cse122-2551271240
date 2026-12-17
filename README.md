# CSE122 — Bài tập Thực hành Lập trình Web (`cse122-2551271240`)

Kho lưu trữ các bài thực hành môn **Lập trình Web (CSE122)** — Trường Đại học Thủy lợi (TLU), tập trung vào chuẩn **HTML5 ngữ nghĩa (Semantic HTML)**, **CSS3 hiện đại (Flexbox, CSS Grid, Custom Properties, Responsive `@media`)** và khả năng tiếp cận (**Web Accessibility**).

---

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Đình Vũ
- **Mã sinh viên:** `2551271240`
- **GitHub:** [@gegedq](https://github.com/gegedq)
- **Repository:** [gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)

---

## Danh sách & Chi tiết từng bài tập (Bài 01 – Bài 11)

| Bài | Thư mục | Tên bài tập | Yêu cầu & Kỹ thuật chính đã triển khai |
| :-: | :--- | :--- | :--- |
| **01** | [`ex01/`](ex01/index.html) | Trang thơ “Bốn mùa” | HTML5 semantic, biến màu `:root` tiếng Anh chuẩn, Flexbox căn giữa, đồng bộ spacing `16px`, `@media (max-width: 480px)` & `prefers-color-scheme: dark` |
| **02** | [`ex02/`](ex02/index.html) | Quảng cáo tour “Hành trình Trung Hoa” | Nền `linear-gradient`, float ảnh có đủ `width`/`height` & `alt` mô tả, `display: flow-root`, biến `:root`, responsive mobile & dark mode |
| **03** | [`ex03/`](ex03/index.html) | Di sản Vịnh Hạ Long | Sapo nổi bật, chữ cái đầu lớn drop-cap (`::first-letter`), dấu gạch ngang em-dash (`—`), `<header>`/`<footer>`, bỏ float ở `@media (max-width: 640px)` |
| **04** | [`ex04/`](ex04/index.html) | Thành phố Đà Nẵng | Banner ảnh toàn chiều rộng, CSS `transform` (`scale`, `translateY`), Open Graph meta tags, semantic `<header>`/`<main>`/`<footer>`, responsive mobile |
| **05** | [`ex05/`](ex05/index.html) | Công ty Hoa tươi Nhân Ái | Bố cục 2 cột bằng CSS Grid, tiêu đề nền hồng `#FFC0CB` tràn hết chiều rộng cột (`display: block; width: 100%`), danh sách `square`/`circle`, `@media (max-width: 600px)` |
| **06** | [`ex06/`](ex06/index.html) | Bảng “Các món ngon Hà Nội” | Bảng HTML chuẩn accessibility (`<caption>`, `scope="col"`), xen kẽ màu hàng (`:nth-child`), biến `:root`, chuyển 1 cột ở `@media (max-width: 640px)` |
| **07** | [`ex07/`](ex07/index.html) | Khuyến mãi dầu gội Double Rich | Grid 2 cột kèm vạch ngăn (`aria-hidden="true"`), biến màu thương hiệu `#C8102E`, cỡ chữ danh sách dễ đọc (`15px`), xếp 1 cột ở `@media (max-width: 700px)` |
| **08** | [`ex08/`](ex08/index.html) | Cổng thông tin “Ai? Cái gì? Ở đâu?” | Menu neo nội bộ đầy đủ cả 5 chuyên mục (`#tinh-yeu`, `#suc-khoe`, `#du-lich`, `#am-thuc`, `#am-nhac`), skip-link bàn phím, `aria-label`, highlight `:target`, `@media (max-width: 768px)` |
| **09** | [`ex09/`](ex09/index.html) | Hồ sơ cá nhân trực tuyến (CV Online) | Grid 2 cột, phân cấp heading đúng thứ tự `h1 → h2`, icon SVG nội tuyến (`aria-hidden="true"`), liên kết hợp lệ, hiệu ứng `:hover`/`:focus-visible`, `@media (max-width: 640px)` |
| **10** | [`ex10/`](ex10/index.html) | Biểu mẫu liên hệ khách hàng | HTML5 Form đầy đủ CSS & class đồng bộ (đã sửa lỗi lệch class checkbox), `aria-describedby`, validation `required`/`pattern`, lưới 2 cột responsive `@media (max-width: 640px)` |
| **11** | [`ex11/`](ex11/index.html) | Thư viện ảnh danh thắng Việt Nam | Thẻ `<figure>`/`<figcaption>`, nền tối `#0f172a` & thẻ `#1e293b`, lưới 3×2 trên desktop (`object-fit: cover`), đủ `width`/`height` & `alt`, responsive 2 cột (`768px`) và 1 cột (`480px`) |

---

## Cấu trúc thư mục

```text
cse122-2551271240/
├── .gitignore
├── README.md
├── ex01/
│   ├── index.html
│   └── css/style.css
├── ex02/
│   ├── index.html
│   ├── css/style.css
│   └── images/greatwall.jpg
├── ex03/
│   ├── index.html
│   ├── css/style.css
│   └── images/vinh-ha-long.jpg
├── ex04/
│   ├── index.html
│   ├── css/style.css
│   └── images/da-nang.jpg
├── ex05/
│   ├── index.html
│   ├── css/style.css
│   └── images/Rose.gif
├── ex06/
│   ├── index.html
│   ├── css/style.css
│   └── images/Bat.gif
├── ex07/
│   ├── index.html
│   ├── css/style.css
│   └── images/DoubleRich.jpg
├── ex08/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (7 ảnh minh họa chuyên mục)
├── ex09/
│   ├── index.html
│   └── css/style.css
├── ex10/
│   ├── index.html
│   └── css/style.css
└── ex11/
    ├── index.html
    ├── css/style.css
    └── images/ (6 ảnh danh thắng Việt Nam)
```

---

## Hướng dẫn dành cho Developer (Dev Guide)

### 1. Yêu cầu môi trường & Khởi chạy local

Không cần cài đặt thư viện hay bước build phức tạp (thuần HTML5/CSS3).

1. **Clone repository:**
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. **Chạy local server (khuyên dùng để test responsive và tài nguyên tĩnh):**
   - **Cách 1 (VS Code):** Cài extension **Live Server** → mở thư mục repo → chuột phải vào `exXX/index.html` → chọn **Open with Live Server**.
   - **Cách 2 (Python):**
     ```bash
     python -m http.server 8000
     ```
     Sau đó truy cập `http://localhost:8000/ex01/` (thay `ex01` bằng bài cần xem).
   - **Cách 3 (Node.js):**
     ```bash
     npx serve .
     ```

### 2. Quy ước mã nguồn (Coding Conventions)

- **Cấu trúc mỗi bài:** Tách riêng `index.html`, `css/style.css`, và `images/` trong thư mục `exXX/`.
- **Đặt tên class & biến CSS:** Dùng tiếng Anh dạng `kebab-case` (ví dụ: `.section-heading`, `--color-primary`, `--surface-card`). Khai báo toàn bộ màu sắc/spacing dùng lại trong `:root`.
- **HTML5 ngữ nghĩa & Accessibility:**
  - Sử dụng đầy đủ `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
  - Thứ tự heading tuyến tính `h1 → h2 → h3`, không nhảy cấp.
  - Mọi `<img>` phải có `width`, `height` khớp tỷ lệ thực tế (tránh Cumulative Layout Shift) và `alt` mô tả rõ nghĩa.
  - Bảng có `<caption>` và `scope="col"`; form có `<label for>`, `aria-describedby`, `required` nhất quán; phần tử trang trí gắn `aria-hidden="true"`.
- **Responsive Design:** Mọi bài đều có `@media` breakpoint (`480px`, `600px`, `640px`, `700px`, hoặc `768px`) để chuyển bố cục nhiều cột thành 1 cột và bỏ `float` trên mobile.

### 3. Quy chuẩn Git & Conventional Commits

Mỗi thay đổi được tách thành commit nhỏ, rõ phạm vi theo chuẩn **Conventional Commits**:

| Tiền tố | Mục đích | Ví dụ |
| :--- | :--- | :--- |
| `feat(exXX):` | Thêm tính năng hoặc bài tập mới | `feat(ex04): add required CSS transform and semantic tags` |
| `fix(exXX):` | Sửa lỗi logic, bố cục, link gãy, accessibility | `fix(ex08): add missing #du-lich section and skip-link` |
| `style(exXX):` | Chuẩn hóa CSS, biến `:root`, responsive | `style(ex01): standardize English tokens and add dark mode` |
| `docs:` | Cập nhật tài liệu (`README.md`) | `docs: update README with per-exercise details and dev guide` |
| `chore:` | Cấu hình repo (`.gitignore`, tooling) | `chore: add .gitignore for OS, IDE, and build artifacts` |

### 4. Checklist kiểm tra trước khi push

- [ ] Mở từng `exXX/index.html` trên Chrome/Edge DevTools ở chế độ Desktop (`1280px`), Tablet (`768px`) và Mobile (`375px`).
- [ ] Kiểm tra tab **Console** và **Network** không có lỗi `404` ảnh/CSS.
- [ ] Kiểm tra `git status` và `git diff` chắc chắn không commit file rác và không để file rỗng `0 byte`.
