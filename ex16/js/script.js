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

        });
    }
});
