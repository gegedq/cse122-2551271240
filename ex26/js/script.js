const frmClb = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");
const hoTenInput = document.getElementById("hoTen");
const maSvInput = document.getElementById("maSv");
const lopSelect = document.getElementById("lop");

if (frmClb && ketQua && hoTenInput && maSvInput && lopSelect) {
    frmClb.addEventListener("reset", () => {
        frmClb.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
        ketQua.classList.add("d-none");
        ketQua.textContent = "";
    });
}
