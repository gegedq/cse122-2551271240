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
        inputEl.setAttribute("aria-invalid", String(!hopLe));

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

    function kiemTraEmail() {
        const val = emailInput.value.trim();
        if (!val) {
            return datTrangThai(emailInput, tbEmail, false, "Vui lòng nhập địa chỉ email");
        }
        if (!val.includes("@")) {
            return datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
        }
        if (!emailRegex.test(val)) {
            return datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
        }
        return datTrangThai(emailInput, tbEmail, true);
    }

    function kiemTraMatKhau() {
        const val = matKhauInput.value;
        if (!val) {
            return datTrangThai(matKhauInput, tbMatKhau, false, "Vui lòng nhập mật khẩu");
        }
        if (val.length < 6) {
            return datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
        }
        return datTrangThai(matKhauInput, tbMatKhau, true);
    }

    function kiemTraXacNhan() {
        const val = xacNhanInput.value;
        if (!val) {
            return datTrangThai(xacNhanInput, tbXacNhan, false, "Vui lòng nhập lại mật khẩu");
        }
        if (val !== matKhauInput.value) {
            return datTrangThai(xacNhanInput, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
        }
        return datTrangThai(xacNhanInput, tbXacNhan, true);
    }

    hoTenInput.addEventListener("input", kiemTraHoTen);
    emailInput.addEventListener("input", kiemTraEmail);
    matKhauInput.addEventListener("input", () => {
        kiemTraMatKhau();
        if (xacNhanInput.value) {
            kiemTraXacNhan();
        }
    });
    xacNhanInput.addEventListener("input", kiemTraXacNhan);

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const ok1 = kiemTraHoTen();
        const ok2 = kiemTraEmail();
        const ok3 = kiemTraMatKhau();
        const ok4 = kiemTraXacNhan();

        if (ok1 && ok2 && ok3 && ok4) {
            ketQuaChung.textContent = `✓ Đăng ký thành công cho ${hoTenInput.value.trim()} (${emailInput.value.trim()})!`;
        } else {
            ketQuaChung.textContent = "";
        }
    });
});
