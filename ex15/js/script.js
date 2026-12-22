document.addEventListener("DOMContentLoaded", () => {
    const phepTinhEl = document.getElementById("phep-tinh");
    const ketQuaEl = document.getElementById("ket-qua");
    const banPhim = document.querySelector(".ban-phim");

    let bieuThuc = "";
    let vuaTinhXong = false;

    function capNhatManHinh(ketQuaHienThi = null) {
        phepTinhEl.textContent = bieuThuc || "0";
        if (ketQuaHienThi !== null) {
            ketQuaEl.textContent = ketQuaHienThi;
        }
    }
});
