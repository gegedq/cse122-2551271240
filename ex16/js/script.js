document.addEventListener("DOMContentLoaded", () => {
    const formThem = document.getElementById("form-them");
    const oNhapViec = document.getElementById("o-nhap-viec");
    const dsViecEl = document.getElementById("ds-viec");
    const chanTrangEl = document.getElementById("chan-trang");

    let danhSachViec = [
        { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
        { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
        { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
    ];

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
        oNhapViec.value = "";
        oNhapViec.focus();
        renderDanhSach();
    });

    renderDanhSach();
});
