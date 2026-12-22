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
            while (pos < expr.length && (expr[pos] === "*" || expr[pos] === "/" || expr[pos] === "%")) {
                const op = expr[pos++];
                const right = parseFactor();
                if ((op === "/" || op === "%") && right === 0) {
                    throw new Error("Không thể chia cho 0");
                }
                if (op === "*") left *= right;
                else if (op === "/") left /= right;
                else left %= right;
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
            if (expr[pos] === "(") {
                pos++;
                const val = parseExpression();
                if (expr[pos] !== ")") {
                    throw new Error("Thiếu dấu ngoặc đóng");
                }
                pos++;
                return val;
            }
            const start = pos;
            let dotCount = 0;
            while (pos < expr.length && (/[0-9]/.test(expr[pos]) || expr[pos] === ".")) {
                if (expr[pos] === ".") dotCount++;
                pos++;
            }
            if (start === pos || dotCount > 1) {
                throw new Error("Cú pháp số không hợp lệ");
            }
            return parseFloat(expr.slice(start, pos));
        }

        const result = parseExpression();
        if (pos !== expr.length || !Number.isFinite(result)) {
            throw new Error("Biểu thức không hợp lệ");
        }
        return Math.round(result * 1e10) / 1e10;
    }

    function xuLyNhap(giaTri) {
        const laToanTu = ["+", "−", "×", "÷", "%"].includes(giaTri);

        if (vuaTinhXong) {
            if (!laToanTu) {
                bieuThuc = "";
            }
            vuaTinhXong = false;
        }

        bieuThuc += laToanTu ? ` ${giaTri} ` : giaTri;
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
});
