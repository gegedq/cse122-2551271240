document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-dang-ky");
    const hoTenInput = document.getElementById("ho-ten");
    const emailInput = document.getElementById("email");
    const matKhauInput = document.getElementById("mat-khau");
    const xacNhanInput = document.getElementById("xac-nhan");

    const tbHoTen = document.getElementById("tb-ho-ten");
    const tbEmail = document.getElementById("tb-email");
    const tbMatKhau = document.getElementById("tb-mat-khau");
    const tbXacNhan = document.getElementById("tb-xac-nhan");
    const ketQuaChung = document.getElementById("ket-qua-chung");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
        inputEl.classList.remove("loi", "ok");
        tbEl.classList.remove("loi", "ok");

        if (hopLe) {
            inputEl.classList.add("ok");
            tbEl.classList.add("ok");
            tbEl.textContent = "✓ Hợp lệ";
        } else {
            inputEl.classList.add("loi");
            tbEl.classList.add("loi");
            tbEl.textContent = `✗ ${thongBao}`;
        }
        return hopLe;
    }

    function kiemTraHoTen() {
        const val = hoTenInput.value.trim();
        if (!val) {
            return datTrangThai(hoTenInput, tbHoTen, false, "Vui lòng nhập họ và tên");
        }
        if (val.length < 2) {
            return datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
        }
        return datTrangThai(hoTenInput, tbHoTen, true);
    }

    hoTenInput.addEventListener("input", kiemTraHoTen);
});
