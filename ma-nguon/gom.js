/* Dùng cho kiem-tra.py và xuat-word.py: nạp cả bốn tệp câu hỏi như trên trang rồi xuất ra cho node */
const fs = require("fs"), p = require("path"), doc = f => fs.readFileSync(p.join(__dirname, f), "utf8");
const m = {exports: {}};
new Function("module", ["cau-hoi.js", "cau-hoi-khi.js", "cau-hoi-tu.js", "cau-hoi-hat-nhan.js"].filter(f => fs.existsSync(p.join(__dirname, f))).map(doc).join("\n"))(m);
module.exports = m.exports;
