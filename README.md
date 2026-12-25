# CSE122 — Bài tập Thực hành Lập trình Web (`cse122-2551271240`)

Kho lưu trữ trọn bộ **30/30 bài thực hành** môn **Lập trình Web (CSE122)** — Trường Đại học Thủy lợi (TLU), xây dựng theo chuẩn **HTML5 ngữ nghĩa (Semantic HTML)**, **CSS3 hiện đại (Flexbox, CSS Grid, Custom Properties, Responsive `@media`)**, **JavaScript (ES6+)** và **Bootstrap 6.0.0-alpha.2**. Mỗi bài tập nằm trong một thư mục độc lập (`exNN/`) kèm tài liệu `README.md` chi tiết riêng.

---

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Đình Vũ
- **Mã sinh viên:** `2551271240`
- **GitHub:** [@gegedq](https://github.com/gegedq)
- **Repository:** [gegedq/cse122-2551271240](https://github.com/gegedq/cse122-2551271240)
- **Demo trực tuyến (GitHub Pages):** [https://gegedq.github.io/cse122-2551271240/](https://gegedq.github.io/cse122-2551271240/)

---

## Chương 1: HTML5 & CSS3 Cơ bản (`ex01/` – `ex11/`)

| Bài | Mã nguồn | Tài liệu | Tên bài tập | Kỹ thuật chính |
| :-: | :--- | :--- | :--- | :--- |
| **01** | [`ex01/`](ex01/index.html) | [README](ex01/README.md) | Trang thơ “Bốn mùa” | HTML5 semantic, `:root`, Flexbox, `@media` & dark mode |
| **02** | [`ex02/`](ex02/index.html) | [README](ex02/README.md) | Quảng cáo tour “Hành trình Trung Hoa” | `linear-gradient`, float ảnh, `flow-root`, responsive |
| **03** | [`ex03/`](ex03/index.html) | [README](ex03/README.md) | Di sản Vịnh Hạ Long | Sapo, drop-cap `::first-letter`, em-dash `—`, responsive |
| **04** | [`ex04/`](ex04/index.html) | [README](ex04/README.md) | Thành phố Đà Nẵng | Banner ảnh, CSS `transform`, Open Graph, semantic HTML |
| **05** | [`ex05/`](ex05/index.html) | [README](ex05/README.md) | Công ty Hoa tươi Nhân Ái | CSS Grid 2 cột, tiêu đề khối hồng tràn cột, danh sách |
| **06** | [`ex06/`](ex06/index.html) | [README](ex06/README.md) | Bảng “Các món ngon Hà Nội” | Bảng chuẩn accessibility (`caption`, `scope`), `:nth-child` |
| **07** | [`ex07/`](ex07/index.html) | [README](ex07/README.md) | Khuyến mãi dầu gội Double Rich | Grid 2 cột có vạch ngăn `aria-hidden`, biến màu thương hiệu |
| **08** | [`ex08/`](ex08/index.html) | [README](ex08/README.md) | Cổng thông tin “Ai? Cái gì? Ở đâu?” | Menu neo nội bộ 5 chuyên mục (`#du-lich`), skip-link, `:target` |
| **09** | [`ex09/`](ex09/index.html) | [README](ex09/README.md) | Hồ sơ cá nhân trực tuyến (CV Online) | Grid 2 cột, heading `h1 → h2`, SVG nội tuyến, `:focus-visible` |
| **10** | [`ex10/`](ex10/index.html) | [README](ex10/README.md) | Biểu mẫu liên hệ khách hàng | HTML5 Form (`required`, `pattern`, `aria-describedby`), responsive |
| **11** | [`ex11/`](ex11/index.html) | [README](ex11/README.md) | Thư viện ảnh danh thắng Việt Nam | `<figure>`/`<figcaption>`, Grid 3×2 responsive, `object-fit: cover` |

---

## Chương 2: Lập trình tương tác với JavaScript (`ex12/` – `ex17/`)

| Bài | Mã nguồn | Tài liệu | Tên bài tập | Kỹ thuật chính |
| :-: | :--- | :--- | :--- | :--- |
| **12** | [`ex12/`](ex12/index.html) | [README](ex12/README.md) | In lịch tờ theo Ngày – Tháng – Năm | JS `Date`, `Intl.DateTimeFormat`, kiểm tra ngày hợp lệ, `<script defer>` |
| **13** | [`ex13/`](ex13/index.html) | [README](ex13/README.md) | Đồng hồ số điện tử thời gian thực | Bộ ảnh chữ số `00.gif–09.gif`, `setInterval`, `@keyframes blink` |
| **14** | [`ex14/`](ex14/index.html) | [README](ex14/README.md) | 6 kỳ quan thiên nhiên Việt Nam | Render DOM động từ mảng dữ liệu JS, CSS Grid 3×2, `loading="lazy"` |
| **15** | [`ex15/`](ex15/index.html) | [README](ex15/README.md) | Máy tính bỏ túi đơn giản | Parser biểu thức đệ quy an toàn (không `eval`), bàn phím, `<noscript>` |
| **16** | [`ex16/`](ex16/index.html) | [README](ex16/README.md) | Ứng dụng Danh sách việc cần làm (To-do List) | Thêm/xóa/hoàn thành, `localStorage`, `role="checkbox"`, `aria-live` |
| **17** | [`ex17/`](ex17/index.html) | [README](ex17/README.md) | Biểu mẫu đăng ký & Kiểm tra dữ liệu thời gian thực | Real-time Form Validation, Regex Email, `aria-describedby`, `aria-invalid` |

---

## Chương 3: CSS3 Hiện Đại — Bố Cục & Hiệu Ứng Nâng Cao (`ex18/` – `ex24/`)

| Bài | Mã nguồn | Tài liệu | Tên bài tập | Kỹ thuật chính |
| :-: | :--- | :--- | :--- | :--- |
| **18** | [`ex18/`](ex18/index.html) | [README](ex18/README.md) | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | CSS Grid `2fr 1fr`, Drop Cap `::first-letter`, `columns: 2`, `icon_list_c.gif` |
| **19** | [`ex19/`](ex19/index.html) | [README](ex19/README.md) | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | CSS Grid `300px 1fr`, `text-shadow` đa lớp, viền nét đứt, dark mode |
| **20** | [`ex20/`](ex20/index.html) | [README](ex20/README.md) | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | 13 bộ lọc CSS3/SVG (`#song`), `aria-pressed`, `aria-live`, phím mũi tên |
| **21** | [`ex21/`](ex21/index.html) | [README](ex21/README.md) | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | `grid-template-areas`, `aria-current`, responsive, dark mode |
| **22** | [`ex22/`](ex22/index.html) | [README](ex22/README.md) | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS | `:root` / `body.toi`, `role="switch"`, `localStorage`, `matchMedia`, Grid 3 cột |
| **23** | [`ex23/`](ex23/index.html) | [README](ex23/README.md) | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | CSS Grid `3→2→1` cột, `scale(1.12)`, lớp phủ `rgba(0,0,0,0.75)`, dark mode |
| **24** | [`ex24/`](ex24/index.html) | [README](ex24/README.md) | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | Grid 3 cột đồng chiều cao, `.plan.hot` (`#4f46e5`, `-10px`), `<button>`, dark mode |

---

## Chương 4: Bootstrap 6 — Giao Diện Hiện Đại & Responsive (`ex25/` – `ex30/`)

| Bài | Mã nguồn | Tài liệu | Tên bài tập | Kỹ thuật chính |
| :-: | :--- | :--- | :--- | :--- |
| **25** | [`ex25/`](ex25/index.html) | [README](ex25/README.md) | Trang du lịch CSE.TLU Travel với Bootstrap 6 | Bootstrap 6 ESM, Navbar Drawer, Hero Banner, lưới 3 địa danh `180px`, `.card:target` |
| **26** | [`ex26/`](ex26/index.html) | [README](ex26/README.md) | Biểu mẫu Đăng ký Câu lạc bộ Lập trình Web | `.club-card` (`720px`), `.d-flex.flex-wrap`, `checkValidity`, null guard, `aria-invalid` |
| **27** | [`ex27/`](ex27/index.html) | [README](ex27/README.md) | Trang Danh lam thắng cảnh (Card, Dialog & Accordion) | Lưới thẻ `175px`, `<dialog id="md">` (`show.bs.dialog`), `<details name="ac">` |
| **28** | [`ex28/`](ex28/index.html) | [README](ex28/README.md) | Trình chiếu ảnh Carousel & Nav Pills Tabs | `.container` (`900px`), Carousel Overlay `360px`/`240px`, Nav Pills `#t1`–`#t3` |
| **29** | [`ex29/`](ex29/index.html) | [README](ex29/README.md) | Bảng dữ liệu sinh viên & Phân trang | `.table-responsive` (`640px`), `data-bs-theme="dark"`, badges `theme-*`, phân trang JS |
| **30** | [`ex30/`](ex30/index.html) | [README](ex30/README.md) | Bảng điều khiển quản trị Admin Dashboard | Sidebar `230px`, 4 thẻ KPI (`128/96/32/7.8`), thanh tiến độ `6px`, responsive `< 768px` |

---

## Cấu trúc chuẩn dự án & từng bài tập

```text
cse122-2551271240/
├── .editorconfig       # Chuẩn hóa định dạng mã nguồn (UTF-8, indent)
├── .gitignore          # Loại trừ tệp tạm & thư mục hệ thống
├── package.json        # Cấu hình lệnh chạy chuẩn dự án (npm start)
├── README.md           # Tài liệu tổng quan môn học & mục lục 30/30 bài tập
└── exNN/
    ├── README.md       # Tài liệu mô tả, cài đặt, đặc tả, kiểm thử & link demo từng bài
    ├── index.html      # Tài liệu HTML5 ngữ nghĩa, SEO meta & favicon SVG
    ├── css/style.css   # Biến :root, Flexbox/Grid, Responsive & Accessibility
    ├── js/script.js    # Xử lý tương tác JavaScript (tùy bài có JS, nạp với defer)
    └── images/         # Tài nguyên hình ảnh tối ưu kích thước (tùy bài có ảnh)
```

---

## Hướng dẫn dành cho Developer (Dev Guide)

1. **Clone repository:**
   ```bash
   git clone https://github.com/gegedq/cse122-2551271240.git
   cd cse122-2551271240
   ```
2. **Chạy local server:** Chạy lệnh `npm start` (sử dụng `npx serve .`), hoặc mở bằng tiện ích **Live Server** trong VS Code.
3. **Quy chuẩn Git:** Chia nhỏ commit theo **Conventional Commits** (`feat(exNN):`, `style(exNN):`, `fix(exNN):`, `refactor(exNN):`, `perf(exNN):`, `docs(exNN):`).
