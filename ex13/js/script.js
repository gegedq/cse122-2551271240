document.addEventListener("DOMContentLoaded", () => {
    const h1 = document.getElementById("h1");
    const h2 = document.getElementById("h2");
    const m1 = document.getElementById("m1");
    const m2 = document.getElementById("m2");
    const s1 = document.getElementById("s1");
    const s2 = document.getElementById("s2");
    const loiChao = document.getElementById("loi-chao");

    function duongDanSo(so) {
        return `images/0${so}.gif`;
    }

    function capNhat() {
        const now = new Date();
        const gio = now.getHours();
        const phut = now.getMinutes();
        const giay = now.getSeconds();

        h1.src = duongDanSo(Math.floor(gio / 10));
        h2.src = duongDanSo(gio % 10);

        m1.src = duongDanSo(Math.floor(phut / 10));
        m2.src = duongDanSo(phut % 10);

        s1.src = duongDanSo(Math.floor(giay / 10));
        s2.src = duongDanSo(giay % 10);

        if (gio < 12) {
            loiChao.textContent = "Chào buổi sáng";
        } else if (gio < 18) {
            loiChao.textContent = "Chào buổi chiều";
        } else {
            loiChao.textContent = "Chào buổi tối";
        }
    }

    capNhat();
    setInterval(capNhat, 1000);
});
