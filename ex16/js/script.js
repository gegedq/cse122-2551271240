document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "cse122_ex16_todos";
    const formThem = document.getElementById("form-them");
    const oNhapViec = document.getElementById("o-nhap-viec");
    const dsViecEl = document.getElementById("ds-viec");
    const chanTrangEl = document.getElementById("chan-trang");

    const macDinh = [
        { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
        { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
        { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
    ];

    function taiDanhSach() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                return macDinh;
            }
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                return parsed;
            }
        } catch (_) {
            // Bỏ qua khi trình duyệt tắt quyền lưu trữ hoặc dữ liệu hỏng
        }
        return macDinh;
    }

    function luuDanhSach() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(danhSachViec));
        } catch (_) {
            // Bỏ qua khi trình duyệt tắt quyền lưu trữ
        }
    }

    let danhSachViec = taiDanhSach();

    function renderDanhSach() {
        dsViecEl.innerHTML = "";

        danhSachViec.forEach((viec) => {
            const li = document.createElement("li");
            if (viec.hoanThanh) {
                li.classList.add("done");
            }

            const mucTrai = document.createElement("div");
            mucTrai.className = "muc-trai";
            mucTrai.setAttribute("role", "checkbox");
            mucTrai.setAttribute("aria-checked", String(viec.hoanThanh));
            mucTrai.tabIndex = 0;

            const oKiem = document.createElement("span");
            oKiem.className = "o-kiem";
            oKiem.setAttribute("aria-hidden", "true");

            const tenViec = document.createElement("span");
            tenViec.className = "ten-viec";
            tenViec.textContent = viec.ten;

            mucTrai.appendChild(oKiem);
            mucTrai.appendChild(tenViec);

            const toggleViec = () => {
                viec.hoanThanh = !viec.hoanThanh;
                luuDanhSach();
                renderDanhSach();
            };

            mucTrai.addEventListener("click", toggleViec);
            mucTrai.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleViec();
                }
            });

            const nutXoa = document.createElement("button");
            nutXoa.type = "button";
            nutXoa.className = "nut-xoa";
            nutXoa.textContent = "Xoá";
            nutXoa.setAttribute("aria-label", `Xoá công việc ${viec.ten}`);
            nutXoa.addEventListener("click", () => {
                danhSachViec = danhSachViec.filter((item) => item.id !== viec.id);
                luuDanhSach();
                renderDanhSach();
            });

            li.appendChild(mucTrai);
            li.appendChild(nutXoa);
            dsViecEl.appendChild(li);
        });

        const soChuaXong = danhSachViec.filter((v) => !v.hoanThanh).length;
        chanTrangEl.textContent = `Còn ${soChuaXong} việc chưa hoàn thành`;
    }

    formThem.addEventListener("submit", (event) => {
        event.preventDefault();
        const noiDung = oNhapViec.value.trim();
        if (!noiDung) {
            oNhapViec.focus();
            return;
        }

        danhSachViec.push({
            id: Date.now(),
            ten: noiDung,
            hoanThanh: false
        });
        luuDanhSach();
        oNhapViec.value = "";
        oNhapViec.focus();
        renderDanhSach();
    });

    renderDanhSach();
});
