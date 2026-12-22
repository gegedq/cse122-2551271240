document.addEventListener("DOMContentLoaded", () => {
    const danhSachKyQuan = [
        {
            soThuTu: 1,
            ten: "Vịnh Hạ Long",
            anh: "images/1-vinh-ha-long.jpg",
            alt: "Toàn cảnh các đảo đá vôi tại Vịnh Hạ Long, Quảng Ninh",
            width: 1280,
            height: 855,
            moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
        },
        {
            soThuTu: 2,
            ten: "Hang Sơn Đoòng",
            anh: "images/2-son-doong.jpg",
            alt: "Khung cảnh bên trong Hang Sơn Đoòng hùng vĩ tại Quảng Bình",
            width: 768,
            height: 1024,
            moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
        },
        {
            soThuTu: 3,
            ten: "Thác Bản Giốc",
            anh: "images/3-thac-ban-gioc.jpg",
            alt: "Dòng nước trắng xóa tại Thác Bản Giốc, Cao Bằng",
            width: 1280,
            height: 960,
            moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
        },
        {
            soThuTu: 4,
            ten: "Fansipan",
            anh: "images/4-fansipan.jpg",
            alt: "Đỉnh núi Fansipan giữa biển mây Lào Cai",
            width: 1280,
            height: 854,
            moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
        },
        {
            soThuTu: 5,
            ten: "Đồng bằng sông Cửu Long",
            anh: "images/5-mekong.jpg",
            alt: "Khung cảnh sông nước miệt vườn Đồng bằng sông Cửu Long",
            width: 1280,
            height: 853,
            moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
        },
        {
            soThuTu: 6,
            ten: "Động Phong Nha",
            anh: "images/6-phong-nha.jpg",
            alt: "Hệ thống thạch nhũ lung linh trong Động Phong Nha",
            width: 1280,
            height: 763,
            moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
        }
    ];

    const luoi = document.getElementById("luoi-ky-quan");

    danhSachKyQuan.forEach((kyQuan) => {
        const card = document.createElement("article");
        card.className = "the";

        const img = document.createElement("img");
        img.src = kyQuan.anh;
        img.alt = kyQuan.alt;
        img.width = kyQuan.width;
        img.height = kyQuan.height;
        img.loading = "lazy";

        const noiDung = document.createElement("div");
        noiDung.className = "the-noi-dung";

        const tieuDe = document.createElement("h2");
        tieuDe.textContent = `${kyQuan.soThuTu}. ${kyQuan.ten}`;

        const moTa = document.createElement("p");
        moTa.textContent = kyQuan.moTa;

        noiDung.appendChild(tieuDe);
        noiDung.appendChild(moTa);
        card.appendChild(img);
        card.appendChild(noiDung);
        luoi.appendChild(card);
    });
});
