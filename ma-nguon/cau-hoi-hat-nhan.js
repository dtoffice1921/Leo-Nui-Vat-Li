/* Bộ câu hỏi Chương IV. Vật lí hạt nhân (Bài 21 đến Bài 24). Cách viết câu: xem đầu tệp cau-hoi.js.
   hn(A, Z, X): kí hiệu hạt nhân, số khối A ở trên, số hiệu Z ở dưới. */
const hn = (A, Z, X) => `<span class="hn"><sup>${A}</sup><sub>${Z}</sub></span>${X}`;
const UC = "1 amu = 931,5 MeV/c<sup>2</sup>", NAV = "N<sub>A</sub> = " + mu("6,02", 23) + " mol<sup>−1</sup>", mpn = "m<sub>p</sub> = 1,0073 amu, m<sub>n</sub> = 1,0087 amu";
CAU_HOI.push(
/* ───────── NHẬN BIẾT ───────── */
{id: "bn01", bai: 21, muc: 1, dang: "chon", tao: () => ({
  de: "Hạt nhân nguyên tử được cấu tạo từ các hạt",
  chon: [["proton và neutron."], ["proton và electron.", "Electron chuyển động ở lớp vỏ, bên ngoài hạt nhân."], ["neutron và electron.", "Electron chuyển động ở lớp vỏ, bên ngoài hạt nhân."], ["proton, neutron và electron.", "Đó là cấu tạo của cả nguyên tử."]],
  giai: "Proton và neutron gọi chung là nucleon. Số nucleon trong hạt nhân là số khối A."})},
{id: "bn02", bai: 21, muc: 1, dang: "chon", tao: r => {
  const [A, Z, X] = r.p([[235, 92, "U"], [60, 27, "Co"], [131, 53, "I"], [23, 11, "Na"], [56, 26, "Fe"], [210, 84, "Po"], [27, 13, "Al"]]);
  return {p: {A, Z}, de: `Số neutron trong hạt nhân ${hn(A, Z, X)} là`,
    chon: [[`${A - Z}.`], [`${Z}.`, "Đó là số proton."], [`${A}.`, "Đó là số khối, tức tổng số proton và neutron."], [`${A + Z}.`, "Phải lấy số khối trừ số proton."]],
    giai: `Số neutron: N = A − Z = ${A} − ${Z} = ${A - Z}.`}; }},
{id: "bn03", bai: 21, muc: 1, dang: "chon", tao: () => ({
  de: "Các đồng vị của cùng một nguyên tố có hạt nhân",
  chon: [["cùng số proton, khác số neutron."], ["cùng số neutron, khác số proton.", "Khác số proton là khác nguyên tố."], ["cùng số khối, khác số proton.", "Khác số proton là khác nguyên tố."], ["cùng số proton và cùng số neutron.", "Khi đó là cùng một loại hạt nhân."]],
  giai: `Ví dụ carbon có các đồng vị ${hn(12, 6, "C")}, ${hn(13, 6, "C")}, ${hn(14, 6, "C")}: cùng 6 proton nhưng số neutron là 6, 7, 8.`})},
{id: "bn04", bai: 21, muc: 1, dang: "chon", tao: () => ({
  de: "Trong thí nghiệm bắn hạt α vào lá vàng mỏng, hầu hết hạt α đi thẳng qua lá vàng. Kết quả này chứng tỏ",
  chon: [["phần lớn không gian bên trong nguyên tử là trống rỗng."], ["nguyên tử vàng không có hạt nhân.", "Một số ít hạt α bị bật ngược lại chứng tỏ có hạt nhân."], ["hạt α không mang điện.", "Hạt α mang điện tích +2e."], ["hạt nhân vàng mang điện tích âm.", "Hạt nhân mang điện tích dương nên đẩy hạt α."]],
  giai: "Hạt nhân rất nhỏ so với nguyên tử, nên chỉ một số rất ít hạt α tới gần hạt nhân và bị lệch mạnh."})},
{id: "bn05", bai: 22, muc: 1, dang: "chon", tao: () => ({
  de: "Đại lượng đặc trưng cho mức độ bền vững của hạt nhân là",
  chon: [["năng lượng liên kết riêng."], ["năng lượng liên kết.", "Hạt nhân nặng có năng lượng liên kết lớn nhưng chưa chắc bền hơn. Phải chia cho số nucleon."], ["số khối.", "Hạt nhân có số khối rất lớn lại kém bền."], ["điện tích hạt nhân.", "Điện tích không cho biết mức độ bền vững."]],
  giai: "Năng lượng liên kết riêng là năng lượng liên kết tính cho một nucleon. Giá trị này càng lớn, hạt nhân càng bền vững."})},
{id: "bn06", bai: 22, muc: 1, dang: "chon", tao: () => ({
  de: "Trong mọi phản ứng hạt nhân, đại lượng nào sau đây được bảo toàn?",
  chon: [["Tổng số nucleon."], ["Tổng số neutron.", "Neutron có thể biến thành proton, ví dụ trong phóng xạ β<sup>−</sup>."], ["Tổng số proton.", "Tổng điện tích được bảo toàn, còn số proton có thể thay đổi, ví dụ trong phóng xạ β<sup>−</sup>."], ["Tổng khối lượng nghỉ của các hạt.", "Tổng khối lượng trước và sau phản ứng khác nhau, ứng với năng lượng toả ra hoặc thu vào."]],
  giai: "Phản ứng hạt nhân tuân theo định luật bảo toàn số nucleon (số khối A) và định luật bảo toàn điện tích."})},
{id: "bn07", bai: 22, muc: 1, dang: "chon", tao: r => {
  const p = r.b(), H = "phản ứng phân hạch.", N = "phản ứng tổng hợp hạt nhân (nhiệt hạch).";
  return {de: p ? "Một hạt nhân nặng hấp thụ neutron rồi vỡ thành hai hạt nhân có số khối trung bình, kèm theo vài neutron. Đó là" : "Hai hạt nhân rất nhẹ kết hợp thành một hạt nhân nặng hơn ở nhiệt độ rất cao. Đó là",
    chon: [[p ? H : N], [p ? N : H, p ? "Tổng hợp hạt nhân là các hạt nhân nhẹ kết hợp lại." : "Phân hạch là hạt nhân nặng vỡ ra."], ["quá trình phóng xạ α.", "Phóng xạ α là hạt nhân tự phát ra hạt α."], ["phản ứng hoá học.", "Phản ứng hoá học chỉ thay đổi lớp vỏ electron, không làm biến đổi hạt nhân."]],
    giai: "Phân hạch: hạt nhân nặng vỡ ra. Tổng hợp hạt nhân: các hạt nhân nhẹ kết hợp lại. Cả hai đều toả năng lượng."}; }},
{id: "bn08", bai: 22, muc: 1, dang: "chon", tao: () => ({
  de: "Hệ thức Einstein liên hệ giữa khối lượng m và năng lượng E tương ứng (c là tốc độ ánh sáng trong chân không) là",
  chon: [["E = mc<sup>2</sup>."], ["E = mc.", "Đơn vị không khớp: kg.m/s không phải là jun."], ["E = m<sup>2</sup>c.", "Khối lượng có số mũ 1, tốc độ có số mũ 2."], ["E = mc<sup>2</sup>/2.", "Hệ số 1/2 có trong công thức động năng, không có ở đây."]],
  giai: "Khối lượng 1 amu tương ứng với năng lượng khoảng 931,5 MeV."})},
{id: "bn09", bai: 23, muc: 1, dang: "chon", tao: () => ({
  de: "Hiện tượng phóng xạ của một hạt nhân",
  chon: [["có tính tự phát và ngẫu nhiên."], ["xảy ra nhanh hơn khi đun nóng mẫu chất.", "Phóng xạ không phụ thuộc nhiệt độ."], ["chỉ xảy ra khi có neutron bắn vào.", "Phóng xạ là quá trình tự phát, không cần tác động bên ngoài."], ["dừng lại khi nén mẫu chất ở áp suất cao.", "Phóng xạ không phụ thuộc áp suất."]],
  giai: "Phóng xạ là quá trình phân rã tự phát của hạt nhân không bền. Không thể biết trước một hạt nhân cụ thể phân rã lúc nào."})},
{id: "bn10", bai: 23, muc: 1, dang: "chon", tao: r => {
  const L = [["α", `các hạt nhân helium ${hn(4, 2, "He")}.`], ["β<sup>−</sup>", "các electron."], ["β<sup>+</sup>", "các positron."], ["γ", "sóng điện từ có bước sóng rất ngắn."]], i = r.n(0, 3, 1);
  return {p: {i}, de: `Bản chất của tia phóng xạ ${L[i][0]} là`, chon: [[L[i][1]], ...L.filter((_, j) => j !== i).map(([t, b]) => [b, `Đó là tia ${t}.`])],
    giai: `Tia ${L[i][0]} là ${L[i][1]}`}; }},
{id: "bn11", bai: 23, muc: 1, dang: "chon", tao: () => ({
  de: "Chu kì bán rã của một chất phóng xạ là khoảng thời gian để",
  chon: [["một nửa số hạt nhân ban đầu bị phân rã."], ["toàn bộ số hạt nhân bị phân rã.", "Sau mỗi chu kì chỉ có một nửa số hạt nhân còn lại bị phân rã."], ["khối lượng nguyên tử giảm một nửa.", "Số hạt nhân giảm một nửa, không phải khối lượng của từng nguyên tử."], ["một hạt nhân vỡ thành hai nửa.", "Đó là phân hạch, không phải bán rã."]],
  giai: "Sau mỗi chu kì bán rã T, số hạt nhân phóng xạ còn lại bằng một nửa số có ở đầu chu kì đó."})},
{id: "bn12", bai: 23, muc: 1, dang: "chon", tao: () => ({
  de: "Trong hệ SI, đơn vị của độ phóng xạ là",
  chon: [["becquerel (Bq)."], ["electronvolt (eV).", "Electronvolt là đơn vị năng lượng."], ["đơn vị khối lượng nguyên tử (amu).", "amu là đơn vị khối lượng."], ["giây (s).", "Giây là đơn vị thời gian, dùng cho chu kì bán rã."]],
  giai: "1 Bq = 1 phân rã trong một giây."})},
{id: "bn13", bai: 24, muc: 1, dang: "chon", tao: () => ({
  de: "Nhà máy điện hạt nhân hiện nay lấy năng lượng từ",
  chon: [["phản ứng phân hạch có kiểm soát."], ["phản ứng phân hạch không kiểm soát.", "Đó là trường hợp bom nguyên tử."], ["phản ứng tổng hợp hạt nhân (nhiệt hạch).", "Chưa có nhà máy điện nào dùng phản ứng tổng hợp hạt nhân vận hành thương mại."], ["phản ứng đốt cháy uranium trong oxygen.", "Năng lượng đến từ biến đổi hạt nhân, không phải phản ứng cháy."]],
  giai: "Trong lò phản ứng, các thanh điều khiển hấp thụ bớt neutron để giữ phản ứng dây chuyền ổn định."})},
{id: "bn14", bai: 24, muc: 1, dang: "chon", tao: () => ({
  de: "Để giảm liều chiếu khi phải làm việc gần nguồn phóng xạ, cách làm nào sau đây <b>sai</b>?",
  chon: [["Đứng gần nguồn hơn để làm cho nhanh."], ["Rút ngắn thời gian ở gần nguồn.", "Đây là cách làm đúng: thời gian càng ngắn, liều chiếu càng nhỏ."], ["Dùng tấm chì che chắn giữa người và nguồn.", "Đây là cách làm đúng: chì hấp thụ tốt tia phóng xạ."], ["Dùng dụng cụ gắp dài để thao tác từ xa.", "Đây là cách làm đúng: càng xa nguồn, liều chiếu càng nhỏ."]],
  giai: "Ba nguyên tắc an toàn: giảm thời gian tiếp xúc, tăng khoảng cách tới nguồn và dùng vật che chắn."})},

/* ───────── THÔNG HIỂU ───────── */
{id: "bh01", bai: 21, muc: 2, dang: "chon", tao: r => {
  const [A1, X1, A2, X2, k] = r.p([[27, "Al", 216, "Po", 2], [8, "Li", 216, "Po", 3], [27, "Mg", 64, "Cu", 4 / 3], [16, "O", 128, "Te", 2], [4, "He", 108, "Ag", 3], [4, "He", 32, "S", 2]].filter(x => x[4] % 1 === 0));
  return {p: {A1, A2}, de: `Bán kính hạt nhân tính gần đúng theo công thức R = ${mu("1,2", "−15")}.A<sup>1/3</sup> (m). Bán kính hạt nhân <sup>${A2}</sup>${X2} (A = ${A2}) lớn gấp mấy lần bán kính hạt nhân <sup>${A1}</sup>${X1} (A = ${A1})?`,
    chon: [[`${k} lần.`], [`${k ** 3} lần.`, "Đó là tỉ số hai số khối. Phải lấy căn bậc ba."], [`${k ** 2} lần.`, "Số mũ là 1/3, không phải 2/3."], [`${so(k ** 1.5, 1)} lần.`, "Em lấy căn bậc hai. Phải lấy căn bậc ba."]],
    giai: `Tỉ số số khối: ${A2} : ${A1} = ${k ** 3}. Tỉ số bán kính là căn bậc ba của ${k ** 3}, bằng ${k}.`}; }},
{id: "bh02", bai: 22, muc: 2, dang: "chon", tao: r => {
  const L = {n: [1, 0, "n"], p: [1, 1, "p"], a: [4, 2, "He"], d: [2, 1, "H"], b: [0, -1, "e"]}, v = k => hn(L[k][0], so(L[k][1]), L[k][2]);
  const T = {n: "neutron", p: "proton", a: "hạt α", d: "deuteri", b: "electron"};
  const [t, x, ds] = r.p([
    [`${v("a")} + ${hn(27, 13, "Al")} → ${hn(30, 15, "P")} + X`, "n", [[31, 15], [30, 15]]], [`${v("a")} + ${hn(14, 7, "N")} → ${hn(17, 8, "O")} + X`, "p", [[18, 9], [17, 8]]],
    [`${v("p")} + ${hn(9, 4, "Be")} → ${hn(6, 3, "Li")} + X`, "a", [[10, 5], [6, 3]]], [`${v("d")} + ${hn(3, 1, "H")} → ${v("a")} + X`, "n", [[5, 2], [4, 2]]],
    [`${v("n")} + ${hn(6, 3, "Li")} → ${hn(3, 1, "H")} + X`, "a", [[7, 3], [3, 1]]], [`${hn(14, 6, "C")} → ${hn(14, 7, "N")} + X`, "b", [[14, 6], [14, 7]]]]);
  const kt = Object.keys(L).filter(k => k !== x && !(x === "n" && k === "b")).slice(0, 3);
  return {p: {x, ds}, de: `Cho phản ứng hạt nhân: ${t}. Hạt X là`,
    chon: [[`${T[x]}.`], ...kt.map(k => [`${T[k]}.`, `Hạt này có A = ${L[k][0]}, Z = ${so(L[k][1])}, không thoả mãn bảo toàn số khối và điện tích.`])],
    giai: `Bảo toàn số khối: A = ${ds[0][0]} − ${ds[1][0]} = ${L[x][0]}.<br>Bảo toàn điện tích: Z = ${ds[0][1]} − ${ds[1][1]} = ${so(L[x][1])}. X là ${T[x]}.`}; }},
{id: "bh03", bai: 22, muc: 2, dang: "chon", tao: r => {
  const D = r.x([[4, "He", 28.3], [16, "O", 127.6], [56, "Fe", 492.3], [235, "U", 1783.8], [7, "Li", 39.2], [12, "C", 92.2]]).slice(0, 4), e = D.map(x => x[2] / x[0]), nhat = r.b(), i = e.indexOf(nhat ? Math.max(...e) : Math.min(...e)), T = x => `<sup>${x[0]}</sup>${x[1]}.`;
  return {p: {D, nhat}, de: `Dựa vào bảng, hạt nhân nào <b>${nhat ? "bền vững nhất" : "kém bền vững nhất"}</b>?`,
    hinh: bang(["Hạt nhân", "Năng lượng liên kết (MeV)"], D.map(x => [`<sup>${x[0]}</sup>${x[1]}`, so(x[2])])),
    chon: [[T(D[i])], ...D.filter((_, j) => j !== i).map(x => [T(x), `Năng lượng liên kết riêng: ${so(x[2])} : ${x[0]} ≈ ${so(x[2] / x[0], 2)} MeV/nucleon, không phải giá trị ${nhat ? "lớn" : "nhỏ"} nhất.`])],
    giai: `Chia năng lượng liên kết cho số khối A. <sup>${D[i][0]}</sup>${D[i][1]} có ${so(D[i][2])} : ${D[i][0]} ≈ ${so(e[i], 2)} MeV/nucleon, ${nhat ? "lớn" : "nhỏ"} nhất trong bốn hạt nhân.`}; }},
{id: "bh04", bai: 23, muc: 2, dang: "chon", tao: r => {
  const [t, A, Z, X, a, z] = r.p([["α", 210, 84, "Po", -4, -2], ["α", 226, 88, "Ra", -4, -2], ["β<sup>−</sup>", 14, 6, "C", 0, 1], ["β<sup>−</sup>", 60, 27, "Co", 0, 1], ["β<sup>−</sup>", 131, 53, "I", 0, 1], ["β<sup>+</sup>", 18, 9, "F", 0, -1], ["β<sup>+</sup>", 22, 11, "Na", 0, -1]]), f = (p, n) => `${p} proton và ${n} neutron.`, A2 = A + a, Z2 = Z + z;
  const c = [f(Z2, A2 - Z2), f(Z - z, A2 - Z + z), f(Z, A - Z), f(Z2, A - Z)];
  return {p: {A, Z, a, z}, de: `Hạt nhân ${hn(A, Z, X)} phóng xạ ${t}. Hạt nhân con có`,
    chon: [[c[0]], [c[1], "Em nhầm chiều thay đổi của số proton."], [c[2], "Đó là số proton và neutron của hạt nhân mẹ."], [c[3], "Em quên tính sự thay đổi của số neutron."]],
    giai: `${t === "α" ? "Phóng xạ α làm A giảm 4, Z giảm 2" : z > 0 ? "Phóng xạ β<sup>−</sup> giữ nguyên A, Z tăng 1" : "Phóng xạ β<sup>+</sup> giữ nguyên A, Z giảm 1"}.<br>Hạt nhân con có A = ${A2}, Z = ${Z2}, số neutron ${A2} − ${Z2} = ${A2 - Z2}.`}; }},
{id: "bh05", bai: 23, muc: 2, dang: "chon", tao: r => {
  const n = r.p([2, 3, 4]), con = r.b(), P = 2 ** n, T = r.p([8, 15, 30]);
  return {p: {n, con, T}, de: `Chất phóng xạ X có chu kì bán rã ${T} ngày. Sau ${n * T} ngày, tỉ lệ số hạt nhân X <b>${con ? "còn lại" : "đã phân rã"}</b> so với ban đầu là`,
    chon: [[con ? `1/${P}.` : `${P - 1}/${P}.`], [con ? `${P - 1}/${P}.` : `1/${P}.`, con ? "Đó là phần đã phân rã." : "Đó là phần còn lại."], [`1/${2 * n === P ? 2 * n + 2 : 2 * n}.`, "Số hạt nhân giảm một nửa sau mỗi chu kì, không giảm đều theo thời gian."], [`1/${2 * P}.`, "Em tính thừa một chu kì."]],
    giai: `${n * T} ngày = ${n} chu kì. Còn lại (1/2)<sup>${n}</sup> = 1/${P}${con ? "" : `, đã phân rã ${P - 1}/${P}`}.`}; }},
{id: "bh06", bai: 23, muc: 2, dang: "chon", tao: () => ({
  de: "Sắp xếp các tia phóng xạ theo khả năng đâm xuyên <b>tăng dần</b>:",
  chon: [["α, β, γ."], ["γ, β, α.", "Đây là thứ tự giảm dần."], ["α, γ, β.", "Tia γ đâm xuyên mạnh hơn tia β."], ["β, α, γ.", "Tia α bị một tờ giấy chặn lại, yếu hơn tia β."]],
  giai: "Tờ giấy chặn được tia α, tấm nhôm dày vài milimét chặn được tia β, còn tia γ cần lớp chì dày để giảm bớt."})},
{id: "bh07", bai: 22, muc: 2, dang: "chon", tao: () => ({
  de: "Phản ứng tổng hợp hạt nhân (nhiệt hạch) chỉ xảy ra ở nhiệt độ rất cao vì các hạt nhân cần",
  chon: [["có động năng đủ lớn để thắng lực đẩy tĩnh điện và lại gần nhau."], ["nở to ra để dễ va chạm với nhau.", "Kích thước hạt nhân không tăng theo nhiệt độ."], ["mất hết điện tích dương trước khi kết hợp.", "Điện tích hạt nhân không mất đi, tổng điện tích được bảo toàn."], ["được cung cấp thêm neutron từ bên ngoài.", "Đó là điều kiện để gây phản ứng phân hạch."]],
  giai: "Các hạt nhân đều mang điện dương nên đẩy nhau. Chúng phải tới rất gần nhau thì lực hạt nhân mới kéo chúng lại."})},
{id: "bh08", bai: 23, muc: 2, dang: "chon", tao: r => {
  const T = r.p([2, 4, 5, 6, 8]), N = r.p([8, 16]);
  return {p: {T}, de: "Đồ thị biểu diễn số hạt nhân còn lại của một mẫu chất phóng xạ theo thời gian. Chu kì bán rã của chất này là",
    hinh: doThi({duong: [{p: cong(t => N * 2 ** (-t / T), 0, 4 * T, 70)}], diem: [[2 * T, N / 4]], giong: [[2 * T, N / 4]], xm: 4 * T, y0: 0, y1: N * 1.12, xl: "t (ngày)", yl: "N (10¹⁸ hạt)", xt: [0, T, 2 * T, 3 * T, 4 * T], yt: [N / 4, N / 2, N]}),
    chon: [[`${T} ngày.`], [`${2 * T} ngày.`, "Lúc này chỉ còn 1/4 số hạt nhân, tức là đã qua hai chu kì."], [`${4 * T} ngày.`, "Đó là toàn bộ thời gian trên đồ thị."], [`${so(T / 2)} ngày.`, "Lúc này số hạt nhân còn lại nhiều hơn một nửa."]],
    giai: `Ban đầu N = ${N}. Số hạt nhân còn một nửa, tức ${N / 2}, tại t = ${T} ngày.`}; }},
{id: "bh09", bai: 24, muc: 2, dang: "chon", tao: () => ({
  de: "Trong y học hạt nhân, người ta tiêm dược chất phóng xạ vào cơ thể để chụp ảnh. Nên chọn đồng vị có",
  chon: [["chu kì bán rã ngắn, cỡ vài giờ."], ["chu kì bán rã rất dài, cỡ nghìn năm.", "Chất phóng xạ sẽ tồn tại lâu trong cơ thể, gây hại kéo dài."], ["chỉ phát ra tia α.", "Tia α không ra được khỏi cơ thể nên máy không ghi được, lại gây hại mạnh cho tế bào gần đó."], ["độ phóng xạ không đổi theo thời gian.", "Độ phóng xạ của mọi chất phóng xạ đều giảm theo thời gian."]],
  giai: "Chu kì bán rã đủ dài để kịp chụp ảnh nhưng đủ ngắn để độ phóng xạ trong cơ thể giảm nhanh sau đó. Ví dụ technetium-99m có chu kì khoảng 6 giờ."})},
{id: "bh10", bai: 21, muc: 2, dang: "chon", tao: r => {
  const [A, Z, X, B, Y, W] = r.p([[14, 6, "C", 14, 7, "N"], [40, 18, "Ar", 40, 20, "Ca"], [3, 1, "H", 3, 2, "He"], [40, 19, "K", 40, 18, "Ar"]]);
  return {p: {A, Z, B, Y}, de: `So sánh hai hạt nhân ${hn(A, Z, X)} và ${hn(B, Y, W)}. Phát biểu nào đúng?`,
    chon: [["Hai hạt nhân có cùng số nucleon."], ["Hai hạt nhân là đồng vị của nhau.", "Đồng vị phải có cùng số proton."], ["Hai hạt nhân có cùng số neutron.", `Số neutron lần lượt là ${A - Z} và ${B - Y}.`], ["Hai hạt nhân có cùng điện tích.", `Điện tích lần lượt là +${Z}e và +${Y}e.`]],
    giai: `Cả hai có số khối A = ${A}, tức cùng số nucleon. Số proton khác nhau (${Z} và ${Y}) nên không phải đồng vị.`}; }},
{id: "bh11", bai: 21, muc: 2, dang: "ds", tao: r => {
  const [A, Z, X, t] = r.p([[60, 27, "Co", "cobalt"], [131, 53, "I", "iodine"], [23, 11, "Na", "sodium"], [40, 19, "K", "potassium"]]);
  return {p: {A, Z}, de: `Xét nguyên tử trung hoà có hạt nhân ${hn(A, Z, X)} (${t}).`,
    y: [[`Hạt nhân có ${A} nucleon.`, true, `Số khối A = ${A} là tổng số proton và neutron.`],
      [`Điện tích của hạt nhân là +${Z}e.`, true, `Hạt nhân có ${Z} proton, mỗi proton mang điện tích +e.`],
      [`Lớp vỏ nguyên tử có ${Z} electron.`, true, "Nguyên tử trung hoà có số electron bằng số proton."],
      [`Hạt nhân có ${A} neutron.`, false, `Số neutron là ${A} − ${Z} = ${A - Z}.`],
      [`Đồng vị khác của ${t} có số proton khác ${Z}.`, false, "Các đồng vị của cùng một nguyên tố có cùng số proton."],
      ["Khối lượng của nguyên tử tập trung chủ yếu ở lớp vỏ electron.", false, "Khối lượng nguyên tử tập trung gần như toàn bộ ở hạt nhân."]]}; }},
{id: "bh12", bai: 22, muc: 2, dang: "ds", tao: () => ({
  de: `Hạt nhân ${hn(235, 92, "U")} hấp thụ một neutron chậm rồi vỡ thành hai mảnh ${hn(95, 39, "Y")}, ${hn(138, 53, "I")} và một số neutron.`,
  y: [["Đây là phản ứng phân hạch.", true, "Một hạt nhân nặng vỡ thành hai hạt nhân có số khối trung bình."],
    ["Phản ứng giải phóng 3 neutron.", true, "Bảo toàn số khối: 235 + 1 = 95 + 138 + 3."],
    ["Các neutron sinh ra có thể gây ra các phân hạch tiếp theo.", true, "Đó là cơ sở của phản ứng dây chuyền."],
    ["Tổng khối lượng các hạt sau phản ứng lớn hơn trước phản ứng.", false, "Phản ứng toả năng lượng nên tổng khối lượng sau phản ứng nhỏ hơn."],
    ["Năng lượng liên kết riêng của hai mảnh vỡ nhỏ hơn của uranium.", false, "Hai mảnh vỡ bền vững hơn nên có năng lượng liên kết riêng lớn hơn."],
    ["Phản ứng này cần nhiệt độ hàng trăm triệu độ mới xảy ra.", false, "Đó là điều kiện của phản ứng tổng hợp hạt nhân. Phân hạch này chỉ cần neutron chậm."]]})},
{id: "bh13", bai: 23, muc: 2, dang: "ds", tao: () => ({
  de: "Xét các tia phóng xạ α, β<sup>−</sup>, γ đi vào vùng có điện trường đều.",
  y: [["Tia γ không bị lệch.", true, "Tia γ là sóng điện từ, không mang điện."],
    ["Tia α và tia β<sup>−</sup> lệch về hai phía ngược nhau.", true, "Tia α mang điện dương, tia β<sup>−</sup> mang điện âm."],
    ["Tia α lệch theo chiều của đường sức điện.", true, "Hạt α mang điện tích +2e nên chịu lực điện cùng chiều với cường độ điện trường."],
    ["Tia γ bị lệch nhiều nhất vì có năng lượng lớn.", false, "Tia γ không mang điện nên không chịu lực điện."],
    ["Tia β<sup>−</sup> là dòng electron bật ra từ lớp vỏ nguyên tử.", false, "Electron này sinh ra trong hạt nhân khi một neutron biến thành proton."],
    ["Tia α đi xa được hàng trăm mét trong không khí.", false, "Tia α chỉ đi được vài xentimét trong không khí."]]})},
{id: "bh14", bai: 23, muc: 2, dang: "ds", tao: r => {
  const T = r.p([3, 6, 8]), H = r.p([800, 1600, 960]);
  return {p: {T, H}, de: "Học sinh theo dõi độ phóng xạ của một mẫu chất theo thời gian và ghi vào bảng.",
    hinh: bang(["t (giờ)", ...[0, 1, 2, 3].map(i => String(i * T))], [["H (Bq)", ...[0, 1, 2, 3].map(i => so(H / 2 ** i))]]),
    y: [[`Chu kì bán rã của chất này là ${T} giờ.`, true, `Cứ sau ${T} giờ, độ phóng xạ giảm còn một nửa.`],
      [`Sau ${4 * T} giờ, độ phóng xạ còn ${so(H / 16)} Bq.`, true, `${4 * T} giờ là 4 chu kì: ${H} : 16 = ${so(H / 16)} Bq.`],
      [`Sau ${2 * T} giờ, 75% số hạt nhân ban đầu đã phân rã.`, true, "Còn lại 1/4 = 25%, nên đã phân rã 75%."],
      [`Sau ${2 * T} giờ, toàn bộ mẫu đã phân rã hết.`, false, `Sau ${2 * T} giờ vẫn còn 1/4 số hạt nhân.`],
      ["Nếu làm lạnh mẫu xuống −50 °C thì độ phóng xạ giảm chậm hơn.", false, "Chu kì bán rã không phụ thuộc nhiệt độ."],
      [`Mỗi giờ, độ phóng xạ giảm đều ${so(H / 2 / T, 0)} Bq.`, false, `Độ phóng xạ giảm nhanh lúc đầu, chậm dần về sau. ${T} giờ đầu giảm ${H / 2} Bq, ${T} giờ sau chỉ giảm ${H / 4} Bq.`]]}; }},
{id: "bh15", bai: 24, muc: 2, dang: "ds", tao: () => ({
  de: "Xét các ứng dụng của công nghệ hạt nhân và an toàn phóng xạ.",
  y: [["Đo lượng carbon-14 còn lại giúp ước tính tuổi của mẫu gỗ cổ.", true, "Khi cây chết, lượng <sup>14</sup>C giảm dần theo quy luật phóng xạ đã biết."],
    ["Chiếu xạ bằng tia γ có thể diệt vi khuẩn, giúp bảo quản thực phẩm lâu hơn.", true, "Tia γ phá huỷ tế bào vi khuẩn."],
    ["Nhà máy điện hạt nhân khi vận hành hầu như không thải khí CO<sub>2</sub>.", true, "Năng lượng đến từ phân hạch, không phải đốt nhiên liệu hoá thạch."],
    ["Thực phẩm chiếu xạ bằng tia γ đúng quy định sẽ trở thành nguồn phóng xạ.", false, "Tia γ đi qua thực phẩm, không để lại chất phóng xạ trong đó."],
    ["Chất thải của lò phản ứng hạt nhân hết phóng xạ sau vài ngày.", false, "Một số sản phẩm có chu kì bán rã rất dài, phải cất giữ an toàn hàng trăm năm hoặc lâu hơn."],
    ["Thanh điều khiển trong lò phản ứng dùng để phát thêm neutron.", false, "Thanh điều khiển hấp thụ bớt neutron để khống chế phản ứng."]]})},

/* ───────── VẬN DỤNG: trả lời ngắn ───────── */
{id: "bv01", bai: 21, muc: 3, dang: "ngan", tao: r => {
  const [A, Z, X] = r.p([[60, 27, "Co"], [23, 11, "Na"], [27, 13, "Al"], [56, 26, "Fe"], [40, 20, "Ca"]]), k = r.p([.1, .2, .25, .5]), m = A * k, dap = k * 6.02 * (A - Z);
  return {p: {A, Z, m}, de: `Mẫu chất chứa ${so(m)} g ${hn(A, Z, X)}. Lấy khối lượng mol bằng ${A} g/mol, ${NAV}. Số neutron có trong mẫu là x.10<sup>23</sup>. Tìm x.`,
    dap, sole: 1, dv: "", giai: `Số hạt nhân: ${so(m)} : ${A} × ${mu("6,02", 23)} = ${so(k * 6.02)}.10<sup>23</sup>.<br>Mỗi hạt nhân có ${A} − ${Z} = ${A - Z} neutron.<br>x = ${so(k * 6.02)} × ${A - Z} ≈ ${so(dap, 1)}.`}; }},
{id: "bv02", bai: 22, muc: 3, dang: "ngan", tao: r => {
  const [A, Z, X, m] = r.p([[4, 2, "He", 4.0015], [7, 3, "Li", 7.0144], [12, 6, "C", 11.9967], [16, 8, "O", 15.9905], [56, 26, "Fe", 55.9207]]), d = Z * 1.0073 + (A - Z) * 1.0087 - m, dap = d * 931.5 / A;
  return {p: {A, Z, m}, de: `Hạt nhân ${hn(A, Z, X)} có khối lượng ${so(m)} amu. Cho ${mpn}, ${UC}. Năng lượng liên kết riêng của hạt nhân này là bao nhiêu MeV/nucleon?`,
    dap, sole: 2, dv: "MeV", giai: `Độ hụt khối: Δm = ${Z} × 1,0073 + ${A - Z} × 1,0087 − ${so(m)} = ${so(d)} (amu).<br>Năng lượng liên kết: ${so(d)} × 931,5 ≈ ${so(d * 931.5, 2)} MeV.<br>Chia cho ${A} nucleon ≈ ${so(dap, 2)} MeV/nucleon.`}; }},
{id: "bv03", bai: 22, muc: 3, dang: "ngan", tao: r => {
  const he = hn(4, 2, "He"), d = hn(2, 1, "H"), n = hn(1, 0, "n"), p = hn(1, 1, "p");
  const [pt, kl, m1, m2] = r.p([
    [`${d} + ${hn(3, 1, "H")} → ${he} + ${n}`, [[`<sup>2</sup>H`, 2.0136], ["<sup>3</sup>H", 3.0155], ["<sup>4</sup>He", 4.0015], ["neutron", 1.0087]], 5.0291, 5.0102],
    [`${d} + ${hn(6, 3, "Li")} → ${he} + ${he}`, [["<sup>2</sup>H", 2.0136], ["<sup>6</sup>Li", 6.0135], ["<sup>4</sup>He", 4.0015]], 8.0271, 8.003],
    [`${p} + ${hn(7, 3, "Li")} → ${he} + ${he}`, [["proton", 1.0073], ["<sup>7</sup>Li", 7.0144], ["<sup>4</sup>He", 4.0015]], 8.0217, 8.003],
    [`${d} + ${d} → ${hn(3, 2, "He")} + ${n}`, [["<sup>2</sup>H", 2.0136], ["<sup>3</sup>He", 3.0149], ["neutron", 1.0087]], 4.0272, 4.0236]]), D = m1 - m2, dap = D * 931.5;
  return {p: {m1, m2, kl: kl.map(x => x[1])}, de: `Cho phản ứng ${pt}. Khối lượng các hạt: ${kl.map(([a, b]) => `${a}: ${so(b)} amu`).join("; ")}. Lấy ${UC}. Phản ứng toả năng lượng bao nhiêu MeV?`,
    dap, sole: 1, dv: "MeV", giai: `Tổng khối lượng trước: ${so(m1)} amu, sau: ${so(m2)} amu.<br>Q = (${so(m1)} − ${so(m2)}) × 931,5 = ${so(D)} × 931,5 ≈ ${so(dap, 1)} MeV.`}; }},
{id: "bv04", bai: 23, muc: 3, dang: "ngan", tao: r => {
  const [X, T, t, dv] = r.p([["iodine-131", 8, 20, "ngày"], ["iodine-131", 8, 12, "ngày"], ["phosphorus-32", 14.3, 30, "ngày"], ["polonium-210", 138, 100, "ngày"], ["polonium-210", 138, 200, "ngày"], ["cobalt-60", 5.27, 8, "năm"], ["cobalt-60", 5.27, 3, "năm"]]), m = r.p([20, 40, 50]), dap = m * 2 ** (-t / T);
  return {p: {T, t, m}, de: `Một mẫu ban đầu chứa ${m} g ${X} nguyên chất, chu kì bán rã ${so(T)} ${dv}. Sau ${t} ${dv}, khối lượng ${X} còn lại là bao nhiêu gam?`,
    dap, sole: 1, dv: "g", giai: `m = m<sub>0</sub>.2<sup>−t/T</sup> = ${m} × 2<sup>−${t}/${so(T)}</sup> ≈ ${so(dap, 1)} g.`}; }},
{id: "bv05", bai: 23, muc: 3, dang: "ngan", tao: r => {
  const [X, A, T] = r.p([["polonium-210", 210, 138], ["iodine-131", 131, 8], ["phosphorus-32", 32, 14.3], ["radon-222", 222, 3.82]]), k = r.p([1, 2, 3, 5]), H = Math.log(2) / (T * 86400) * k * 1e-6 / A * 6.02e23, e = Math.floor(Math.log10(H)), dap = H / 10 ** e;
  return {p: {A, T, k, e}, de: `Một mẫu chứa ${k} μg ${X} nguyên chất, khối lượng mol ${A} g/mol, chu kì bán rã ${so(T)} ngày. Lấy ${NAV}, 1 ngày = 86400 s. Độ phóng xạ của mẫu là x.10<sup>${e}</sup> Bq. Tìm x.`,
    dap, sole: 1, dv: "", giai: `Số hạt nhân: N = ${mu(k, "−6")} : ${A} × ${mu("6,02", 23)}.<br>Hằng số phóng xạ: λ = ln2 : (${so(T)} × 86400).<br>H = λN ≈ ${so(dap, 1)}.10<sup>${e}</sup> Bq.`}; }},
{id: "bv06", bai: 24, muc: 3, dang: "ngan", tao: r => {
  const k = r.p([30, 40, 60, 70, 80, 85]), dap = 5.73 * Math.log2(100 / k);
  return {p: {k}, de: `Một mẫu gỗ cổ có độ phóng xạ của carbon-14 bằng ${k}% độ phóng xạ của mẫu gỗ cùng loại, cùng khối lượng vừa mới chặt. Chu kì bán rã của carbon-14 là 5730 năm. Tuổi của mẫu gỗ cổ là bao nhiêu <b>nghìn năm</b>?`,
    dap, sole: 1, dv: "nghìn năm", giai: `2<sup>−t/T</sup> = ${so(k / 100)} nên t = T.log<sub>2</sub>(1/${so(k / 100)}) = 5730 × ${so(Math.log2(100 / k), 3)} ≈ ${so(dap * 1000, 0)} năm, tức ${so(dap, 1)} nghìn năm.`}; }},
{id: "bv07", bai: 22, muc: 3, dang: "ngan", tao: r => {
  const m = r.p([1, 1.5, 2, 3, 4, 5]), dap = m / 235 * 6.02e23 * 200 * 1.6e-13 / 1e10;
  return {p: {m}, de: `Mỗi hạt nhân uranium-235 phân hạch toả trung bình 200 MeV. Lấy khối lượng mol 235 g/mol, ${NAV}, 1 MeV = ${mu("1,6", "−13")} J. Khi ${so(m)} g uranium-235 phân hạch hết, năng lượng toả ra là x.10<sup>10</sup> J. Tìm x.`,
    dap, sole: 1, dv: "", giai: `Số hạt nhân: ${so(m)} : 235 × ${mu("6,02", 23)}.<br>Mỗi hạt nhân toả 200 × ${mu("1,6", "−13")} = ${mu("3,2", "−11")} J.<br>Tổng năng lượng ≈ ${so(dap, 1)}.10<sup>10</sup> J.`}; }},
{id: "bv08", bai: 24, muc: 3, dang: "ngan", tao: r => {
  const P = r.p([500, 600, 1000, 1200]), H = r.p([30, 32, 35, 36]), dap = P * 1e6 * 86400 / (H / 100) / 8.2e13;
  return {p: {P, H}, de: `Nhà máy điện hạt nhân có công suất phát điện ${P} MW, hiệu suất ${H}%. Mỗi kilôgam uranium-235 phân hạch hết toả ${mu("8,2", 13)} J. Mỗi ngày (86400 s), nhà máy tiêu thụ bao nhiêu kilôgam uranium-235?`,
    dap, sole: 2, dv: "kg", giai: `Điện năng mỗi ngày: ${mu(P, 6)} × 86400 = ${mu(so(P * .00864), 13)} J.<br>Năng lượng phân hạch cần: ${mu(so(P * .00864), 13)} : ${so(H / 100)} ≈ ${mu(so(P * .864 / H, 1), 13)} J.<br>m ≈ ${so(P * .864 / H, 1)} : 8,2 ≈ ${so(dap, 2)} kg.`}; }},
{id: "bv09", bai: 23, muc: 3, dang: "ngan", tao: r => {
  const n = r.p([2, 3, 4, 5]), T = r.p([1.5, 2.5, 6, 8, 14]), H = r.p([320, 640, 960]);
  return {p: {n, T, H}, de: `Độ phóng xạ của một mẫu giảm từ ${H} Bq xuống ${so(H / 2 ** n)} Bq trong ${so(n * T)} giờ. Chu kì bán rã của chất phóng xạ là bao nhiêu giờ?`,
    dap: T, sole: 1, dv: "giờ", giai: `${H} : ${so(H / 2 ** n)} = ${2 ** n} = 2<sup>${n}</sup>, tức là đã qua ${n} chu kì.<br>T = ${so(n * T)} : ${n} = ${so(T)} giờ.`}; }},

/* ───────── VẬN DỤNG: đúng/sai ───────── */
{id: "bv10", bai: 22, muc: 3, dang: "ds", tao: () => ({
  de: `Xét phản ứng ${hn(2, 1, "H")} + ${hn(3, 1, "H")} → ${hn(4, 2, "He")} + X. Năng lượng liên kết của <sup>2</sup>H, <sup>3</sup>H, <sup>4</sup>He lần lượt là 2,22 MeV; 8,48 MeV; 28,30 MeV.`,
  y: [["Hạt X là neutron.", true, "A = 2 + 3 − 4 = 1, Z = 1 + 1 − 2 = 0."],
    ["Phản ứng toả năng lượng 17,6 MeV.", true, "28,30 − (2,22 + 8,48) = 17,60 MeV."],
    ["Trong ba hạt nhân trên, <sup>4</sup>He bền vững nhất.", true, "Năng lượng liên kết riêng: 1,11; 2,83; 7,08 MeV/nucleon."],
    ["Đây là phản ứng phân hạch.", false, "Hai hạt nhân nhẹ kết hợp lại nên đây là phản ứng tổng hợp hạt nhân."],
    ["Tổng năng lượng liên kết trước phản ứng lớn hơn sau phản ứng.", false, "Trước là 10,70 MeV, sau là 28,30 MeV."],
    ["Nhà máy điện hạt nhân hiện nay dùng phản ứng này để phát điện.", false, "Các nhà máy hiện nay dùng phân hạch uranium hoặc plutonium."]]})},
{id: "bv11", bai: 23, muc: 3, dang: "ds", tao: r => {
  const H = r.p([400, 800, 1600]);
  return {p: {H}, de: `Bệnh nhân điều trị tuyến giáp uống dược chất chứa ${hn(131, 53, "I")} có độ phóng xạ ban đầu ${H} MBq. Đồng vị này phóng xạ β<sup>−</sup>, chu kì bán rã 8 ngày. Bỏ qua phần thải ra ngoài cơ thể.`,
    y: [["Hạt nhân con có 54 proton.", true, "Phóng xạ β<sup>−</sup> làm Z tăng 1: 53 + 1 = 54."],
      [`Sau 24 ngày, độ phóng xạ còn ${H / 8} MBq.`, true, `24 ngày là 3 chu kì: ${H} : 8 = ${H / 8} MBq.`],
      ["Sau 16 ngày, 75% số hạt nhân iodine-131 ban đầu đã phân rã.", true, "16 ngày là 2 chu kì, còn lại 25%."],
      ["Hạt nhân con có 130 nucleon.", false, "Phóng xạ β<sup>−</sup> không làm đổi số khối, vẫn là 131."],
      ["Sau 16 ngày, không còn iodine-131 trong cơ thể.", false, "Vẫn còn 1/4 số hạt nhân ban đầu."],
      [`Để độ phóng xạ còn ${H / 16} MBq cần 128 ngày.`, false, "Giảm 16 lần cần 4 chu kì, tức 32 ngày."]]}; }},
{id: "bv12", bai: 23, muc: 3, dang: "ds", tao: r => {
  const T = r.p([2, 3, 5]), N = 16;
  return {p: {T}, de: "Đồ thị biểu diễn số hạt nhân còn lại của một mẫu phóng xạ nguyên chất theo thời gian. Mỗi hạt nhân mẹ phân rã tạo thành một hạt nhân con bền.",
    hinh: doThi({duong: [{p: cong(t => N * 2 ** (-t / T), 0, 4 * T, 70)}], diem: [[T, 8], [3 * T, 2]], giong: [[T, 8], [3 * T, 2]], xm: 4 * T, y0: 0, y1: 18, xl: "t (giờ)", yl: "N (10²⁰ hạt)", xt: [0, T, 2 * T, 3 * T, 4 * T], yt: [2, 8, 16]}),
    y: [[`Chu kì bán rã của chất phóng xạ là ${T} giờ.`, true, `Số hạt nhân giảm từ 16 xuống 8 (.10<sup>20</sup>) sau ${T} giờ.`],
      [`Tại t = ${3 * T} giờ, số hạt nhân con gấp 7 lần số hạt nhân mẹ.`, true, "Còn 2 phần mẹ, đã tạo ra 16 − 2 = 14 phần con. 14 : 2 = 7."],
      [`Tại t = ${2 * T} giờ, số hạt nhân mẹ còn ${mu(4, 20)}.`, true, "Sau 2 chu kì còn 1/4 của 16.10<sup>20</sup>."],
      [`Tới t = ${4 * T} giờ, số hạt nhân đã phân rã là ${mu(1, 20)}.`, false, `Còn lại ${mu(1, 20)} hạt, số đã phân rã là ${mu(15, 20)}.`],
      [`Trong khoảng từ ${T} giờ đến ${2 * T} giờ có ${mu(8, 20)} hạt nhân phân rã.`, false, `Từ 8 xuống 4 (.10<sup>20</sup>), tức có ${mu(4, 20)} hạt nhân phân rã.`],
      ["Độ phóng xạ của mẫu không đổi trong suốt thời gian này.", false, "Độ phóng xạ H = λN giảm cùng với N."]]}; }},
{id: "bv13", bai: 24, muc: 3, dang: "ds", tao: r => {
  const P = r.p([900, 1200, 1500]), H = r.p([30, 40]), Q = P / (H / 100);
  return {p: {P, H}, de: `Một lò phản ứng phân hạch của nhà máy điện có công suất phát điện ${P} MW, hiệu suất ${H}%. Mỗi phân hạch toả ${mu("3,2", "−11")} J.`,
    y: [[`Công suất nhiệt của lò là ${so(Q)} MW.`, true, `${P} : ${so(H / 100)} = ${so(Q)} MW.`],
      [`Mỗi giây có khoảng ${mu(so(Q / 32, 0), 18)} phân hạch.`, true, `${mu(so(Q), 6)} : ${mu("3,2", "−11")} ≈ ${mu(so(Q / 32, 0), 18)} phân hạch mỗi giây.`],
      ["Khi lò chạy ổn định, trung bình mỗi phân hạch có đúng một neutron gây ra phân hạch tiếp theo.", true, "Số phân hạch mỗi giây khi đó không đổi."],
      [`Phần năng lượng thải ra môi trường chiếm ${H}% công suất nhiệt của lò.`, false, `Phần thải ra là 100% − ${H}% = ${100 - H}%.`],
      ["Hạ thêm thanh điều khiển vào lò thì công suất của lò tăng.", false, "Thanh điều khiển hấp thụ neutron nên công suất giảm."],
      ["Nước chảy qua lò chỉ có tác dụng dập tắt phản ứng.", false, "Nước tải nhiệt ra khỏi lò để tạo hơi quay tuabin, và ở nhiều lò còn làm chậm neutron."]]}; }},
{id: "bv14", bai: 22, muc: 3, dang: "ds", tao: () => ({
  de: `Hạt nhân ${hn(4, 2, "He")} có khối lượng 4,0015 amu, hạt nhân ${hn(12, 6, "C")} có khối lượng 11,9967 amu. Cho ${mpn}, ${UC}.`,
  y: [["Độ hụt khối của <sup>4</sup>He là 0,0305 amu.", true, "2 × 1,0073 + 2 × 1,0087 − 4,0015 = 0,0305 (amu)."],
    ["Năng lượng liên kết của <sup>4</sup>He khoảng 28,4 MeV.", true, "0,0305 × 931,5 ≈ 28,4 MeV."],
    ["Ba hạt nhân <sup>4</sup>He kết hợp thành một hạt nhân <sup>12</sup>C thì toả năng lượng.", true, "3 × 4,0015 = 12,0045 lớn hơn 11,9967 nên phản ứng toả năng lượng."],
    ["Khối lượng hạt nhân <sup>4</sup>He lớn hơn tổng khối lượng của 2 proton và 2 neutron riêng lẻ.", false, "Khối lượng hạt nhân luôn nhỏ hơn tổng khối lượng các nucleon riêng lẻ."],
    ["Hạt nhân <sup>4</sup>He bền vững hơn hạt nhân <sup>12</sup>C.", false, "Năng lượng liên kết riêng của <sup>4</sup>He khoảng 7,1 MeV, của <sup>12</sup>C khoảng 7,7 MeV."],
    ["Muốn tách <sup>4</sup>He thành các nucleon riêng lẻ, chỉ cần cung cấp khoảng 7,1 MeV.", false, "Phải cung cấp toàn bộ năng lượng liên kết, khoảng 28,4 MeV."]]})},

/* ───────── VẬN DỤNG: nhiều lựa chọn ───────── */
{id: "bv15", bai: 23, muc: 3, dang: "chon", tao: r => {
  const [A, Z, X, B, Y, a, b] = r.p([[238, 92, "U", 206, 82, 8, 6], [232, 90, "Th", 208, 82, 6, 4], [235, 92, "U", 207, 82, 7, 4], [226, 88, "Ra", 206, 82, 5, 4]]), W = "Pb", f = (x, y) => `${x} phóng xạ α và ${y} phóng xạ β<sup>−</sup>.`;
  return {p: {A, Z, B, Y}, de: `Qua một chuỗi phóng xạ α và β<sup>−</sup>, hạt nhân ${hn(A, Z, X)} biến thành hạt nhân bền ${hn(B, Y, W)}. Chuỗi này gồm`,
    chon: [[f(a, b)], [f(b, a), "Em đảo ngược số lần phóng xạ α và β<sup>−</sup>."], [f(a, Z - Y), "Z còn tăng 1 sau mỗi phóng xạ β<sup>−</sup>. Phải viết đủ phương trình bảo toàn điện tích."], [f(a + 1, b), "Kiểm tra lại số khối: mỗi phóng xạ α làm A giảm 4."]],
    giai: `Số khối chỉ giảm do phóng xạ α: (${A} − ${B}) : 4 = ${a}.<br>Điện tích: ${Z} − 2 × ${a} + y = ${Y}, suy ra y = ${b}.`}; }},
{id: "bv16", bai: 22, muc: 3, dang: "chon", tao: r => {
  const m = r.p([1, 2, 5]), t = 8.2e10 * m / 3e7 / 1000;
  return {p: {m}, de: `${m} g uranium-235 phân hạch hết toả ${mu(so(8.2 * m), 10)} J. Đốt cháy hoàn toàn 1 kg than đá toả ${mu(3, 7)} J. Để có cùng năng lượng, cần đốt khoảng`,
    chon: [[`${so(t, 1)} tấn than.`], [`${so(t, 1)} kg than.`, "Em nhầm đơn vị: kết quả là hàng nghìn kilôgam."], [`${so(t / 10, 2)} tấn than.`, "Em kiểm tra lại số mũ của 10."], [`${so(8.2 * m * 3, 1)} tấn than.`, "Phải chia hai năng lượng cho nhau, không nhân."]],
    giai: `m = ${mu(so(8.2 * m), 10)} : ${mu(3, 7)} ≈ ${so(t * 1000, 0)} kg ≈ ${so(t, 1)} tấn.`}; }},
{id: "bv17", bai: 23, muc: 3, dang: "chon", tao: r => {
  const n = r.p([2, 3, 4]), T = r.p([10, 20, 30]), k = 2 ** n - 1;
  return {p: {n, T}, de: `Ban đầu có một mẫu chất phóng xạ nguyên chất, chu kì bán rã ${T} ngày. Mỗi hạt nhân phân rã tạo ra một hạt nhân con bền. Sau bao lâu thì số hạt nhân con gấp ${k} lần số hạt nhân mẹ còn lại?`,
    chon: [[`${n * T} ngày.`], [`${k * T} ngày.`, `Em lấy ${k} nhân với chu kì. Phải tìm phần còn lại trước.`], [`${(n - 1) * T} ngày.`, `Khi đó số hạt nhân con chỉ gấp ${2 ** (n - 1) - 1} lần số hạt nhân mẹ.`], [`${so((n + .5) * T)} ngày.`, `Phần mẹ còn lại đúng bằng 1/${k + 1}, là một số nguyên lần chu kì.`]],
    giai: `Con gấp ${k} lần mẹ thì mẹ còn 1/(${k} + 1) = 1/${k + 1} = (1/2)<sup>${n}</sup>. Đã qua ${n} chu kì: ${n} × ${T} = ${n * T} ngày.`}; }},
{id: "bv18", bai: 23, muc: 3, dang: "chon", tao: r => {
  const [a, b, t] = r.p([[2, 4, 8], [3, 6, 12], [2, 4, 12], [1, 3, 6], [2, 6, 12]]), x = t / a, y = t / b, k = 2 ** (x - y);
  return {p: {a, b, t}, de: `Hai mẫu phóng xạ A và B lúc đầu có số hạt nhân bằng nhau, chu kì bán rã lần lượt là ${a} giờ và ${b} giờ. Sau ${t} giờ, số hạt nhân còn lại của B gấp mấy lần của A?`,
    chon: [[`${k} lần.`], [`${so(b / a)} lần.`, "Đó là tỉ số hai chu kì. Số hạt nhân còn lại giảm theo luỹ thừa của 2."], [`${2 ** x} lần.`, "Đó là số lần giảm của mẫu A so với ban đầu. Mẫu B cũng đã giảm."], [`1/${k} lần.`, "Chất A phân rã nhanh hơn nên còn lại ít hơn B."]],
    giai: `A qua ${x} chu kì, còn 1/${2 ** x}. B qua ${y} chu kì, còn 1/${2 ** y}.<br>Tỉ số B so với A: ${2 ** x} : ${2 ** y} = ${k}.`}; }},
{id: "bv19", bai: 24, muc: 3, dang: "chon", tao: r => {
  const d = r.p([1.2, 1.5, 5, 6]), n = r.p([3, 4, 5]), P = 2 ** n;
  return {p: {d, n}, de: `Cứ mỗi lớp vật liệu dày ${so(d)} cm làm cường độ chùm tia γ đi qua giảm một nửa. Muốn cường độ chùm tia giảm ${P} lần, tấm chắn phải dày`,
    chon: [[`${so(n * d)} cm.`], [`${so(P * d)} cm.`, `Mỗi lớp giảm một nửa, nên ${n} lớp đã giảm 2 × 2 × ... = ${P} lần.`], [`${so(P * d / 2)} cm.`, "Cường độ giảm theo luỹ thừa của 2, không giảm đều theo bề dày."], [`${so((n - 1) * d)} cm.`, `${n - 1} lớp chỉ làm giảm ${P / 2} lần.`]],
    giai: `${P} = 2<sup>${n}</sup> nên cần ${n} lớp: ${n} × ${so(d)} = ${so(n * d)} cm.`}; }}
);
