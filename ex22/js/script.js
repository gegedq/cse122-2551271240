const STORAGE_KEY = "ex22-theme";
const congGat = document.getElementById("cong-gat");
const tenCheDo = document.getElementById("ten-che-do");

function apDungCheDo(dangToi, luuTrangThai = true) {
    document.body.classList.toggle("toi", dangToi);

    if (congGat) {
        congGat.setAttribute("aria-checked", String(dangToi));
    }
    if (tenCheDo) {
        tenCheDo.textContent = dangToi ? "TỐI" : "SÁNG";
    }

    if (luuTrangThai) {
        try {
            localStorage.setItem(STORAGE_KEY, dangToi ? "dark" : "light");
        } catch {
            // Bỏ qua lỗi bộ nhớ khi trình duyệt chặn localStorage
        }
    }
}

let savedTheme = null;
try {
    savedTheme = localStorage.getItem(STORAGE_KEY);
} catch {
    savedTheme = null;
}

const initialDark = savedTheme
    ? savedTheme === "dark"
    : Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);

apDungCheDo(initialDark, false);

if (congGat) {
    congGat.addEventListener("click", () => {
        const dangToiMoi = !document.body.classList.contains("toi");
        apDungCheDo(dangToiMoi, true);
    });
}
