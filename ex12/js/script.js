document.addEventListener("DOMContentLoaded", () => {
    const formLich = document.getElementById("form-lich");
    const nhapNgay = document.getElementById("nhap-ngay");
    const nhapThang = document.getElementById("nhap-thang");
    const nhapNam = document.getElementById("nhap-nam");

    const hienNam = document.getElementById("hien-nam");
    const hienThang = document.getElementById("hien-thang");
    const hienNgay = document.getElementById("hien-ngay");
    const hienThu = document.getElementById("hien-thu");
    const loiChao = document.getElementById("loi-chao");
    const thongBaoLoi = document.getElementById("thong-bao-loi");

    const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    function capNhatLoiChao() {
        const gio = new Date().getHours();
        if (gio < 12) {
            loiChao.textContent = "Chào buổi sáng!";
        } else if (gio < 18) {
            loiChao.textContent = "Chào buổi chiều!";
        } else {
            loiChao.textContent = "Chào buổi tối!";
        }
    }

    function vietHoaChuDau(chuoi) {
        if (!chuoi) return "";
        return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
    }

    function hienThiLich(ngay, thang, nam) {
        const dateObj = new Date(nam, thang - 1, ngay);
        const hopLe =
            dateObj.getFullYear() === nam &&
            dateObj.getMonth() === thang - 1 &&
            dateObj.getDate() === ngay;

        if (!hopLe) {
            thongBaoLoi.textContent = "Ngày, tháng, năm không hợp lệ. Vui lòng kiểm tra lại!";
            return;
        }

        thongBaoLoi.textContent = "";
        hienNam.textContent = String(nam);
        hienThang.textContent = `Tháng ${thang}`;
        hienNgay.textContent = String(ngay);
        hienThu.textContent = vietHoaChuDau(dinhDangThu.format(dateObj));
    }

    formLich.addEventListener("submit", (event) => {
        event.preventDefault();
        const ngay = parseInt(nhapNgay.value, 10);
        const thang = parseInt(nhapThang.value, 10);
        const nam = parseInt(nhapNam.value, 10);
        hienThiLich(ngay, thang, nam);
    });

    capNhatLoiChao();
    hienThiLich(
        parseInt(nhapNgay.value, 10),
        parseInt(nhapThang.value, 10),
        parseInt(nhapNam.value, 10)
    );
});
