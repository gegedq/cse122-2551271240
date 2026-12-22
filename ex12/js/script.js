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
});
