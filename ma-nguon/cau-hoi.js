/* Bộ câu hỏi "Leo núi Vật lí" - Vật lí 12, theo SGK Kết nối tri thức. Tệp này: phần dùng chung và Chương I. Vật lí nhiệt (Bài 1 đến Bài 6).
   Các chương sau: cau-hoi-khi.js (Bài 8 đến 12), cau-hoi-tu.js (Bài 14 đến 19), cau-hoi-hat-nhan.js (Bài 21 đến 24).
   Mỗi câu có hàm tao(r) trả về một bản của câu hỏi; r là bộ sinh số ngẫu nhiên nên câu có số liệu sẽ đổi số mỗi lần gặp.
   dang: "chon"  = nhiều lựa chọn: chon[0] LUÔN là phương án đúng (trò chơi tự xáo thứ tự);
                   mỗi phương án là [nội dung, vì sao sai].
         "ds"    = đúng/sai: y là các ý [nội dung, true/false, giải thích]; trò chơi bốc 4 trong 6 ý.
         "ngan"  = trả lời ngắn: dap là đáp số chưa làm tròn, sole là số chữ số thập phân cần lấy.
   muc: 1 nhận biết, 2 thông hiểu, 3 vận dụng. */
const BAI = {
  1: {ten: "Cấu trúc của chất. Sự chuyển thể", nho: "Đang nóng chảy hay đang sôi thì nhiệt độ không đổi, dù vẫn nhận nhiệt."},
  2: {ten: "Nội năng. Định luật I", nho: "ΔU = A + Q. Khí nhận công thì A > 0, khí nhận nhiệt thì Q > 0."},
  3: {ten: "Nhiệt độ. Thang nhiệt độ", nho: "T (K) = t (°C) + 273, nhưng độ biến thiên thì ΔT = Δt."},
  4: {ten: "Nhiệt dung riêng", nho: "Q = mcΔt. Cùng m, cùng Q thì c càng lớn, nhiệt độ tăng càng ít."},
  5: {ten: "Nhiệt nóng chảy riêng", nho: "Q = λm, chỉ dùng khi vật đang ở nhiệt độ nóng chảy."},
  6: {ten: "Nhiệt hoá hơi riêng", nho: "Q = Lm, chỉ dùng cho phần nước đã hoá hơi ở nhiệt độ sôi."},
  8: {ten: "Mô hình động học phân tử chất khí", nho: "Phân tử khí ở rất xa nhau, chuyển động hỗn loạn và chỉ tương tác khi va chạm."},
  9: {ten: "Định luật Boyle", nho: "Nhiệt độ không đổi thì pV không đổi: V giảm bao nhiêu lần, p tăng bấy nhiêu lần."},
  10: {ten: "Định luật Charles", nho: "Áp suất không đổi thì V/T không đổi. Luôn đổi nhiệt độ sang kelvin trước."},
  11: {ten: "Phương trình trạng thái", nho: "pV/T không đổi với một lượng khí xác định. Khi lượng khí thay đổi, dùng pV = nRT."},
  12: {ten: "Áp suất và động năng phân tử khí", nho: "Động năng tịnh tiến trung bình W = 1,5kT, chỉ phụ thuộc nhiệt độ."},
  14: {ten: "Từ trường", nho: "Ngoài nam châm, đường sức đi ra từ cực Bắc, vào cực Nam. Đường sức dày thì từ trường mạnh."},
  15: {ten: "Lực từ. Cảm ứng từ", nho: "F = BIL.sinθ, θ là góc giữa dây và đường sức từ. Chiều lực theo quy tắc bàn tay trái."},
  16: {ten: "Từ thông. Cảm ứng điện từ", nho: "Φ = BS.cosα, α là góc giữa đường sức và pháp tuyến. Chỉ khi Φ biến thiên mới có suất điện động."},
  17: {ten: "Máy phát điện xoay chiều", nho: "Giá trị hiệu dụng bằng giá trị cực đại chia √2. Tần số f = 1/T."},
  18: {ten: "Ứng dụng cảm ứng điện từ", nho: "Máy biến áp: U₁/U₂ = N₁/N₂. Máy chỉ dùng được với dòng điện xoay chiều và không làm đổi tần số."},
  19: {ten: "Điện từ trường. Sóng điện từ", nho: "Sóng điện từ là sóng ngang, truyền được trong chân không với tốc độ 3.10⁸ m/s, λ = c/f."},
  21: {ten: "Cấu trúc hạt nhân", nho: "Hạt nhân có Z proton và A − Z neutron. Đồng vị có cùng Z, khác A."},
  22: {ten: "Phản ứng hạt nhân. Năng lượng liên kết", nho: "Năng lượng liên kết riêng càng lớn, hạt nhân càng bền. 1 amu ứng với 931,5 MeV."},
  23: {ten: "Hiện tượng phóng xạ", nho: "Sau mỗi chu kì bán rã, số hạt nhân còn lại giảm một nửa."},
  24: {ten: "Công nghiệp hạt nhân", nho: "An toàn phóng xạ: giảm thời gian, tăng khoảng cách, dùng vật che chắn."}
};
const CHUONG = {1: "Vật lí nhiệt", 2: "Khí lí tưởng", 3: "Từ trường", 4: "Vật lí hạt nhân"};
const chuongCua = b => b < 8 ? 1 : b < 14 ? 2 : b < 21 ? 3 : 4;
const MUC = {1: "Nhận biết", 2: "Thông hiểu", 3: "Vận dụng"};

const so = (x, d) => {                      // viết số kiểu Việt Nam: dấu phẩy thập phân, dấu trừ dài
  let s = d === undefined ? String(+x.toFixed(6)) : (Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d).toFixed(d);
  return s.replace(".", ",").replace("-", "−");
};
const mu = (a, n) => `${a}.10<sup>${n}</sup>`;
const LAM = mu("3,34", 5) + " J/kg", LH = mu("2,26", 6) + " J/kg", CN = "4200 J/(kg.K)";

/* Đồ thị SVG: cỡ chữ 14 trên khung rộng 340 nên đọc được trên điện thoại */
function doThi({duong, xm, y0, y1, xl, yl, xt, yt, giong = [], net = [], diem = [], khong}) {
  const L = 48, R = 318, T = 30, B = 188, X = v => L + v / xm * (R - L), Y = v => B - (v - y0) / (y1 - y0) * (B - T);
  const f = n => n.toFixed(1);
  return `<svg class="dothi" viewBox="0 0 340 236" role="img" aria-label="Đồ thị ${yl} theo ${xl}">
  ${xt.map(v => `<path class="luoi" d="M${f(X(v))} ${T}V${B}"/><text x="${f(X(v))}" y="${B + 18}" text-anchor="middle">${so(v)}</text>`).join("")}
  ${yt.map(v => `<path class="luoi" d="M${L} ${f(Y(v))}H${R}"/><text x="${L - 7}" y="${f(Y(v) + 5)}" text-anchor="end">${so(v)}</text>`).join("")}
  ${giong.map(([x, y]) => `<path class="giong" d="M${f(X(x))} ${B}V${f(Y(y))}H${L}"/>`).join("")}
  ${khong ? `<path class="truc" d="M${L} ${f(Y(0))}H${R}"/>` : ""}${net.map(d => `<path class="keo" d="M${d.map(([x, y]) => f(X(x)) + " " + f(Y(y))).join("L")}"/>`).join("")}
  <path class="truc" d="M${L} ${T - 14}V${B}H${R + 14}M${L - 4} ${T - 8}l4 -8l4 8M${R + 8} ${B - 4}l8 4l-8 4"/>
  ${duong.map((d, i) => `<path class="net n${i}" d="M${d.p.map(([x, y]) => f(X(x)) + " " + f(Y(y))).join("L")}"/>` +
    (d.cham ? d.p.map(([x, y]) => `<circle class="cham" cx="${f(X(x))}" cy="${f(Y(y))}" r="3.5"/>`).join("") : "") +
    (d.ten ? `<text class="ten" x="${f(X(d.o[0]))}" y="${f(Y(d.o[1]))}">${d.ten}</text>` : "")).join("")}
  ${diem.map(([x, y]) => `<circle class="cham" cx="${f(X(x))}" cy="${f(Y(y))}" r="3.5"/>`).join("")}
  <text x="${L + 8}" y="16">${yl}</text><text x="${R + 16}" y="${B + 40}" text-anchor="end">${xl}</text></svg>`;
}
const cong = (g, a, b, n = 48) => Array.from({length: n + 1}, (_, i) => { const x = a + (b - a) * i / n; return [x, g(x)]; });   // điểm của đường cong y = g(x)
const bang = (dau, hang) => `<table class="bang"><thead><tr>${dau.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${hang.map(h => `<tr>${h.map((c, i) => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("")}</tr>`).join("")}</tbody></table>`;

const CAU_HOI = [
/* ───────── NHẬN BIẾT ───────── */
{id: "n01", bai: 1, muc: 1, dang: "chon", tao: () => ({
  de: "Theo mô hình động học phân tử, nhiệt độ của vật càng cao thì các phân tử cấu tạo nên vật",
  chon: [["chuyển động càng nhanh."], ["có kích thước càng lớn.", "Vật nở ra vì khoảng cách giữa các phân tử tăng, bản thân phân tử không to lên."], ["có khối lượng càng lớn.", "Khối lượng phân tử không phụ thuộc nhiệt độ."], ["sắp xếp càng trật tự.", "Nhiệt độ tăng, chuyển động hỗn loạn mạnh lên nên trật tự giảm."]],
  giai: "Các phân tử chuyển động không ngừng. Nhiệt độ của vật càng cao thì tốc độ chuyển động của các phân tử càng lớn."})},
{id: "n02", bai: 1, muc: 1, dang: "chon", tao: () => ({
  de: "Đặc điểm nào sau đây là của chất lỏng?",
  chon: [["Có thể tích riêng, hình dạng theo phần bình chứa nó."], ["Có thể tích riêng và hình dạng riêng.", "Đây là đặc điểm của chất rắn."], ["Luôn chiếm toàn bộ thể tích của bình chứa.", "Đây là đặc điểm của chất khí."], ["Có hình dạng riêng nhưng không có thể tích riêng.", "Không thể nào của chất có đặc điểm này."]],
  giai: "Lực liên kết giữa các phân tử chất lỏng đủ lớn để giữ thể tích riêng, nhưng không đủ để giữ hình dạng riêng."})},
{id: "n03", bai: 1, muc: 1, dang: "chon", tao: () => ({
  de: "Viên đá khô (CO<sub>2</sub> ở thể rắn) để ngoài không khí nhỏ dần rồi biến mất mà không để lại chất lỏng. Quá trình chuyển thể này là",
  chon: [["sự thăng hoa."], ["sự nóng chảy.", "Nóng chảy là từ thể rắn sang thể lỏng, còn ở đây không thấy chất lỏng."], ["sự ngưng tụ.", "Ngưng tụ là từ thể khí sang thể lỏng."], ["sự bay hơi.", "Bay hơi là từ thể lỏng sang thể khí."]],
  giai: "Chất chuyển thẳng từ thể rắn sang thể khí gọi là sự thăng hoa."})},
{id: "n04", bai: 2, muc: 1, dang: "chon", tao: () => ({
  de: "Nội năng của một vật là",
  chon: [["tổng động năng và thế năng của các phân tử cấu tạo nên vật."], ["nhiệt lượng chứa trong vật.", "Vật không chứa nhiệt lượng. Nhiệt lượng chỉ xuất hiện khi có truyền nhiệt."], ["tổng động năng và thế năng trọng trường của vật.", "Đó là cơ năng của vật."], ["nhiệt lượng vật nhận được khi truyền nhiệt.", "Nhiệt lượng chỉ là phần nội năng truyền đi trong quá trình truyền nhiệt."]],
  giai: "Phân tử chuyển động nên có động năng, tương tác với nhau nên có thế năng. Tổng của hai phần này trong cả vật là nội năng."})},
{id: "n05", bai: 2, muc: 1, dang: "chon", tao: () => ({
  de: "Trường hợp nào sau đây nội năng của miếng kim loại thay đổi do <b>thực hiện công</b>?",
  chon: [["Cọ xát miếng kim loại lên mặt bàn."], ["Thả miếng kim loại vào cốc nước nóng.", "Đây là truyền nhiệt từ nước sang kim loại."], ["Phơi miếng kim loại ngoài nắng.", "Đây là truyền nhiệt bằng bức xạ."], ["Đặt miếng kim loại vào ngăn đá tủ lạnh.", "Đây là truyền nhiệt từ kim loại ra ngoài."]],
  giai: "Khi cọ xát, lực ma sát thực hiện công và cơ năng chuyển thành nội năng. Ba trường hợp còn lại là truyền nhiệt."})},
{id: "n06", bai: 2, muc: 1, dang: "chon", tao: r => {
  const nhanCong = r.b(), nhanNhiet = r.b(), t = (a, q) => `A ${a ? ">" : "<"} 0 và Q ${q ? ">" : "<"} 0.`;
  return {de: `Trong hệ thức ΔU = A + Q của định luật I nhiệt động lực học, khi khối khí <b>${nhanCong ? "nhận công" : "thực hiện công"}</b> và <b>${nhanNhiet ? "nhận nhiệt lượng" : "truyền nhiệt lượng ra ngoài"}</b> thì`,
    chon: [[t(nhanCong, nhanNhiet)], [t(!nhanCong, nhanNhiet), "Em nhầm dấu của A."], [t(nhanCong, !nhanNhiet), "Em nhầm dấu của Q."], [t(!nhanCong, !nhanNhiet), "Em nhầm dấu của cả A và Q."]],
    giai: "Quy ước: hệ nhận công thì A > 0, thực hiện công thì A < 0; nhận nhiệt lượng thì Q > 0, truyền nhiệt lượng ra ngoài thì Q < 0."}; }},
{id: "n07", bai: 3, muc: 1, dang: "chon", tao: r => {
  const [noi, t] = r.p([["Một trưa nắng ở An Giang, nhiệt độ không khí là", 37], ["Nhiệt độ phòng học lúc sáng là", 27], ["Ngăn đông của tủ lạnh có nhiệt độ", -18], ["Kho lạnh bảo quản cá có nhiệt độ", -25], ["Nước trong bình giữ nhiệt có nhiệt độ", 65]]);
  return {de: `${noi} ${so(t)} °C. Lấy T (K) = t (°C) + 273. Theo thang Kelvin, nhiệt độ đó là`, p: {t},
    chon: [[`${t + 273} K.`], [`${273 - t} K.`, t > 0 ? "Em lấy 273 trừ t. Phải cộng." : "Em đã bỏ qua dấu trừ của nhiệt độ."], [`${so(t)} K.`, "Đổi thang phải cộng 273. Ngoài ra, nhiệt độ Kelvin không bao giờ âm."], [`${t + 373} K.`, "Mốc 0 °C ứng với 273 K, còn 373 K là 100 °C."]],
    giai: `T = t + 273 = ${so(t)} + 273 = ${t + 273} K.`}; }},
{id: "n08", bai: 3, muc: 1, dang: "chon", tao: () => ({
  de: "Hai vật tiếp xúc với nhau và đang ở trạng thái cân bằng nhiệt. Hai vật chắc chắn có cùng",
  chon: [["nhiệt độ."], ["nội năng.", "Vật lớn và vật nhỏ cùng nhiệt độ vẫn có nội năng khác nhau."], ["khối lượng.", "Cân bằng nhiệt không liên quan tới khối lượng hai vật có bằng nhau hay không."], ["nhiệt dung riêng.", "Nhiệt dung riêng là đặc trưng của chất, không đổi theo sự truyền nhiệt."]],
  giai: "Khi hai vật có cùng nhiệt độ thì không còn truyền năng lượng nhiệt cho nhau. Đó là trạng thái cân bằng nhiệt."})},
{id: "n09", bai: 3, muc: 1, dang: "chon", tao: () => ({
  de: "Nhiệt độ 0 K (độ không tuyệt đối) là",
  chon: [["nhiệt độ thấp nhất mà các vật có thể có."], ["nhiệt độ của nước đá đang tan ở áp suất tiêu chuẩn.", "Đó là 0 °C, tức 273 K."], ["nhiệt độ thấp nhất từng đo được trên Trái Đất.", "Nơi lạnh nhất trên Trái Đất vẫn cao hơn 0 K rất nhiều."], ["nhiệt độ mà nước cùng tồn tại ở ba thể rắn, lỏng, hơi.", "Đó là điểm ba của nước, ứng với 273,16 K."]],
  giai: "Ở 0 K, động năng chuyển động nhiệt của các phân tử bằng không và thế năng của chúng là tối thiểu, nên không có nhiệt độ thấp hơn."})},
{id: "n10", bai: 4, muc: 1, dang: "chon", tao: r => {
  const [ch, c] = r.p([["đồng", 380], ["nhôm", 880], ["nước", 4200]]);
  return {de: `Nhiệt dung riêng của ${ch} là ${c} J/(kg.K). Con số này cho biết`,
    chon: [[`để 1 kg ${ch} nóng thêm 1 K cần cung cấp ${c} J.`], [`trong 1 kg ${ch} ở nhiệt độ 1 K có chứa ${c} J nhiệt lượng.`, "Vật không chứa nhiệt lượng. Con số này nói về độ tăng 1 K."], [`để ${c} kg ${ch} nóng thêm 1 K cần cung cấp 1 J.`, "Em đảo ngược khối lượng và nhiệt lượng."], [`để 1 kg ${ch} chuyển thể hoàn toàn cần cung cấp ${c} J.`, "Chuyển thể thì dùng nhiệt nóng chảy riêng hoặc nhiệt hoá hơi riêng, đơn vị J/kg."]],
    giai: "Nhiệt dung riêng của một chất là nhiệt lượng cần cung cấp để nhiệt độ của 1 kg chất đó tăng thêm 1 K."}; }},
{id: "n11", bai: 4, muc: 1, dang: "chon", tao: () => ({
  de: "Nhiệt lượng cần cung cấp để một vật nóng lên (chưa chuyển thể) <b>không</b> phụ thuộc vào",
  chon: [["hình dạng của vật."], ["khối lượng của vật.", "Q = mcΔt: khối lượng càng lớn thì cần nhiệt lượng càng lớn."], ["độ tăng nhiệt độ của vật.", "Q = mcΔt: có Δt trong công thức."], ["chất làm nên vật.", "Mỗi chất có nhiệt dung riêng c khác nhau."]],
  giai: "Q = mcΔt chỉ gồm khối lượng m, nhiệt dung riêng c của chất và độ tăng nhiệt độ Δt."})},
{id: "n12", bai: 5, muc: 1, dang: "chon", tao: () => ({
  de: "Nhiệt nóng chảy riêng của một chất là nhiệt lượng cần cung cấp để",
  chon: [["1 kg chất đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy."], ["1 kg chất đó nóng thêm 1 K.", "Đó là nhiệt dung riêng."], ["1 kg chất đó hoá hơi hoàn toàn ở nhiệt độ sôi.", "Đó là nhiệt hoá hơi riêng."], ["một khối chất bất kì nóng chảy hoàn toàn.", "Chữ “riêng” có nghĩa là tính cho 1 kg."]],
  giai: "λ là nhiệt lượng cần để 1 kg chất nóng chảy hoàn toàn ở nhiệt độ nóng chảy. Đơn vị là J/kg."})},
{id: "n13", bai: 5, muc: 1, dang: "chon", tao: r => {
  const ds = [["Nước đá", 3.34], ["Sắt", 2.77], ["Đồng", 1.8], ["Chì", 0.25]], nhieu = r.b(), ds2 = [...ds].sort((a, b) => nhieu ? b[1] - a[1] : a[1] - b[1]);
  return {de: `Bốn khối chất có cùng khối lượng và đều đang ở nhiệt độ nóng chảy của mình. Dựa vào bảng, khối nào cần <b>${nhieu ? "nhiều" : "ít"}</b> nhiệt lượng nhất để nóng chảy hoàn toàn?`,
    hinh: bang(["Chất", "Nhiệt nóng chảy riêng (J/kg)"], ds.map(([t, v]) => [t, mu(so(v, 2), 5)])),
    chon: ds2.map(([t], i) => [t + ".", i ? `Bảng cho thấy λ của ${t.toLowerCase()} không phải là ${nhieu ? "lớn" : "nhỏ"} nhất.` : ""]),
    giai: `Q = λm. Cùng m thì chất có λ ${nhieu ? "lớn" : "nhỏ"} nhất cần ${nhieu ? "nhiều" : "ít"} nhiệt lượng nhất, đó là ${ds2[0][0].toLowerCase()}.`}; }},
{id: "n14", bai: 6, muc: 1, dang: "chon", tao: () => ({
  de: "Đơn vị của nhiệt hoá hơi riêng là",
  chon: [["J/kg."], ["J/(kg.K).", "Đó là đơn vị của nhiệt dung riêng. Khi sôi, nhiệt độ không đổi nên không có K."], ["J.", "J là đơn vị của nhiệt lượng."], ["J/K.", "Từ Q = Lm suy ra L = Q/m, mẫu số là kg."]],
  giai: "Từ Q = Lm suy ra L = Q/m, nên đơn vị là J/kg, giống nhiệt nóng chảy riêng."})},
{id: "n15", bai: 6, muc: 1, dang: "chon", tao: () => ({
  de: "Một khối chất lỏng khối lượng m đang ở nhiệt độ sôi, có nhiệt hoá hơi riêng L. Nhiệt lượng cần cung cấp để khối chất lỏng hoá hơi hoàn toàn ở nhiệt độ đó là",
  chon: [["Q = Lm."], ["Q = L/m.", "Khối lượng càng lớn thì cần càng nhiều nhiệt lượng, nên phải nhân với m."], ["Q = m/L.", "Theo định nghĩa L = Q/m, suy ra Q = Lm."], ["Q = mLΔt.", "Khi sôi, nhiệt độ không đổi nên công thức không có Δt."]],
  giai: "L là nhiệt lượng để 1 kg chất lỏng hoá hơi hoàn toàn ở nhiệt độ sôi, vậy m kg cần Q = Lm."})},

/* ───────── THÔNG HIỂU ───────── */
{id: "h01", bai: 1, muc: 2, dang: "ds", tao: () => ({
  de: "Xét sự bay hơi và sự sôi của nước.",
  y: [["Nước ở 25 °C vẫn bay hơi được.", true, "Bay hơi xảy ra ở mọi nhiệt độ."],
    ["Nếu không được cung cấp thêm nhiệt, nước bay hơi thì phần nước còn lại lạnh đi.", true, "Các phân tử có động năng lớn thoát ra trước, nên động năng trung bình của phần còn lại giảm."],
    ["Trên đỉnh Fansipan, nước sôi ở nhiệt độ thấp hơn 100 °C.", true, "Lên cao, áp suất khí quyển giảm nên nhiệt độ sôi giảm."],
    ["Khi nước sôi, sự hoá hơi chỉ xảy ra ở mặt thoáng.", false, "Sôi là hoá hơi cả trong lòng và trên mặt thoáng."],
    ["Nước đang sôi trong nồi hở, tiếp tục đun thì nhiệt độ của nước tăng dần.", false, "Trong khi sôi ở áp suất không đổi, nhiệt độ không đổi."],
    ["Phơi quần áo ở nơi có gió thì nước bay hơi chậm hơn nơi kín gió.", false, "Gió cuốn hơi nước đi nên nước bay hơi nhanh hơn."]]})},
{id: "h02", bai: 1, muc: 2, dang: "chon", tao: () => ({
  de: "Rót nước đá vào li thuỷ tinh khô, một lúc sau mặt ngoài li đọng nhiều giọt nước. Các giọt nước này có là do",
  chon: [["hơi nước trong không khí gặp thành li lạnh nên ngưng tụ."], ["nước trong li thấm qua thành li ra ngoài.", "Thuỷ tinh không để nước thấm qua như vậy."], ["nước đá trong li thăng hoa rồi đọng lại bên ngoài.", "Giọt nước vẫn xuất hiện khi li có nắp đậy kín, vì hơi nước đến từ không khí."], ["không khí quanh li bị lạnh nên hoá lỏng thành nước.", "Không khí chỉ hoá lỏng ở nhiệt độ rất thấp, và khi đó không thành nước."]],
  giai: "Không khí luôn có hơi nước. Khi gặp thành li lạnh, hơi nước toả nhiệt và chuyển sang thể lỏng, đó là sự ngưng tụ."})},
{id: "h03", bai: 1, muc: 2, dang: "chon", tao: r => {
  const T0 = r.p([20, 30]), Tn = r.p([80, 90, 110]), t1 = r.p([4, 6]), t2 = t1 + r.p([4, 6]), t3 = t2 + 4, T3 = Tn + 40;
  return {de: `Đồ thị biểu diễn nhiệt độ của một chất rắn kết tinh được đun nóng đều. Trong khoảng từ phút ${t1} đến phút ${t2}, phát biểu nào đúng?`,
    hinh: doThi({duong: [{p: [[0, T0], [t1, Tn], [t2, Tn], [t3, T3]], cham: 1}], xm: t3, y0: 0, y1: 160, xl: "Thời gian (phút)", yl: "Nhiệt độ (°C)", xt: [0, t1, t2, t3], yt: [T0, Tn], giong: [[t1, Tn], [t2, Tn]]}),
    chon: [["Nhiệt lượng nhận vào dùng để phá vỡ liên kết giữa các phân tử, chất đang nóng chảy."], ["Chất không nhận thêm nhiệt lượng nên nhiệt độ không đổi.", "Chất vẫn đang được đun, chỉ là nhiệt lượng không làm tăng nhiệt độ."], ["Chất đã chuyển hết sang thể lỏng.", `Phải tới phút ${t2} chất mới nóng chảy hết.`], ["Động năng trung bình của các phân tử tăng dần.", "Nhiệt độ không đổi nên động năng trung bình của các phân tử không tăng."]],
    giai: `Đoạn nằm ngang là lúc chất đang nóng chảy ở ${Tn} °C. Chất vẫn nhận nhiệt, nhưng năng lượng này dùng để phá vỡ liên kết phân tử (tăng thế năng).`}; }},
{id: "h04", bai: 2, muc: 2, dang: "chon", tao: r => {
  const nen = r.b();
  return nen ? {de: "Khí được nhốt trong một xilanh cách nhiệt hoàn toàn với bên ngoài. Khi đẩy pit-tông để <b>nén</b> khí thì khí",
    chon: [["nhận công, nội năng tăng."], ["thực hiện công, nội năng giảm.", "Khí bị nén là khí nhận công, không phải thực hiện công."], ["nhận nhiệt lượng từ bên ngoài, nội năng tăng.", "Xilanh cách nhiệt nên Q = 0."], ["có nội năng không đổi vì không trao đổi nhiệt.", "Nội năng còn thay đổi được bằng thực hiện công."]],
    giai: "Cách nhiệt nên Q = 0. Khí bị nén là nhận công, A > 0. Vậy ΔU = A > 0: nội năng tăng."}
  : {de: "Khí được nhốt trong một xilanh cách nhiệt hoàn toàn với bên ngoài. Khi khí <b>dãn ra</b> đẩy pit-tông đi lên thì khí",
    chon: [["thực hiện công, nội năng giảm."], ["nhận công, nội năng tăng.", "Khí dãn ra đẩy pit-tông là khí thực hiện công."], ["truyền nhiệt lượng ra ngoài, nội năng giảm.", "Xilanh cách nhiệt nên Q = 0."], ["có nội năng không đổi vì không trao đổi nhiệt.", "Nội năng còn thay đổi được bằng thực hiện công."]],
    giai: "Cách nhiệt nên Q = 0. Khí dãn ra là thực hiện công, A < 0. Vậy ΔU = A < 0: nội năng giảm."}; }},
{id: "h05", bai: 2, muc: 2, dang: "chon", tao: r => {
  const Q = r.n(90, 200, 10), A = r.n(20, 70, 10), nhan = r.b();
  const d = nhan ? Q - A : A - Q;
  return {p: {Q, A, nhan}, de: nhan ? `Khí trong xilanh nhận nhiệt lượng ${Q} J, đồng thời dãn ra và thực hiện công ${A} J. Độ biến thiên nội năng của khí là`
      : `Khí trong xilanh bị nén, nhận công ${A} J, đồng thời truyền ra môi trường nhiệt lượng ${Q} J. Độ biến thiên nội năng của khí là`,
    chon: [[so(d) + " J."], [so(-d) + " J.", "Em nhầm dấu của cả A và Q."], [so(Q + A) + " J.", nhan ? "Khí thực hiện công nên A < 0, không cộng hai số dương." : "Khí truyền nhiệt ra ngoài nên Q < 0, không cộng hai số dương."], [so(-Q - A) + " J.", nhan ? "Khí nhận nhiệt nên Q > 0." : "Khí nhận công nên A > 0."]],
    giai: nhan ? `Khí nhận nhiệt: Q = ${Q} J. Khí thực hiện công: A = −${A} J. ΔU = A + Q = −${A} + ${Q} = ${so(d)} J.` : `Khí nhận công: A = ${A} J. Khí truyền nhiệt ra ngoài: Q = −${Q} J. ΔU = A + Q = ${A} − ${Q} = ${so(d)} J.`}; }},
{id: "h06", bai: 2, muc: 2, dang: "ds", tao: () => ({
  de: "Xét nội năng và nhiệt lượng.",
  y: [["Nội năng của một vật phụ thuộc vào nhiệt độ và thể tích của vật.", true, "Nhiệt độ liên quan tới động năng, thể tích liên quan tới khoảng cách và thế năng của các phân tử."],
    ["Có thể làm thay đổi nội năng của vật bằng cách thực hiện công hoặc truyền nhiệt.", true, "Đây là hai cách làm thay đổi nội năng."],
    ["Nung nóng một miếng sắt thì nội năng của nó tăng.", true, "Miếng sắt nhận nhiệt, nhiệt độ tăng nên động năng phân tử tăng."],
    ["Vật càng nóng thì chứa càng nhiều nhiệt lượng.", false, "Vật có nội năng, không chứa nhiệt lượng. Nhiệt lượng chỉ có khi truyền nhiệt."],
    ["Đưa hòn đá từ chân núi lên đỉnh núi, giữ nguyên nhiệt độ, thì nội năng của hòn đá tăng.", false, "Chỉ thế năng trọng trường của hòn đá tăng, đó là cơ năng."],
    ["Vật nằm yên trên mặt đất thì nội năng của nó bằng không.", false, "Các phân tử của vật vẫn chuyển động không ngừng."]]})},
{id: "h07", bai: 3, muc: 2, dang: "chon", tao: r => {
  const d = r.n(12, 28, 1);
  return {p: {d}, de: `Từ sáng tới trưa, nhiệt độ của mặt đường nhựa tăng thêm ${d} °C. Theo thang Kelvin, nhiệt độ của mặt đường tăng thêm`,
    chon: [[`${d} K.`], [`${d + 273} K.`, "Chỉ cộng 273 khi đổi một nhiệt độ, không cộng khi đổi độ tăng."], [`${273 - d} K.`, "Độ tăng nhiệt độ ở hai thang bằng nhau, không cần phép tính nào."], [`${so(d / 2)} K.`, "Mỗi độ chia của hai thang có độ lớn bằng nhau."]],
    giai: `1 độ chia trên thang Celsius bằng 1 độ chia trên thang Kelvin, nên ΔT = Δt = ${d} K.`}; }},
{id: "h08", bai: 3, muc: 2, dang: "chon", tao: r => {
  const a = r.p([70, 80, 90]), b = r.p([25, 28, 30]);
  return {de: `Thả một viên bi đồng nhỏ ở ${a} °C vào một xô nước đầy ở ${b} °C. Phát biểu nào đúng?`,
    chon: [["Năng lượng nhiệt truyền từ viên bi sang nước vì viên bi có nhiệt độ cao hơn."], ["Năng lượng nhiệt truyền từ nước sang viên bi vì nước có khối lượng lớn hơn.", "Chiều truyền nhiệt do nhiệt độ quyết định, không do khối lượng."], ["Năng lượng nhiệt truyền từ nước sang viên bi vì nước có nội năng lớn hơn.", "Nước có thể có nội năng lớn hơn, nhưng chiều truyền nhiệt do nhiệt độ quyết định."], ["Sự truyền nhiệt dừng lại khi nội năng của viên bi bằng nội năng của nước.", "Sự truyền nhiệt dừng khi nhiệt độ hai vật bằng nhau."]],
    giai: "Năng lượng nhiệt tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn, tới khi hai vật có cùng nhiệt độ."}; }},
{id: "h09", bai: 4, muc: 2, dang: "chon", tao: r => {
  const k = r.b(), a = k ? "Y" : "X", b = k ? "X" : "Y";  // a: đường dốc hơn (nóng nhanh hơn)
  return {de: "Hai chất lỏng X và Y có cùng khối lượng, được đun bằng hai bếp giống hệt nhau, bỏ qua hao phí. Dựa vào đồ thị, so sánh nhiệt dung riêng của hai chất.",
    hinh: doThi({duong: [{p: [[0, 20], [6, 80]], ten: a, o: [6.2, 80]}, {p: [[0, 20], [8, 60]], ten: b, o: [8.2, 60]}], xm: 9, y0: 0, y1: 100, xl: "Thời gian (phút)", yl: "Nhiệt độ (°C)", xt: [0, 2, 4, 6, 8], yt: [20, 40, 60, 80]}),
    chon: [[`c<sub>${a}</sub> < c<sub>${b}</sub>`, ""], [`c<sub>${a}</sub> > c<sub>${b}</sub>`, `Chất ${a} nóng nhanh hơn, tức cần ít nhiệt hơn cho mỗi độ, nên c của ${a} nhỏ hơn.`], [`c<sub>${a}</sub> = c<sub>${b}</sub>, vì hai bếp giống nhau`, "Bếp giống nhau chỉ cho biết Q bằng nhau trong cùng thời gian."], ["Không so sánh được, vì chưa biết công suất của bếp", "Hai bếp giống nhau nên không cần biết giá trị công suất."]],
    giai: `Trong cùng thời gian hai chất nhận Q như nhau. Từ Q = mcΔt, chất ${a} tăng nhiệt độ nhiều hơn nên có c nhỏ hơn.`}; }},
{id: "h10", bai: 4, muc: 2, dang: "chon", tao: r => {
  const kho = [["Nước", 4200], ["Rượu", 2500], ["Nhôm", 880], ["Sắt", 460], ["Đồng", 380], ["Chì", 130]], ds = r.x(kho).slice(0, 4), nhieu = r.b();
  const s = [...ds].sort((a, b) => nhieu ? a[1] - b[1] : b[1] - a[1]);
  return {p: {ds, nhieu}, de: `Cung cấp cùng một nhiệt lượng cho 1 kg mỗi chất trong bảng (chưa chất nào chuyển thể). Nhiệt độ của chất nào tăng <b>${nhieu ? "nhiều" : "ít"}</b> nhất?`,
    hinh: bang(["Chất", "Nhiệt dung riêng (J/(kg.K))"], ds.map(([t, c]) => [t, c])),
    chon: s.map(([t], i) => [t + ".", i ? `Δt = Q/(mc): c càng lớn thì Δt càng nhỏ, nên phải tìm c ${nhieu ? "nhỏ" : "lớn"} nhất.` : ""]),
    giai: `Δt = Q/(mc). Cùng Q và m, chất có c ${nhieu ? "nhỏ" : "lớn"} nhất tăng nhiệt độ ${nhieu ? "nhiều" : "ít"} nhất, đó là ${s[0][0].toLowerCase()}.`}; }},
{id: "h11", bai: 4, muc: 2, dang: "chon", tao: () => ({
  de: "Nước thường được dùng để làm mát động cơ ô tô. Tính chất nào của nước là lí do chính?",
  chon: [["Nhiệt dung riêng lớn nên nhận nhiều nhiệt lượng mà nhiệt độ tăng ít."], ["Nhiệt dung riêng nhỏ nên nóng lên rất nhanh.", "Nước có nhiệt dung riêng lớn, khoảng 4200 J/(kg.K)."], ["Nhiệt độ sôi thấp nên lúc nào cũng lạnh.", "Nước lạnh hay nóng tuỳ nhiệt lượng nó đã nhận, không do nhiệt độ sôi."], ["Dẫn nhiệt tốt hơn kim loại.", "Nước dẫn nhiệt kém kim loại rất nhiều."]],
  giai: "Q = mcΔt. Với c lớn, mỗi kilôgam nước mang đi được nhiều nhiệt lượng từ động cơ mà chỉ nóng lên ít."})},
{id: "h12", bai: 5, muc: 2, dang: "chon", tao: r => {
  const t1 = r.p([2, 3]), d = r.p([5, 6, 7]), t2 = t1 + d, t3 = t2 + 3;
  return {p: {t1, t2, t3}, de: "Lấy một khối nước đá từ ngăn đông ra rồi đun nóng đều. Nhiệt độ của khối nước (đá) theo thời gian như đồ thị. Nước đá tan trong bao lâu?",
    hinh: doThi({duong: [{p: [[0, -15], [t1, 0], [t2, 0], [t3, 20]], cham: 1}], xm: t3, y0: -20, y1: 30, xl: "Thời gian (phút)", yl: "Nhiệt độ (°C)", xt: [0, t1, t2, t3], yt: [-15, 0, 20]}),
    chon: [[`${d} phút.`], [`${t2} phút.`, `Em tính cả ${t1} phút đầu, lúc nước đá mới nóng lên tới 0 °C.`], [`${t1} phút.`, "Đó là thời gian nước đá nóng lên tới 0 °C, chưa tan."], [`${t3} phút.`, "Đó là toàn bộ thời gian đun."]].filter((c, i, a) => a.findIndex(z => z[0] === c[0]) === i),
    giai: `Nước đá tan khi nhiệt độ giữ ở 0 °C, tức đoạn nằm ngang từ phút ${t1} đến phút ${t2}: ${t2} − ${t1} = ${d} phút.`}; }},
{id: "h13", bai: 5, muc: 2, dang: "ds", tao: () => ({
  de: "Xét sự nóng chảy và đông đặc (ở áp suất tiêu chuẩn).",
  y: [["Trong lúc nước đá tinh khiết đang tan, hỗn hợp nước và nước đá có nhiệt độ 0 °C.", true, "Nhiệt độ không đổi trong suốt quá trình nóng chảy."],
    ["Khi một chất lỏng đông đặc, nó toả nhiệt lượng ra môi trường.", true, "Đông đặc ngược với nóng chảy: chất toả ra đúng phần nhiệt lượng đã thu vào."],
    ["Để làm mát nước ngọt, dùng 100 g nước đá ở 0 °C hiệu quả hơn dùng 100 g nước ở 0 °C.", true, "Nước đá còn thu thêm nhiệt lượng để tan, rồi mới nóng lên."],
    ["Khối chất càng nặng thì nhiệt nóng chảy riêng của nó càng lớn.", false, "λ là đặc trưng của chất, tính cho 1 kg. Khối lượng lớn chỉ làm Q lớn."],
    ["Mọi chất rắn đều có nhiệt độ nóng chảy xác định.", false, "Chất rắn vô định hình như thuỷ tinh, nhựa đường mềm dần, không có nhiệt độ nóng chảy xác định."],
    ["Khi nước đá đang tan ở 0 °C, nội năng của nó không đổi vì nhiệt độ không đổi.", false, "Nó đang nhận nhiệt, thế năng phân tử tăng nên nội năng tăng."]]})},
{id: "h14", bai: 6, muc: 2, dang: "chon", tao: () => ({
  de: "Thoa cồn vào tay, ta thấy mát dù cồn vốn có nhiệt độ bằng nhiệt độ phòng. Nguyên nhân chính là",
  chon: [["cồn bay hơi và lấy nhiệt lượng từ da."], ["cồn có nhiệt độ thấp hơn nhiệt độ phòng.", "Đề đã cho cồn có nhiệt độ bằng nhiệt độ phòng."], ["cồn ngưng tụ trên da và thu nhiệt lượng.", "Ngưng tụ là toả nhiệt, và ở đây cồn đang hoá hơi."], ["cồn ngăn không cho nhiệt từ không khí truyền vào da.", "Lớp cồn rất mỏng, không cách nhiệt được. Da mát vì mất nhiệt."]],
  giai: "Cồn bay hơi nhanh. Muốn hoá hơi, cồn phải thu nhiệt lượng, và nó lấy từ da nên da mát đi."})},
{id: "h15", bai: 6, muc: 2, dang: "ds", tao: () => ({
  de: `Cho nhiệt hoá hơi riêng của nước L = ${LH} (ở 100 °C) và nhiệt nóng chảy riêng của nước đá λ = ${LAM}.`,
  y: [["Nước trong nồi hở đã sôi, vặn lửa to hơn thì nước cạn nhanh hơn nhưng không nóng hơn.", true, "Nhiệt độ sôi không đổi. Nhiệt lượng nhận thêm chỉ làm nước hoá hơi nhanh hơn."],
    [`1 kg hơi nước ở 100 °C ngưng tụ hết thành nước ở 100 °C thì toả ra ${mu("2,26", 6)} J.`, true, "Nhiệt lượng toả ra khi ngưng tụ bằng nhiệt lượng thu vào khi hoá hơi."],
    ["Làm hoá hơi hết 1 kg nước ở 100 °C cần nhiều nhiệt lượng hơn làm tan hết 1 kg nước đá ở 0 °C.", true, `${mu("2,26", 6)} J lớn hơn ${mu("3,34", 5)} J gần 7 lần.`],
    [`Để 1 kg nước ở 25 °C hoá hơi hoàn toàn ở 100 °C, chỉ cần cung cấp ${mu("2,26", 6)} J.`, false, "Còn phải cung cấp nhiệt lượng để đun nước từ 25 °C lên 100 °C."],
    ["Nồi áp suất làm thức ăn mau chín vì nước trong nồi sôi ở nhiệt độ thấp hơn 100 °C.", false, "Áp suất trong nồi lớn nên nước sôi ở nhiệt độ cao hơn 100 °C."],
    ["1 kg hơi nước ở 100 °C và 1 kg nước ở 100 °C có nội năng bằng nhau vì cùng nhiệt độ.", false, "Hơi nước có thế năng phân tử lớn hơn nên nội năng lớn hơn."]]})},

/* ───────── VẬN DỤNG ───────── */
{id: "v01", bai: 1, muc: 3, dang: "chon", tao: r => {
  const [t, dung] = r.p([[-60, 0], [-50, 0], [150, 1], [200, 1], [250, 1], [500, 3], [800, 3]]);
  const ds = [["Rượu etylic", -114, 78], ["Thuỷ ngân", -39, 357], ["Nước", 0, 100], ["Chì", 327, 1749]];
  const the = ([, a, b]) => t < a ? "thể rắn" : t > b ? "thể khí" : "thể lỏng";
  return {p: {t}, de: `Bảng cho nhiệt độ nóng chảy và nhiệt độ sôi của bốn chất ở áp suất tiêu chuẩn. Ở ${so(t)} °C, chất nào ở <b>thể lỏng</b>?`,
    hinh: bang(["Chất", "Nóng chảy (°C)", "Sôi (°C)"], ds.map(d => [d[0], so(d[1]), so(d[2])])),
    chon: [ds[dung], ...ds.filter((_, i) => i !== dung)].map((d, i) => [d[0] + ".", i ? `Ở ${so(t)} °C, ${d[0].toLowerCase()} ở ${the(d)}.` : ""]),
    giai: `Chất ở thể lỏng khi nhiệt độ nằm giữa nhiệt độ nóng chảy và nhiệt độ sôi. Với ${ds[dung][0].toLowerCase()}: ${so(ds[dung][1])} °C < ${so(t)} °C < ${so(ds[dung][2])} °C.`}; }},
{id: "v02", bai: 1, muc: 3, dang: "ds", tao: r => {
  const T0 = r.p([20, 30, 40]), k = r.p([10, 15]), t1 = r.p([4, 6]), Tn = T0 + k * t1, d = r.p([5, 6, 7]), t2 = t1 + d, t3 = t2 + 4, T3 = Tn + 40;
  return {p: {T0, k, t1, Tn, t2, t3}, de: "Một chất rắn kết tinh được đun nóng đều. Nhiệt độ của chất theo thời gian được ghi lại như đồ thị.",
    hinh: doThi({duong: [{p: [[0, T0], [t1, Tn], [t2, Tn], [t3, T3]], cham: 1}], xm: t3, y0: 0, y1: 190, xl: "Thời gian (phút)", yl: "Nhiệt độ (°C)", xt: [0, t1, t2, t3], yt: [T0, Tn, T3], giong: [[t1, Tn], [t2, Tn]]}),
    y: [[`Nhiệt độ nóng chảy của chất là ${Tn} °C.`, true, "Đọc ở đoạn nằm ngang của đồ thị."],
      [`Quá trình nóng chảy kéo dài ${d} phút.`, true, `Đoạn nằm ngang từ phút ${t1} đến phút ${t2}: ${t2} − ${t1} = ${d} phút.`],
      [`Trong ${t1} phút đầu, trung bình mỗi phút nhiệt độ tăng ${k} °C.`, true, `(${Tn} − ${T0}) : ${t1} = ${k} °C mỗi phút.`],
      [`Ở phút thứ ${t1 + 2}, toàn bộ chất đã ở thể lỏng.`, false, `Lúc này chất đang nóng chảy, gồm cả thể rắn và thể lỏng. Tới phút ${t2} mới lỏng hết.`],
      [`Từ phút ${t1} đến phút ${t2}, chất không nhận nhiệt lượng.`, false, "Chất vẫn được đun. Nhiệt lượng dùng để phá vỡ liên kết phân tử."],
      [`Trong ${t1} phút đầu, chất tồn tại ở cả thể rắn và thể lỏng.`, false, "Lúc này nhiệt độ chưa tới nhiệt độ nóng chảy nên chất hoàn toàn ở thể rắn."]]}; }},
{id: "v03", bai: 2, muc: 3, dang: "ngan", tao: r => {
  const F = r.n(10, 40, 10), s = r.n(4, 10, 1), Q = r.n(5, 9, 0.5), A = F * s / 100, dap = Q - A;
  return {p: {F, s, Q}, de: `Khí trong xilanh nhận nhiệt lượng ${so(Q)} J và dãn ra, đẩy pit-tông đi một đoạn ${s} cm. Coi lực khí tác dụng lên pit-tông không đổi, cùng hướng chuyển động và bằng ${F} N. Nội năng của khí tăng thêm bao nhiêu jun?`,
    dap, sole: 1, dv: "J", giai: `Công khí thực hiện: ${F} × ${so(s / 100)} = ${so(A)} J, nên A = −${so(A)} J.<br>ΔU = A + Q = −${so(A)} + ${so(Q)} = ${so(dap)} J.`}; }},
{id: "v04", bai: 2, muc: 3, dang: "ngan", tao: r => {
  const h = r.n(14, 40, 1), dap = 10 * h / 130;
  return {p: {h}, de: `Một viên bi chì rơi tự do từ độ cao ${h} m xuống sàn cứng rồi nằm yên. Coi toàn bộ cơ năng chuyển thành nội năng của viên bi. Lấy g = 10 m/s<sup>2</sup>, nhiệt dung riêng của chì là 130 J/(kg.K). Nhiệt độ của viên bi tăng thêm bao nhiêu °C?`,
    dap, sole: 1, dv: "°C", giai: `Cơ năng chuyển hết thành nội năng: mgh = mcΔt.<br>Δt = gh/c = 10 × ${h} : 130 ≈ ${so(dap, 1)} °C. Khối lượng triệt tiêu nên không cần biết.`}; }},
{id: "v05", bai: 3, muc: 3, dang: "ngan", tao: r => {
  const l0 = r.p([2, 3, 4]), k = r.p([0.2, 0.25]), t = r.n(24, 76, 4), l = l0 + k * t, l1 = l0 + k * 100;
  return {p: {l0, l1, l}, de: `Một nhiệt kế thuỷ ngân bị mờ hết vạch số. Khi nhúng vào nước đá đang tan (0 °C), cột thuỷ ngân dài ${so(l0)} cm. Khi nhúng vào hơi nước đang sôi (100 °C), cột dài ${so(l1)} cm. Khi nhúng vào một cốc nước, cột dài ${so(l)} cm. Coi chiều dài cột tăng đều theo nhiệt độ. Nước trong cốc có nhiệt độ bao nhiêu °C?`,
    dap: t, sole: 0, dv: "°C", giai: `Mỗi 1 °C, cột dài thêm (${so(l1)} − ${so(l0)}) : 100 = ${so(k)} cm.<br>t = (${so(l)} − ${so(l0)}) : ${so(k)} = ${t} °C.`}; }},
{id: "v06", bai: 3, muc: 3, dang: "ngan", tao: r => {
  const F = r.n(50, 104, 9), t = (F - 32) / 1.8, dap = t + 273;
  return {p: {F}, de: `Một trang dự báo thời tiết của Mĩ ghi nhiệt độ là ${F} °F. Biết t (°F) = 1,8 × t (°C) + 32 và T (K) = t (°C) + 273. Nhiệt độ đó bằng bao nhiêu kelvin?`,
    dap, sole: 0, dv: "K", giai: `t = (${F} − 32) : 1,8 = ${so(t)} °C.<br>T = ${so(t)} + 273 = ${so(dap)} K.`}; }},
{id: "v07", bai: 4, muc: 3, dang: "ngan", tao: r => {
  const P = r.p([1500, 1800, 2000]), H = r.p([80, 85, 90]), m = r.p([1, 1.5, 1.8]), t0 = r.p([20, 25, 28, 30]), Q = m * 4200 * (100 - t0), s = Q / (P * H / 100), dap = s / 60;
  return {p: {P, H, m, t0}, de: `Ấm điện có công suất ${P} W, hiệu suất ${H}%, dùng để đun ${so(m)} kg nước từ ${t0} °C tới 100 °C. Nhiệt dung riêng của nước là ${CN}. Thời gian đun là bao nhiêu phút?`,
    dap, sole: 1, dv: "phút", giai: `Nước thu vào: Q = mcΔt = ${so(m)} × 4200 × ${100 - t0} = ${so(Q)} J.<br>Phần có ích mỗi giây: ${so(H / 100)} × ${P} = ${so(P * H / 100)} J.<br>Thời gian: ${so(Q)} : ${so(P * H / 100)} ≈ ${so(s, 0)} s ≈ ${so(dap, 1)} phút.`}; }},
{id: "v08", bai: 4, muc: 3, dang: "ngan", tao: r => {
  const m = r.p([10, 12, 15, 20]), t0 = r.p([20, 24, 26]), t = r.p([36, 38, 40]), dap = m * (t - t0) / (100 - t);
  return {p: {m, t0, t}, de: `Trời lạnh, em pha nước ấm để tắm: có sẵn ${m} kg nước ở ${t0} °C, cần đổ thêm bao nhiêu kilôgam nước sôi ở 100 °C để được nước ở ${t} °C? Bỏ qua nhiệt truyền cho chậu và không khí.`,
    dap, sole: 1, dv: "kg", giai: `Nhiệt lượng nước sôi toả ra bằng nhiệt lượng nước lạnh thu vào:<br>m × (100 − ${t}) = ${m} × (${t} − ${t0}), nhiệt dung riêng ở hai vế giống nhau nên giản ước.<br>m = ${m * (t - t0)} : ${100 - t} ≈ ${so(dap, 1)} kg.`}; }},
{id: "v09", bai: 4, muc: 3, dang: "ds", tao: r => {
  const P = r.p([43, 44, 45]), c = P * 100, T0 = r.p([24, 25, 26, 27]);
  return {p: {P, T0}, de: `Để đo nhiệt dung riêng của nước, một nhóm học sinh cho 0,20 kg nước vào nhiệt lượng kế, đun bằng dây điện trở có công suất không đổi ${P} W và khuấy nhẹ. Số liệu ghi trong bảng. Giá trị trong sách là ${CN}.`,
    hinh: bang(["Thời gian (phút)", "0", "2", "4", "6"], [["Nhiệt độ (°C)", ...[0, 1, 2, 3].map(i => T0 + 6 * i)]]),
    y: [[`Cứ 2 phút, dây điện trở toả ra nhiệt lượng ${P * 120} J.`, true, `Q = P.t = ${P} × 120 = ${P * 120} J.`],
      [`Từ số liệu, tính được nhiệt dung riêng của nước khoảng ${c} J/(kg.K).`, true, `c = Q/(mΔt) = ${P * 120} : (0,20 × 6) = ${c} J/(kg.K).`],
      ["Kết quả đo lớn hơn giá trị trong sách, một phần vì nhiệt lượng còn truyền cho nhiệt lượng kế và môi trường.", true, "Ta coi nước nhận hết nhiệt lượng nên Q dùng để tính lớn hơn thực tế, làm c lớn hơn."],
      ["Nếu dùng 0,40 kg nước với cùng dây điện trở thì cứ 2 phút nước nóng thêm khoảng 12 °C.", false, "Khối lượng gấp đôi, cùng Q thì độ tăng nhiệt độ giảm một nửa, còn khoảng 3 °C."],
      ["Không nên khuấy nước, vì khuấy làm số chỉ nhiệt kế kém chính xác.", false, "Khuấy nhẹ giúp nhiệt độ trong nước đồng đều, nhiệt kế chỉ đúng hơn."],
      ["Trong 6 phút, nhiệt độ của nước tăng không đều theo thời gian.", false, "Cứ 2 phút tăng 6 °C, tức là tăng đều."]]}; }},
{id: "v10", bai: 5, muc: 3, dang: "ngan", tao: r => {
  const m = r.p([0.2, 0.4, 0.5, 0.8]), t = r.p([5, 10, 15, 20]), Q1 = m * 2100 * t, Q2 = 334000 * m, dap = (Q1 + Q2) / 1000;
  return {p: {m, t}, de: `Cho nhiệt dung riêng của nước đá là 2100 J/(kg.K), nhiệt nóng chảy riêng của nước đá là ${LAM}. Để ${so(m)} kg nước đá ở −${t} °C nóng lên rồi tan hoàn toàn thành nước ở 0 °C, cần cung cấp nhiệt lượng bao nhiêu kilôjun?`,
    dap, sole: 0, dv: "kJ", giai: `Nóng lên tới 0 °C: Q<sub>1</sub> = ${so(m)} × 2100 × ${t} = ${so(Q1)} J.<br>Tan hoàn toàn: Q<sub>2</sub> = λm = 334000 × ${so(m)} = ${so(Q2)} J.<br>Q = ${so(Q1 + Q2)} J ≈ ${so(dap, 0)} kJ.`}; }},
{id: "v11", bai: 5, muc: 3, dang: "ngan", tao: r => {
  const M = r.p([0.4, 0.5]), t1 = r.p([28, 30, 32, 35]), d = r.p([0.05, 0.08, 0.1]), a = M * 4200 * t1, b = 334000 * d, dap = (a - b) / ((M + d) * 4200);
  return {p: {M, t1, d}, de: `Thả ${so(d * 1000)} g nước đá ở 0 °C vào ${so(M * 1000)} g nước ở ${t1} °C. Cho nhiệt dung riêng của nước là ${CN}, nhiệt nóng chảy riêng của nước đá là ${LAM}. Bỏ qua trao đổi nhiệt với li và không khí. Khi nước đá tan hết và cân bằng nhiệt, nước có nhiệt độ bao nhiêu °C?`,
    dap, sole: 1, dv: "°C", giai: `Nước toả ra = nước đá thu vào để tan, rồi nóng lên tới t:<br>${so(M)} × 4200 × (${t1} − t) = ${so(d)} × 334000 + ${so(d)} × 4200 × t.<br>${so(a)} − ${so(b)} = ${so((M + d) * 4200)} × t, suy ra t ≈ ${so(dap, 1)} °C.`}; }},
{id: "v12", bai: 5, muc: 3, dang: "ngan", tao: r => {
  const m = r.p([0.4, 0.5]), Q1 = r.p([20, 40]), dQ = r.p([60, 80, 100, 120]), Q2 = Q1 + dQ, Tn = r.p([200, 300, 400]), dap = dQ / m;
  return {p: {m, Q1, Q2}, de: `Đồ thị biểu diễn nhiệt độ của ${so(m)} kg kim loại X theo nhiệt lượng mà nó nhận được. Nhiệt nóng chảy riêng của kim loại X là bao nhiêu kJ/kg?`,
    hinh: doThi({duong: [{p: [[0, 30], [Q1, Tn], [Q2, Tn], [Q2 + 20, Tn + 120]], cham: 1}], xm: Q2 + 20, y0: 0, y1: 560, xl: "Nhiệt lượng (kJ)", yl: "Nhiệt độ (°C)", xt: [0, Q1, Q2], yt: [30, Tn], giong: [[Q1, Tn], [Q2, Tn]]}),
    dap, sole: 0, dv: "kJ/kg", giai: `Kim loại nóng chảy ở đoạn nằm ngang, nhận Q = ${Q2} − ${Q1} = ${dQ} kJ.<br>λ = Q/m = ${dQ} : ${so(m)} = ${so(dap)} kJ/kg.`}; }},
{id: "v13", bai: 6, muc: 3, dang: "ngan", tao: r => {
  const P = r.p([1000, 1200, 1500, 1800]), t = r.p([4, 5, 8, 10]), dap = P * t * 60 / 2260;
  return {p: {P, t}, de: `Ấm điện công suất ${P} W chứa đầy nước đang sôi. Do quên tắt, ấm tiếp tục đun thêm ${t} phút. Coi toàn bộ nhiệt lượng dùng để làm nước hoá hơi, nhiệt hoá hơi riêng của nước là ${LH}. Bao nhiêu gam nước đã hoá hơi trong thời gian này?`,
    dap, sole: 0, dv: "g", giai: `Q = P.t = ${P} × ${t * 60} = ${P * t * 60} J.<br>m = Q/L = ${P * t * 60} : 2260000 ≈ ${so(dap / 1000, 3)} kg ≈ ${so(dap, 0)} g.`}; }},
{id: "v14", bai: 6, muc: 3, dang: "ngan", tao: r => {
  const m = r.p([1, 1.5, 2]), t0 = r.p([20, 25, 30]), h = r.p([0.1, 0.2, 0.3]), Q1 = m * 4200 * (100 - t0), Q2 = h * 2260000, dap = (Q1 + Q2) / 1000;
  return {p: {m, t0, h}, de: `Đun ${so(m)} kg nước ở ${t0} °C cho tới khi sôi ở 100 °C và có ${so(h)} kg nước đã hoá hơi ở nhiệt độ này. Cho nhiệt dung riêng của nước là ${CN}, nhiệt hoá hơi riêng của nước là ${LH}. Nước đã nhận nhiệt lượng bao nhiêu kilôjun?`,
    dap, sole: 0, dv: "kJ", giai: `Cả ${so(m)} kg nóng lên: Q<sub>1</sub> = ${so(m)} × 4200 × ${100 - t0} = ${so(Q1)} J.<br>Chỉ ${so(h)} kg hoá hơi: Q<sub>2</sub> = Lm = 2260000 × ${so(h)} = ${so(Q2)} J.<br>Q = ${so(Q1 + Q2)} J ≈ ${so(dap, 0)} kJ.`}; }},
{id: "v15", bai: 6, muc: 3, dang: "chon", tao: r => {
  const a = r.p([8, 10, 12]), k = 2260000 / (4200 * 80), d = Math.round(a * k);
  return {p: {a}, de: `Đun một nồi nước từ 20 °C, sau ${a} phút thì nước sôi ở 100 °C. Bếp giữ nguyên công suất, coi nước nhận nhiệt đều và lượng nước bay hơi trước khi sôi không đáng kể. Cho c = ${CN}, L = ${LH}. Từ lúc bắt đầu sôi, khoảng bao lâu nữa thì nồi cạn?`,
    chon: [[`${d} phút.`], [`${a} phút.`, "Hoá hơi hết cần nhiều nhiệt lượng hơn đun tới sôi, nên thời gian không bằng nhau."], [`${Math.round(d / 2)} phút.`, "Em lập lại tỉ số L/(cΔt)."], [`${d + a} phút.`, `Đó là thời gian tính từ lúc bắt đầu đun. Đề hỏi từ lúc sôi.`]],
    giai: `Cùng công suất nên thời gian tỉ lệ với nhiệt lượng: t/${a} = Lm/(mcΔt) = 2260000 : (4200 × 80) ≈ ${so(k, 2)}.<br>t ≈ ${so(k, 2)} × ${a} ≈ ${d} phút.`}; }},
/* ───────── VẬN DỤNG, THÊM CHO CHẶNG 10 (đúng/sai) VÀ CHẶNG 12 (nhiều lựa chọn) ───────── */
{id: "v16", bai: 2, muc: 3, dang: "ds", tao: r => {
  const Q1 = r.n(40, 90, 10), Q2 = r.n(100, 160, 10), A = r.n(30, 70, 10);
  return {p: {Q1, Q2, A}, de: `Khí trong một xilanh được đun nóng qua hai giai đoạn. Giai đoạn 1: pit-tông bị giữ cố định, khí nhận nhiệt lượng ${Q1} J. Giai đoạn 2: thả pit-tông, khí nhận thêm nhiệt lượng ${Q2} J, đồng thời dãn ra và thực hiện công ${A} J.`,
    y: [["Trong giai đoạn 1, khí không thực hiện công.", true, "Pit-tông đứng yên, thể tích khí không đổi nên A = 0."],
      [`Trong giai đoạn 1, nội năng của khí tăng ${Q1} J.`, true, `A = 0 nên ΔU = Q = ${Q1} J.`],
      [`Trong giai đoạn 2, nội năng của khí tăng ${Q2 - A} J.`, true, `ΔU = A + Q = −${A} + ${Q2} = ${Q2 - A} J.`],
      ["Trong giai đoạn 1, nội năng của khí không đổi vì thể tích không đổi.", false, "Khí vẫn nhận nhiệt nên nội năng tăng."],
      ["Khi áp dụng hệ thức ΔU = A + Q cho giai đoạn 2, A có giá trị dương.", false, "Khí thực hiện công nên A < 0."],
      [`Sau cả hai giai đoạn, nội năng của khí tăng tổng cộng ${Q1 + Q2 + A} J.`, false, `Tổng độ tăng là ${Q1} + ${Q2 - A} = ${Q1 + Q2 - A} J. Công khí thực hiện phải trừ đi, không cộng thêm.`]]}; }},
{id: "v17", bai: 3, muc: 3, dang: "ds", tao: r => {
  const a = r.p([-4, -3, -2]), b = a + r.p([6, 7]), c = b + r.p([9, 10, 11]), d = c - r.p([5, 6, 7]);
  return {p: {a, b, c, d}, de: "Nhiệt độ không khí tại một điểm trên núi cao trong một ngày mùa đông được ghi trong bảng. Lấy T (K) = t (°C) + 273.",
    hinh: bang(["Thời điểm", "1 h", "7 h", "13 h", "19 h"], [["Nhiệt độ (°C)", ...[a, b, c, d].map(x => so(x))]]),
    y: [[`Lúc 1 h, nhiệt độ không khí là ${273 + a} K.`, true, `T = ${so(a)} + 273 = ${273 + a} K.`],
      [`Từ 7 h đến 13 h, nhiệt độ không khí tăng thêm ${c - b} K.`, true, `Độ tăng ở hai thang bằng nhau: ${c} − ${b} = ${c - b}.`],
      [`Nhiệt độ cao nhất và thấp nhất trong bảng chênh nhau ${c - a} K.`, true, `${c} − (${so(a)}) = ${c - a} °C, tức ${c - a} K.`],
      [`Từ 13 h đến 19 h, nhiệt độ không khí giảm ${273 + c - d} K.`, false, `Độ giảm là ${c} − ${d} = ${c - d} K. Không cộng 273 khi đổi độ biến thiên nhiệt độ.`],
      ["Lúc 1 h, nhiệt độ không khí theo thang Kelvin có giá trị âm.", false, `Nhiệt độ lúc đó là ${273 + a} K. Thang Kelvin không có giá trị âm.`],
      ["Nhiệt độ Celsius lúc 13 h gấp bao nhiêu lần lúc 7 h thì nhiệt độ Kelvin cũng gấp bấy nhiêu lần.", false, `Theo Kelvin: ${273 + c} : ${273 + b} ≈ ${so((273 + c) / (273 + b), 2)} lần, khác hẳn ${c} : ${b}.`]]}; }},
{id: "v18", bai: 5, muc: 3, dang: "ds", tao: r => {
  const [P, dm] = r.p([[40, 35], [50, 44], [60, 53]]), m0 = r.p([4, 5, 6]), m1 = m0 + dm, Q = P * 300;
  return {p: {P, m0, m1}, de: `Để đo nhiệt nóng chảy riêng của nước đá, một nhóm học sinh đặt dây điện trở trong bình chứa nước đá đang tan và hứng nước chảy ra. Khi chưa bật điện, trong 5 phút hứng được ${m0} g nước. Khi bật điện với công suất ${P} W, trong 5 phút hứng được ${m1} g nước.`,
    y: [[`Trong 5 phút, dây điện trở toả ra nhiệt lượng ${Q} J.`, true, `Q = P.t = ${P} × 300 = ${Q} J.`],
      [`Khối lượng nước đá tan do nhận nhiệt từ dây điện trở là ${dm} g.`, true, `Phải trừ phần tan do môi trường: ${m1} − ${m0} = ${dm} g.`],
      [`Từ số liệu, tính được nhiệt nóng chảy riêng của nước đá khoảng ${mu("3,4", 5)} J/kg.`, true, `λ = Q/m = ${Q} : ${so(dm / 1000)} ≈ ${mu("3,4", 5)} J/kg.`],
      ["Lượng nước hứng được khi chưa bật điện là do dụng cụ bị lỗi, nên bỏ qua.", false, "Nước đá vẫn nhận nhiệt từ môi trường nên tan dần. Phần này phải đo để trừ đi."],
      ["Nếu quên trừ phần nước đá tan do môi trường thì giá trị λ tính được lớn hơn.", false, `Khi đó m lớn hơn (${m1} g) nên λ = Q/m nhỏ hơn.`],
      ["Khi bật điện, nhiệt độ của hỗn hợp nước và nước đá trong bình tăng dần theo thời gian.", false, "Nước đá còn đang tan thì nhiệt độ giữ ở 0 °C."]]}; }},
{id: "v19", bai: 6, muc: 3, dang: "ds", tao: r => {
  const P = r.p([900, 1000, 1100]), dm = P / 20, M = r.p([1400, 1500, 1600]);
  return {p: {P, M}, de: `Để đo nhiệt hoá hơi riêng của nước, một nhóm học sinh đặt ấm điện công suất ${P} W mở nắp lên cân khi nước đang sôi, rồi đọc số chỉ của cân. Giá trị trong sách là ${LH}.`,
    hinh: bang(["Thời gian (phút)", "0", "2", "4", "6"], [["Số chỉ cân (g)", ...[0, 1, 2, 3].map(i => M - dm * i)]]),
    y: [[`Cứ 2 phút có ${dm} g nước hoá hơi.`, true, `Số chỉ cân giảm ${M} − ${M - dm} = ${dm} g, đó là phần nước đã thành hơi bay đi.`],
      [`Từ số liệu, tính được nhiệt hoá hơi riêng của nước khoảng ${mu("2,4", 6)} J/kg.`, true, `L = P.t/m = ${P} × 120 : ${so(dm / 1000)} = ${mu("2,4", 6)} J/kg.`],
      ["Kết quả đo lớn hơn giá trị trong sách, một phần vì ấm toả nhiệt ra môi trường.", true, "Ta coi toàn bộ nhiệt lượng làm nước hoá hơi, nên Q dùng để tính lớn hơn thực tế, làm L lớn hơn."],
      ["Trong 6 phút này, nhiệt độ của nước tăng đều theo thời gian.", false, "Nước đang sôi nên nhiệt độ không đổi."],
      ["Nếu dùng ấm có công suất gấp đôi thì nhiệt hoá hơi riêng của nước cũng gấp đôi.", false, "L là đặc trưng của chất. Công suất gấp đôi chỉ làm nước cạn nhanh gấp đôi."],
      [`Trong 6 phút, ấm tiêu thụ điện năng ${P * 6} J.`, false, `Phải đổi phút ra giây: ${P} × 360 = ${P * 360} J.`]]}; }},
{id: "v20", bai: 5, muc: 3, dang: "ds", tao: r => {
  const d = r.p([50, 80, 100]), M = r.p([400, 500]), t = r.p([28, 30, 32, 35]), Qd = 334 * d, Qn = M / 1000 * 4200 * t;
  return {p: {d, M, t}, de: `Thả ${d} g nước đá ở 0 °C vào ${M} g nước ở ${t} °C. Bỏ qua trao đổi nhiệt với bình và môi trường. Cho nhiệt dung riêng của nước là ${CN}, nhiệt nóng chảy riêng của nước đá là ${LAM}.`,
    y: [[`Để tan hoàn toàn, nước đá cần thu nhiệt lượng ${Qd} J.`, true, `Q = λm = 334000 × ${so(d / 1000)} = ${Qd} J.`],
      ["Khi cân bằng nhiệt, nước đá đã tan hết.", true, `Nếu nguội tới 0 °C, nước toả ra được ${so(Qn)} J, nhiều hơn ${Qd} J cần để làm tan hết nước đá.`],
      ["Trong lúc nước đá đang tan ở 0 °C, nội năng của phần nước đá đó tăng.", true, "Nước đá nhận nhiệt, thế năng phân tử tăng nên nội năng tăng dù nhiệt độ không đổi."],
      ["Nhiệt độ khi cân bằng là 0 °C.", false, "Nước đá tan hết mà nước ban đầu vẫn còn ấm hơn 0 °C, nên nhiệt độ cân bằng lớn hơn 0 °C."],
      ["Nhiệt lượng nước ban đầu toả ra lớn hơn nhiệt lượng mà nước đá và phần nước tan ra từ nó thu vào.", false, "Bỏ qua trao đổi nhiệt với bên ngoài thì hai nhiệt lượng này bằng nhau."],
      [`Nếu thay nước đá bằng ${d} g nước ở 0 °C thì nhiệt độ khi cân bằng vẫn như cũ.`, false, "Nước ở 0 °C không cần thu nhiệt để tan, nên nhiệt độ cân bằng cao hơn."]]}; }},
{id: "v21", bai: 4, muc: 3, dang: "ds", tao: r => {
  const [m, M, c, ten, cs] = r.p([[0.1, 0.3, 900, "nhôm", 880], [0.2, 0.25, 375, "đồng", 380], [0.2, 0.3, 450, "sắt", 460]]), Q = M * 4200 * 5;
  return {p: {m, M}, de: `Một quả cầu kim loại khối lượng ${so(m)} kg được nung tới 100 °C rồi thả vào ${so(M)} kg nước ở 25 °C. Khi cân bằng nhiệt, nhiệt độ của nước là 30 °C. Nhiệt dung riêng của nước là ${CN}. Bỏ qua trao đổi nhiệt với bình và môi trường.`,
    y: [[`Nước đã thu vào nhiệt lượng ${so(Q)} J.`, true, `Q = ${so(M)} × 4200 × (30 − 25) = ${so(Q)} J.`],
      [`Nhiệt dung riêng của kim loại khoảng ${c} J/(kg.K), gần với giá trị ${cs} J/(kg.K) của ${ten}.`, true, `c = Q/(mΔt) = ${so(Q)} : (${so(m)} × 70) = ${c} J/(kg.K).`],
      ["Độ giảm nhiệt độ của quả cầu lớn hơn độ tăng nhiệt độ của nước.", true, "Quả cầu giảm 100 − 30 = 70 °C, nước chỉ tăng 5 °C."],
      ["Quả cầu giảm nhiệt độ nhiều hơn nên nhiệt lượng nó toả ra lớn hơn nhiệt lượng nước thu vào.", false, "Hai nhiệt lượng bằng nhau. Nước có khối lượng và nhiệt dung riêng lớn hơn nên nhiệt độ tăng ít."],
      ["Khi cân bằng nhiệt, nội năng của quả cầu bằng nội năng của nước.", false, "Cân bằng nhiệt là nhiệt độ bằng nhau, không phải nội năng bằng nhau."],
      ["Nếu dùng lượng nước gấp đôi thì nhiệt độ khi cân bằng cao hơn 30 °C.", false, "Nhiều nước hơn thì nước nóng lên ít hơn, nhiệt độ cân bằng thấp hơn 30 °C."]]}; }},
{id: "v22", bai: 2, muc: 3, dang: "chon", tao: r => {
  const m = r.p([1000, 1200, 1500]), v = r.p([54, 72, 90]), u = v / 3.6, W = m * u * u / 2, d = W / 9200, f = x => so(x, 1) + " °C.";
  return {p: {m, v}, de: `Ô tô khối lượng ${m} kg đang chạy với tốc độ ${v} km/h thì phanh cho tới khi dừng lại. Coi toàn bộ động năng của xe chuyển thành nội năng của các đĩa phanh có tổng khối lượng 20 kg và nhiệt dung riêng 460 J/(kg.K). Nhiệt độ các đĩa phanh tăng thêm khoảng`,
    chon: [[f(d)], [f(2 * d), "Em quên hệ số ½ trong công thức động năng."], [f(d * 12.96), "Em chưa đổi km/h ra m/s."], [f(d / u), "Em quên bình phương tốc độ trong công thức động năng."]],
    giai: `Đổi ${v} km/h = ${so(u)} m/s. Động năng: ½ × ${m} × ${so(u)}<sup>2</sup> = ${so(W)} J.<br>Δt = Q/(mc) = ${so(W)} : (20 × 460) ≈ ${so(d, 1)} °C.`}; }},
{id: "v23", bai: 3, muc: 3, dang: "chon", tao: r => {
  const t = r.p([30, 35, 45, 55, 70, 85]), R = 100 + 0.4 * t;
  return {p: {t, R}, de: `Một cảm biến nhiệt độ có điện trở phụ thuộc nhiệt độ như đồ thị. Khi cảm biến đặt trong một bình nước, điện trở của nó là ${so(R)} Ω. Lấy T (K) = t (°C) + 273. Nhiệt độ của nước là`,
    hinh: doThi({duong: [{p: [[0, 100], [100, 140]], cham: 1}], xm: 100, y0: 90, y1: 150, xl: "Nhiệt độ (°C)", yl: "Điện trở (Ω)", xt: [0, 20, 40, 60, 80, 100], yt: [100, 110, 120, 130, 140]}),
    chon: [[`${t + 273} K.`], [`${t} K.`, `${t} là nhiệt độ theo thang Celsius. Em quên cộng 273.`], [`${so(R + 273)} K.`, "Em lấy điện trở cộng 273. Phải tìm nhiệt độ từ đồ thị trước."], [`${273 - t} K.`, "Em lấy 273 trừ t. Phải cộng."]],
    giai: `Đồ thị là đường thẳng, 100 °C ứng với 40 Ω, tức mỗi 1 °C điện trở tăng 0,4 Ω.<br>t = (${so(R)} − 100) : 0,4 = ${t} °C, suy ra T = ${t} + 273 = ${t + 273} K.`}; }},
{id: "v24", bai: 4, muc: 3, dang: "chon", tao: r => {
  const P = r.p([150, 200, 250]), s = r.p([200, 240]), m = r.p([0.4, 0.5]), Q = P * s, f = x => so(x, 0) + " J/(kg.K).";
  return {p: {P, s, m}, de: `Đun ${so(m)} kg một chất lỏng bằng dây điện trở có công suất ${P} W. Nhiệt độ của chất lỏng theo thời gian như đồ thị. Bỏ qua hao phí, nhiệt dung riêng của chất lỏng khoảng`,
    hinh: doThi({duong: [{p: [[0, 20], [s, 60]], cham: 1}], xm: s, y0: 0, y1: 80, xl: "Thời gian (s)", yl: "Nhiệt độ (°C)", xt: [0, s / 4, s / 2, s * 3 / 4, s], yt: [20, 40, 60]}),
    chon: [[f(Q / (m * 40))], [f(Q / (m * 60)), "Em lấy nhiệt độ cuối 60 °C. Phải lấy độ tăng nhiệt độ."], [f(Q / 40), "Em quên chia cho khối lượng."], [f(Q / (m * 20)), "Em lấy nhiệt độ đầu 20 °C. Phải lấy độ tăng nhiệt độ."]],
    giai: `Từ đồ thị, trong ${s} s nhiệt độ tăng 60 − 20 = 40 °C.<br>Q = P.t = ${P} × ${s} = ${Q} J.<br>c = Q/(mΔt) = ${Q} : (${so(m)} × 40) = ${so(Q / (m * 40), 0)} J/(kg.K).`}; }},
{id: "v25", bai: 5, muc: 3, dang: "chon", tao: r => {
  const M = r.p([200, 250, 300]), t = r.p([25, 28, 30, 35]), Q = M / 1000 * 4200 * t, f = x => so(x, 0) + " g.";
  return {p: {M, t}, de: `Cần thả ít nhất bao nhiêu gam nước đá ở 0 °C vào li chứa ${M} g nước ở ${t} °C để nước trong li hạ xuống 0 °C? Cho nhiệt dung riêng của nước là ${CN}, nhiệt nóng chảy riêng của nước đá là ${LAM}, nhiệt hoá hơi riêng của nước là ${LH}. Bỏ qua trao đổi nhiệt với li và không khí.`,
    chon: [[f(Q / 334)], [f(M), "Không cần khối lượng bằng nhau, vì mỗi gam nước đá khi tan thu vào rất nhiều nhiệt lượng."], [f(Q / 2260), "Em dùng nhiệt hoá hơi riêng. Nước đá tan thì dùng nhiệt nóng chảy riêng."], [f(Q / 668), "Em lấy nhầm nhiệt dung riêng của nước đá (2100 J/(kg.K)) cho nước."]],
    giai: `Nước hạ từ ${t} °C xuống 0 °C, toả ra: ${so(M / 1000)} × 4200 × ${t} = ${so(Q)} J.<br>Nước đá thu nhiệt lượng này để tan: m = Q/λ = ${so(Q)} : 334000 ≈ ${so(Q / 334000, 3)} kg ≈ ${so(Q / 334, 0)} g.`}; }},
{id: "v26", bai: 6, muc: 3, dang: "chon", tao: r => {
  const M = r.p([400, 500, 600]), t0 = r.p([20, 25]), t = r.p([50, 60, 70]), Q = M / 1000 * 4200 * (t - t0), c = 4200 * (100 - t), f = x => so(x * 1000, 1) + " g.";
  return {p: {M, t0, t}, de: `Quán cà phê sục hơi nước ở 100 °C vào ${M} g nước ở ${t0} °C để làm nước nóng lên tới ${t} °C. Hơi nước ngưng tụ hết trong nước. Cho nhiệt dung riêng của nước là ${CN}, nhiệt hoá hơi riêng của nước là ${LH}. Bỏ qua hao phí. Khối lượng hơi nước cần dùng khoảng`,
    chon: [[f(Q / (2260000 + c))], [f(Q / 2260000), `Em quên rằng nước do hơi ngưng tụ còn nguội từ 100 °C xuống ${t} °C và toả thêm nhiệt.`], [f(Q / c), "Em quên nhiệt lượng toả ra khi hơi nước ngưng tụ."], [f(Q / (334000 + c)), "Em dùng nhiệt nóng chảy riêng của nước đá. Hơi ngưng tụ thì dùng nhiệt hoá hơi riêng."]],
    giai: `Nước thu vào: ${so(M / 1000)} × 4200 × ${t - t0} = ${so(Q)} J.<br>Mỗi kilôgam hơi ngưng tụ rồi nguội tới ${t} °C toả ra: 2260000 + 4200 × ${100 - t} = ${2260000 + c} J.<br>m = ${so(Q)} : ${2260000 + c} ≈ ${so(Q / (2260000 + c), 4)} kg ≈ ${so(Q / (2260000 + c) * 1000, 1)} g.`}; }},
{id: "v27", bai: 1, muc: 3, dang: "chon", tao: r => {
  const T1 = r.p([90, 100, 110]), Td = r.p([60, 70, 80]), t1 = r.p([3, 4]), t2 = t1 + r.p([5, 6, 7]), t3 = t2 + 4, x = t1 + r.p([2, 3]);
  return {p: {T1, Td, t1, t2, x}, de: `Một chất kết tinh đang ở thể lỏng được để nguội trong phòng. Nhiệt độ của chất theo thời gian như đồ thị. Ở phút thứ ${x}, chất đó`,
    hinh: doThi({duong: [{p: [[0, T1], [t1, Td], [t2, Td], [t3, Td - 25]], cham: 1}], xm: t3, y0: 0, y1: 130, xl: "Thời gian (phút)", yl: "Nhiệt độ (°C)", xt: [0, t1, t2, t3], yt: [Td, T1], giong: [[t1, Td], [t2, Td]]}),
    chon: [["gồm cả thể lỏng và thể rắn, đang toả nhiệt ra môi trường."], ["gồm cả thể lỏng và thể rắn, không trao đổi nhiệt với môi trường.", "Chất nóng hơn phòng nên vẫn toả nhiệt. Nhiệt độ không đổi vì chất đang đông đặc."], ["đã đông đặc hoàn toàn, đang toả nhiệt ra môi trường.", `Tới phút ${t2} chất mới đông đặc hết.`], ["đang nóng chảy, thu nhiệt từ môi trường.", "Chất đi từ thể lỏng sang thể rắn, đó là đông đặc và chất toả nhiệt."]],
    giai: `Từ phút ${t1} đến phút ${t2}, nhiệt độ giữ ở ${Td} °C: chất đang đông đặc. Nhiệt lượng toả ra khi các phân tử liên kết lại bù cho phần mất ra môi trường nên nhiệt độ không đổi.`}; }}
];

/* Bộ sinh ngẫu nhiên có hạt giống: cùng hạt giống thì ra cùng câu (dùng khi lưu lượt chơi dở) */
function xucXac(hat) {
  let a = hat >>> 0;
  const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const r = {f, b: () => f() < .5, p: m => m[Math.floor(f() * m.length)],
    n: (x, y, b) => +(x + b * Math.floor(f() * (Math.round((y - x) / b) + 1))).toFixed(6),
    x: m => { m = [...m]; for (let i = m.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [m[i], m[j]] = [m[j], m[i]]; } return m; }};
  for (let i = 0; i < 3; i++) f();
  return r;
}

/* Đọc đáp số học sinh nhập: nhận cả dấu phẩy và dấu chấm; sai dạng thì trả null */
function docSo(s) {
  s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, "");
  return /^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(s) ? parseFloat(s.replace(",", ".")) : null;
}
const dungSo = (v, dap, d) => { const tron = Math.round(dap * 10 ** d + 1e-7) / 10 ** d; return Math.abs(v - tron) < 1e-6 || Math.abs(v - dap) <= 0.5 / 10 ** d + 1e-9; };
if (typeof module !== "undefined") module.exports = {BAI, MUC, CHUONG, chuongCua, CAU_HOI, xucXac, docSo, dungSo, so, mu, bang, doThi, cong, CN, LAM, LH};
