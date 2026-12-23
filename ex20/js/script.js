document.addEventListener("DOMContentLoaded", () => {
    const anhMau = document.getElementById("anh-mau");
    const thanhNut = document.getElementById("thanh-nut");
    const trangThaiEl = document.getElementById("trang-thai-hieu-ung");
    if (!anhMau || !thanhNut) return;

    const danhSachNut = Array.from(thanhNut.querySelectorAll("button"));

    function apDungHieuUng(nut) {
        const fxClass = nut.dataset.fx;
        if (!fxClass) return;

        danhSachNut.forEach((btn) => {
            const isCurrent = btn === nut;
            btn.classList.toggle("active", isCurrent);
            btn.setAttribute("aria-pressed", String(isCurrent));
        });

        anhMau.className = fxClass;
        if (trangThaiEl) {
            trangThaiEl.textContent = `Hiệu ứng hiện tại: ${nut.textContent.trim()}`;
        }
    }

    thanhNut.addEventListener("click", (event) => {
        const nut = event.target.closest("button");
        if (nut) apDungHieuUng(nut);
    });
});
