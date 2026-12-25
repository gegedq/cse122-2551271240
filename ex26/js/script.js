const frmClb = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");
const hoTenInput = document.getElementById("hoTen");
const maSvInput = document.getElementById("maSv");
const lopSelect = document.getElementById("lop");

if (frmClb && ketQua && hoTenInput && maSvInput && lopSelect) {
    frmClb.addEventListener("submit", (event) => {
        event.preventDefault();

        const fields = frmClb.querySelectorAll("input, select, textarea");
        if (!frmClb.checkValidity()) {
            fields.forEach((el) => el.setAttribute("aria-invalid", String(!el.checkValidity())));
            frmClb.reportValidity();
            ketQua.classList.add("d-none");
            return;
        }
        fields.forEach((el) => el.removeAttribute("aria-invalid"));

        const hoTen = hoTenInput.value.trim();
        const maSv = maSvInput.value.trim();
        const lop = lopSelect.value;
        const kyNangEl = frmClb.querySelector('input[name="kn"]:checked');
        const kyNang = kyNangEl ? kyNangEl.value : "HTML5 / CSS3";

        ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
        ketQua.classList.remove("d-none");
    });

    frmClb.addEventListener("reset", () => {
        frmClb.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
        ketQua.classList.add("d-none");
        ketQua.textContent = "";
    });
}
