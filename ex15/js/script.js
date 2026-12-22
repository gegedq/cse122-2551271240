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

    // Safe recursive descent parser for +, -, *, /, %, and parentheses
    function tinhBieuThucAnToan(rawExpr) {
        const expr = rawExpr
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .replace(/\s+/g, "");

        if (!/^[0-9+\-*/%.()]+$/.test(expr)) {
            throw new Error("Biểu thức không hợp lệ");
        }

        let pos = 0;

        function parseExpression() {
            let left = parseTerm();
            while (pos < expr.length && (expr[pos] === "+" || expr[pos] === "-")) {
                const op = expr[pos++];
                const right = parseTerm();
                left = op === "+" ? left + right : left - right;
            }
            return left;
        }

        function parseTerm() {
            let left = parseFactor();
            while (pos < expr.length && (expr[pos] === "*" || expr[pos] === "/")) {
                const op = expr[pos++];
                const right = parseFactor();
                if (op === "/" && right === 0) {
                    throw new Error("Không thể chia cho 0");
                }
                left = op === "*" ? left * right : left / right;
            }
            return left;
        }

        function parseFactor() {
            if (expr[pos] === "+") {
                pos++;
                return parseFactor();
            }
            if (expr[pos] === "-") {
                pos++;
                return -parseFactor();
            }

            let val;
            if (expr[pos] === "(") {
                pos++;
                val = parseExpression();
                if (expr[pos] !== ")") {
                    throw new Error("Thiếu dấu ngoặc đóng");
                }
                pos++;
            } else {
                const start = pos;
                let dotCount = 0;
                while (pos < expr.length && (/[0-9]/.test(expr[pos]) || expr[pos] === ".")) {
                    if (expr[pos] === ".") dotCount++;
                    pos++;
                }
                if (start === pos || dotCount > 1) {
                    throw new Error("Cú pháp số không hợp lệ");
                }
                val = parseFloat(expr.slice(start, pos));
            }

            while (pos < expr.length && expr[pos] === "%") {
                pos++;
                val /= 100;
            }
            return val;
        }

        const result = parseExpression();
        if (pos !== expr.length || !Number.isFinite(result)) {
            throw new Error("Biểu thức không hợp lệ");
        }
        return Math.round(result * 1e10) / 1e10;
    }

    function xuLyNhap(giaTri) {
        const laToanTuHaiNgoi = ["+", "−", "×", "÷"].includes(giaTri);
        const laPhanTram = giaTri === "%";

        if (vuaTinhXong) {
            if (!laToanTuHaiNgoi && !laPhanTram) {
                bieuThuc = "";
            }
            vuaTinhXong = false;
        }

        bieuThuc += laToanTuHaiNgoi ? ` ${giaTri} ` : giaTri;
        capNhatManHinh();
    }

    function themNgoacDon() {
        if (vuaTinhXong) {
            bieuThuc = "";
            vuaTinhXong = false;
        }

        const daRutGon = bieuThuc.trimEnd();
        const kyTuCuoi = daRutGon.slice(-1);
        const soNgoacMo = (daRutGon.match(/\(/g) || []).length;
        const soNgoacDong = (daRutGon.match(/\)/g) || []).length;
        const sauGiaTri = /[0-9)%]/.test(kyTuCuoi);

        if (soNgoacMo > soNgoacDong && sauGiaTri) {
            bieuThuc = `${daRutGon})`;
        } else if (sauGiaTri) {
            bieuThuc = `${daRutGon} × (`;
        } else {
            bieuThuc += "(";
        }

        capNhatManHinh();
    }

    function xoaHet() {
        bieuThuc = "";
        vuaTinhXong = false;
        capNhatManHinh("0");
    }

    function tinhKetQua() {
        if (!bieuThuc.trim()) return;
        try {
            const kq = tinhBieuThucAnToan(bieuThuc);
            capNhatManHinh(String(kq));
            bieuThuc = String(kq);
            vuaTinhXong = true;
        } catch (err) {
            capNhatManHinh("Lỗi");
            vuaTinhXong = true;
        }
    }

    banPhim.addEventListener("click", (event) => {
        const nut = event.target.closest("button");
        if (!nut) return;

        const action = nut.dataset.action;
        const value = nut.dataset.value;

        if (action === "clear") {
            xoaHet();
        } else if (action === "equals") {
            tinhKetQua();
        } else if (action === "paren") {
            themNgoacDon();
        } else if (value) {
            xuLyNhap(value);
        }
    });

    document.addEventListener("keydown", (event) => {
        const keyMap = {
            "*": "×",
            "/": "÷",
            "-": "−"
        };
        if (/^[0-9.+%()]$/.test(event.key)) {
            xuLyNhap(event.key);
        } else if (keyMap[event.key]) {
            xuLyNhap(keyMap[event.key]);
        } else if (event.key === "Enter" || event.key === "=") {
            event.preventDefault();
            tinhKetQua();
        } else if (event.key === "Escape" || event.key.toLowerCase() === "c") {
            xoaHet();
        } else if (event.key === "Backspace") {
            bieuThuc = bieuThuc.trimEnd().slice(0, -1).trimEnd();
            capNhatManHinh();
        }
    });
});
