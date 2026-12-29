/* Bộ câu hỏi Chương III. Từ trường (Bài 14 đến Bài 19). Cách viết câu: xem đầu tệp cau-hoi.js. */
/* Hình đoạn dây mang dòng điện trong từ trường đều vuông góc với mặt phẳng hình. ra: từ trường hướng ra ngoài; d: chiều dòng điện [x, y], y hướng lên */
function hinhLucTu(ra, d) {
  const o = [], X = 170, Y = 96, [a, b] = [d[0] * (d[0] ? 100 : 0), -d[1] * 66];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = 45 + i * 50, y = 24 + j * 48;
    o.push(`<circle class="kh" cx="${x}" cy="${y}" r="8"/>` + (ra ? `<circle class="cham" cx="${x}" cy="${y}" r="2.6"/>` : `<path class="kh" d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10"/>`)); }
  const u = d[0], v = -d[1], mx = X + a * .45, my = Y + b * .45;
  return `<svg class="dothi" viewBox="0 0 340 192" role="img" aria-label="Đoạn dây dẫn trong từ trường đều">${o.join("")}
  <path class="net n0" d="M${X - a} ${Y - b}L${X + a} ${Y + b}"/><path class="net n0" d="M${mx - 11 * u - 8 * v} ${my - 11 * v - 8 * u}L${mx} ${my}L${mx - 11 * u + 8 * v} ${my - 11 * v + 8 * u}"/>
  <text class="ten" x="${d[0] ? mx - 4 : mx + 11}" y="${d[0] ? my - 14 : 101}">I</text></svg>`;
}
const G98 = "g = 9,8 m/s<sup>2</sup>", TOC = "c = " + mu(3, 8) + " m/s";
CAU_HOI.push(
/* ───────── NHẬN BIẾT ───────── */
{id: "tn01", bai: 14, muc: 1, dang: "chon", tao: () => ({
  de: "Từ trường <b>không</b> tồn tại xung quanh",
  chon: [["một điện tích đứng yên."], ["một thanh nam châm.", "Xung quanh nam châm luôn có từ trường."], ["một dây dẫn có dòng điện chạy qua.", "Dòng điện sinh ra từ trường, thí nghiệm Oersted cho thấy điều này."], ["một chùm electron đang chuyển động.", "Hạt mang điện chuyển động sinh ra từ trường, giống như dòng điện."]],
  giai: "Từ trường tồn tại xung quanh nam châm, dòng điện và điện tích chuyển động. Điện tích đứng yên chỉ sinh ra điện trường."})},
{id: "tn02", bai: 14, muc: 1, dang: "chon", tao: () => ({
  de: "Từ trường biểu hiện cụ thể qua việc tác dụng lực lên",
  chon: [["nam châm hoặc dòng điện đặt trong nó."], ["mọi vật có khối lượng đặt trong nó.", "Đó là trường hấp dẫn."], ["điện tích đứng yên đặt trong nó.", "Từ trường không tác dụng lực lên điện tích đứng yên."], ["mọi thanh kim loại đặt trong nó.", "Nhôm, đồng hầu như không bị nam châm hút."]],
  giai: "Từ trường là dạng vật chất tồn tại xung quanh nam châm hoặc dòng điện, biểu hiện là lực từ tác dụng lên nam châm hay dòng điện khác đặt trong nó."})},
{id: "tn03", bai: 14, muc: 1, dang: "chon", tao: () => ({
  de: "Đường sức từ của dòng điện chạy trong dây dẫn thẳng dài là",
  chon: [["các đường tròn đồng tâm nằm trong mặt phẳng vuông góc với dây."], ["các đường thẳng song song với dây.", "Đường sức thẳng song song có ở bên trong ống dây dài mang dòng điện."], ["các đường thẳng toả ra từ dây.", "Đường sức từ là đường cong khép kín, không xuất phát từ dây."], ["các đường cong nối hai đầu dây.", "Dây dẫn thẳng không có hai cực như nam châm."]],
  giai: "Rải mạt sắt quanh dây, ta thấy các đường tròn có tâm nằm trên dây. Chiều của đường sức theo quy tắc nắm tay phải."})},
{id: "tn04", bai: 14, muc: 1, dang: "chon", tao: () => ({
  de: "Ở bên ngoài một thanh nam châm, các đường sức từ có chiều",
  chon: [["đi ra từ cực Bắc, đi vào cực Nam."], ["đi ra từ cực Nam, đi vào cực Bắc.", "Em nhớ ngược. Chiều này là ở bên trong nam châm."], ["đi ra từ cả hai cực.", "Mỗi đường sức ra ở một cực và vào ở cực kia."], ["đi vào cả hai cực.", "Mỗi đường sức ra ở một cực và vào ở cực kia."]],
  giai: "Quy ước: chiều đường sức là chiều từ cực Nam sang cực Bắc của kim nam châm đặt cân bằng tại đó. Vì vậy bên ngoài nam châm, đường sức ra ở cực Bắc, vào ở cực Nam."})},
{id: "tn05", bai: 15, muc: 1, dang: "chon", tao: () => ({
  de: "Dùng quy tắc bàn tay trái để xác định lực từ tác dụng lên đoạn dây dẫn: đường sức từ hướng vào lòng bàn tay, chiều từ cổ tay đến các ngón tay là chiều dòng điện. Ngón tay cái choãi ra 90° chỉ chiều của",
  chon: [["lực từ."], ["cảm ứng từ.", "Cảm ứng từ hướng vào lòng bàn tay."], ["dòng điện.", "Chiều dòng điện là chiều từ cổ tay đến các ngón tay."], ["pháp tuyến của lòng bàn tay.", "Ngón cái nằm trong mặt phẳng bàn tay nên vuông góc với pháp tuyến."]],
  giai: "Quy tắc bàn tay trái: lòng bàn tay hứng đường sức, bốn ngón theo dòng điện, ngón cái chỉ chiều lực từ."})},
{id: "tn06", bai: 15, muc: 1, dang: "chon", tao: () => ({
  de: "Trong hệ SI, đơn vị của cảm ứng từ là",
  chon: [["tesla (T)."], ["weber (Wb).", "Weber là đơn vị của từ thông."], ["newton (N).", "Newton là đơn vị của lực."], ["vôn (V).", "Vôn là đơn vị của suất điện động và hiệu điện thế."]],
  giai: "Từ B = F/(IL), ta có 1 T = 1 N/(A.m)."})},
{id: "tn07", bai: 15, muc: 1, dang: "chon", tao: () => ({
  de: "Lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường đều có phương",
  chon: [["vuông góc với cả đoạn dây và cảm ứng từ."], ["trùng với phương của đoạn dây.", "Lực từ luôn vuông góc với đoạn dây."], ["trùng với phương của cảm ứng từ.", "Lực từ luôn vuông góc với cảm ứng từ."], ["thẳng đứng.", "Phương của lực từ phụ thuộc cách đặt dây và từ trường, không nhất thiết thẳng đứng."]],
  giai: "Lực từ vuông góc với mặt phẳng chứa đoạn dây và cảm ứng từ. Chiều của lực theo quy tắc bàn tay trái."})},
{id: "tn08", bai: 16, muc: 1, dang: "chon", tao: () => ({
  de: "Đại lượng nào sau đây có đơn vị là weber (Wb)?",
  chon: [["Từ thông."], ["Cảm ứng từ.", "Đơn vị của cảm ứng từ là tesla (T)."], ["Suất điện động cảm ứng.", "Đơn vị của suất điện động là vôn (V)."], ["Lực từ.", "Đơn vị của lực là newton (N)."]],
  giai: "Φ = BS.cosα nên 1 Wb = 1 T.m<sup>2</sup>."})},
{id: "tn09", bai: 16, muc: 1, dang: "chon", tao: () => ({
  de: "Trong một mạch kín xuất hiện dòng điện cảm ứng khi",
  chon: [["từ thông qua mạch biến thiên."], ["từ thông qua mạch rất lớn và không đổi.", "Từ thông dù lớn nhưng không đổi thì không có dòng điện cảm ứng."], ["mạch được đặt trong từ trường đều.", "Nếu từ thông không đổi thì không có dòng điện cảm ứng."], ["mạch có điện trở rất nhỏ.", "Điện trở chỉ ảnh hưởng tới độ lớn dòng điện khi đã có suất điện động."]],
  giai: "Hiện tượng cảm ứng điện từ chỉ xảy ra khi từ thông qua mạch kín biến thiên."})},
{id: "tn10", bai: 16, muc: 1, dang: "chon", tao: () => ({
  de: "Theo định luật Lenz, dòng điện cảm ứng trong mạch kín có chiều sao cho từ trường của nó",
  chon: [["chống lại sự biến thiên của từ thông đã sinh ra nó."], ["luôn cùng chiều với từ trường ban đầu.", "Chỉ cùng chiều khi từ thông ban đầu đang giảm."], ["luôn ngược chiều với từ trường ban đầu.", "Chỉ ngược chiều khi từ thông ban đầu đang tăng."], ["làm từ thông qua mạch tăng nhanh hơn.", "Như vậy là hỗ trợ sự biến thiên, trái với định luật Lenz."]],
  giai: "Từ thông tăng thì từ trường cảm ứng ngược chiều từ trường ban đầu. Từ thông giảm thì cùng chiều."})},
{id: "tn11", bai: 17, muc: 1, dang: "chon", tao: () => ({
  de: "Máy phát điện xoay chiều hoạt động dựa trên",
  chon: [["hiện tượng cảm ứng điện từ."], ["tác dụng nhiệt của dòng điện.", "Tác dụng nhiệt dùng trong bàn là, bếp điện."], ["lực từ tác dụng lên khung dây có dòng điện.", "Đây là nguyên tắc của động cơ điện."], ["hiện tượng nhiễm điện do cọ xát.", "Máy phát điện xoay chiều không dùng cách này."]],
  giai: "Khung dây quay trong từ trường (hoặc nam châm quay cạnh cuộn dây) làm từ thông biến thiên, sinh ra suất điện động xoay chiều."})},
{id: "tn12", bai: 17, muc: 1, dang: "chon", tao: r => {
  const I = r.p([1, 2, 3, 4, 5]), f = r.p([50, 60]), s = I === 1 ? "√2" : I + "√2";
  return {p: {I}, de: `Dòng điện xoay chiều có biểu thức i = ${s}cos(${2 * f}πt) (A), t tính bằng giây. Cường độ dòng điện hiệu dụng là`,
    chon: [[`${I} A.`], [`${s} A.`, "Đó là cường độ dòng điện cực đại."], [`${2 * I} A.`, "Phải chia giá trị cực đại cho √2, không phải nhân."], [`${2 * f}π A.`, "Đó là tần số góc, đơn vị rad/s."]],
    giai: `I = I<sub>0</sub>/√2 = ${s} : √2 = ${I} A.`}; }},
{id: "tn13", bai: 18, muc: 1, dang: "chon", tao: () => ({
  de: "Máy biến áp là thiết bị dùng để",
  chon: [["thay đổi điện áp xoay chiều mà không làm thay đổi tần số."], ["thay đổi điện áp của dòng điện không đổi.", "Dòng điện không đổi không tạo ra từ thông biến thiên trong lõi thép."], ["biến đổi dòng điện xoay chiều thành dòng điện một chiều.", "Đó là bộ chỉnh lưu."], ["tăng công suất của dòng điện xoay chiều.", "Công suất ra không thể lớn hơn công suất vào."]],
  giai: "Dòng điện xoay chiều ở cuộn sơ cấp tạo từ thông biến thiên trong lõi thép, gây ra suất điện động cùng tần số ở cuộn thứ cấp."})},
{id: "tn14", bai: 19, muc: 1, dang: "chon", tao: () => ({
  de: "Sóng điện từ",
  chon: [["là sóng ngang và truyền được trong chân không."], ["là sóng dọc và truyền được trong chân không.", "Điện trường và từ trường vuông góc với phương truyền nên đây là sóng ngang."], ["là sóng ngang và không truyền được trong chân không.", "Ánh sáng Mặt Trời là sóng điện từ, truyền qua chân không tới Trái Đất."], ["chỉ truyền được trong chất rắn, lỏng, khí như sóng âm.", "Sóng cơ mới cần môi trường vật chất."]],
  giai: "Sóng điện từ là điện từ trường lan truyền trong không gian, là sóng ngang, truyền trong chân không với tốc độ 3.10<sup>8</sup> m/s."})},

/* ───────── THÔNG HIỂU ───────── */
{id: "th01", bai: 14, muc: 2, dang: "chon", tao: r => {
  const c = r.b(), H = "hút nhau.", D = "đẩy nhau.";
  return {de: `Hai dây dẫn thẳng dài đặt song song gần nhau, có dòng điện chạy <b>${c ? "cùng chiều" : "ngược chiều"}</b>. Hai dây`,
    chon: [[c ? H : D], [c ? D : H, "Hai dòng điện song song cùng chiều thì hút nhau, ngược chiều thì đẩy nhau."], ["không tương tác với nhau.", "Mỗi dòng điện sinh ra từ trường, từ trường này tác dụng lực lên dòng điện kia."], ["cùng bị kéo dọc theo chiều dòng điện.", "Lực từ luôn vuông góc với dây dẫn."]],
    giai: `Dây này nằm trong từ trường của dây kia. Dùng quy tắc nắm tay phải rồi quy tắc bàn tay trái, ta thấy hai dòng điện ${c ? "cùng chiều hút nhau" : "ngược chiều đẩy nhau"}.`}; }},
{id: "th02", bai: 14, muc: 2, dang: "chon", tao: () => ({
  de: "Quan sát từ phổ của một thanh nam châm, ta thấy mạt sắt dày đặc nhất ở hai đầu thanh. Điều này cho biết",
  chon: [["từ trường ở gần hai cực mạnh hơn ở các chỗ khác."], ["từ trường ở gần hai cực yếu hơn ở các chỗ khác.", "Đường sức càng dày thì từ trường càng mạnh."], ["hai đầu thanh nam châm là hai cực cùng tên.", "Mỗi thanh nam châm luôn có một cực Bắc và một cực Nam."], ["chỉ hai đầu thanh nam châm có từ trường.", "Từ trường có ở khắp xung quanh nam châm, chỉ mạnh yếu khác nhau."]],
  giai: "Mạt sắt sắp xếp theo đường sức từ. Nơi đường sức dày, từ trường mạnh. Nơi đường sức thưa, từ trường yếu."})},
{id: "th03", bai: 15, muc: 2, dang: "chon", tao: r => {
  const ra = r.b(), d = r.p([[1, 0], [-1, 0], [0, 1], [0, -1]]), z = ra ? 1 : -1, F = [d[1] * z, -d[0] * z];
  const T = ([x, y]) => x > 0 ? "Hướng sang phải." : x < 0 ? "Hướng sang trái." : y > 0 ? "Hướng lên trên." : "Hướng xuống dưới.";
  return {p: {ra, d}, de: `Đoạn dây dẫn mang dòng điện I đặt trong từ trường đều có đường sức vuông góc với mặt phẳng hình vẽ, hướng <b>${ra ? "từ trong ra ngoài" : "từ ngoài vào trong"}</b> (${ra ? "kí hiệu dấu chấm" : "kí hiệu dấu nhân"}). Lực từ tác dụng lên đoạn dây có hướng nào trên hình?`,
    hinh: hinhLucTu(ra, d),
    chon: [[T(F)], [T([-F[0], -F[1]]), "Em đặt ngược lòng bàn tay, hoặc dùng nhầm tay phải."], [T(d), "Lực từ luôn vuông góc với đoạn dây."], [T([-d[0], -d[1]]), "Lực từ luôn vuông góc với đoạn dây."]],
    giai: `Bàn tay trái: ${ra ? "lòng bàn tay úp xuống mặt hình để hứng đường sức đi từ trong ra" : "lòng bàn tay ngửa về phía mình để hứng đường sức đi từ ngoài vào"}, bốn ngón theo chiều dòng điện, ngón cái choãi ra chỉ chiều lực từ.`}; }},
{id: "th04", bai: 15, muc: 2, dang: "chon", tao: () => ({
  de: "Đoạn dây dẫn mang dòng điện đặt trong từ trường đều nhưng <b>không</b> chịu lực từ. Đoạn dây khi đó",
  chon: [["song song với các đường sức từ."], ["vuông góc với các đường sức từ.", "Khi vuông góc, lực từ lớn nhất."], ["hợp với các đường sức từ góc 45°.", "sin45° khác không nên vẫn có lực từ."], ["có chiều dài quá ngắn.", "Dây ngắn thì lực nhỏ, nhưng vẫn khác không."]],
  giai: "F = BIL.sinθ. Dây song song với đường sức thì θ = 0° hoặc 180°, sinθ = 0 nên F = 0."})},
{id: "th05", bai: 16, muc: 2, dang: "chon", tao: r => {
  const B = r.p([0.2, 0.4, 0.5, 0.8]), S = r.p([20, 40, 50, 60]), P = B * S / 10;
  return {p: {B, S}, de: `Khung dây phẳng một vòng có diện tích ${S} cm<sup>2</sup> đặt trong từ trường đều B = ${so(B)} T. Các đường sức từ hợp với <b>mặt phẳng khung</b> góc 30°. Từ thông qua khung có độ lớn`,
    chon: [[`${so(P / 2)} mWb.`], [`${so(P * Math.sqrt(3) / 2, 2)} mWb.`, "Em lấy cos30°. Góc α trong công thức là góc giữa đường sức và pháp tuyến, bằng 60°."], [`${so(P)} mWb.`, "Đó là từ thông khi đường sức vuông góc với mặt phẳng khung."], ["0 mWb.", "Từ thông chỉ bằng không khi đường sức song song với mặt phẳng khung."]],
    giai: `Góc giữa đường sức và pháp tuyến: α = 90° − 30° = 60°.<br>Φ = BS.cosα = ${so(B)} × ${mu(S, "−4")} × 0,5 = ${mu(so(P / 2), "−3")} Wb = ${so(P / 2)} mWb.`}; }},
{id: "th06", bai: 16, muc: 2, dang: "chon", tao: r => {
  const g = r.b();
  return {de: `Một nam châm được đưa <b>${g ? "lại gần" : "ra xa"}</b> một vòng dây kim loại kín treo tự do. Trong lúc nam châm chuyển động, vòng dây`,
    chon: [[g ? "bị nam châm đẩy ra." : "bị nam châm hút lại."], [g ? "bị nam châm hút lại." : "bị nam châm đẩy ra.", "Theo định luật Lenz, lực tương tác phải chống lại chuyển động của nam châm."], ["không chịu lực của nam châm vì đồng hay nhôm không nhiễm từ.", "Vòng dây kín có dòng điện cảm ứng nên chịu lực từ."], ["chịu lực hay không tuỳ cực nào của nam châm hướng về vòng dây.", "Đổi cực thì dòng điện cảm ứng đổi chiều theo, nên kết quả vẫn như cũ."]],
    giai: `Từ thông qua vòng dây ${g ? "tăng" : "giảm"}. Dòng điện cảm ứng chống lại sự biến thiên đó, nên vòng dây ${g ? "đẩy nam châm đang lại gần" : "hút nam châm đang ra xa"}.`}; }},
{id: "th07", bai: 17, muc: 2, dang: "chon", tao: r => {
  const T = r.p([10, 20, 25, 40, 50]), U = r.p([100, 200]), f = x => so(1000 / x) + " Hz.";
  return {p: {T}, de: "Đồ thị biểu diễn điện áp xoay chiều u theo thời gian t (tính bằng mili giây). Tần số của điện áp là",
    hinh: doThi({duong: [{p: cong(t => U * Math.sin(2 * Math.PI * t / T), 0, 2 * T, 80)}], khong: 1, xm: 2 * T, y0: -U * 1.2, y1: U * 1.2, xl: "t (ms)", yl: "u (V)", xt: [0, T / 2, T, 1.5 * T, 2 * T], yt: [-U, 0, U]}),
    chon: [[f(T)], [f(T / 2), "Em lấy nửa chu kì. Một chu kì gồm một phần dương và một phần âm."], [f(2 * T), "Trên đồ thị có hai chu kì, em lấy cả hai."], [so(T) + " Hz.", "Đó là chu kì tính bằng ms. Tần số f = 1/T."]],
    giai: `Đồ thị lặp lại sau ${so(T)} ms nên T = ${so(T / 1000)} s.<br>f = 1/T = 1 : ${so(T / 1000)} = ${so(1000 / T)} Hz.`}; }},
{id: "th08", bai: 17, muc: 2, dang: "chon", tao: r => {
  const U = r.p([110, 120, 220, 230]);
  return {p: {U}, de: `Vôn kế xoay chiều mắc vào ổ điện chỉ ${U} V. Điện áp cực đại ở ổ điện khoảng`,
    chon: [[`${so(U * Math.SQRT2, 0)} V.`], [`${U} V.`, "Vôn kế xoay chiều chỉ giá trị hiệu dụng, không phải cực đại."], [`${so(U / Math.SQRT2, 0)} V.`, "Em chia cho √2. Giá trị cực đại phải lớn hơn giá trị hiệu dụng."], [`${2 * U} V.`, "Hệ số là √2, không phải 2."]],
    giai: `Vôn kế chỉ giá trị hiệu dụng. U<sub>0</sub> = U√2 = ${U} × 1,414 ≈ ${so(U * Math.SQRT2, 0)} V.`}; }},
{id: "th09", bai: 18, muc: 2, dang: "chon", tao: () => ({
  de: "Dây của đàn ghi ta điện phải làm bằng thép, không dùng dây nylon được. Lí do là",
  chon: [["dây thép bị nhiễm từ, nên khi dao động nó làm từ thông qua cuộn dây cảm ứng biến thiên."], ["dây thép dẫn điện từ loa về cuộn dây cảm ứng.", "Dây đàn không nối vào mạch điện của loa."], ["dây thép dao động lâu hơn dây nylon nên âm to hơn.", "Âm to là nhờ máy tăng âm. Dây nylon dao động thì từ thông qua cuộn dây không đổi nên loa không kêu."], ["dây thép tạo ra điện tích khi được gảy.", "Đàn hoạt động nhờ cảm ứng điện từ, không phải nhiễm điện."]],
  giai: "Dây thép ở gần nam châm nên bị nhiễm từ. Khi gảy, dây dao động làm từ thông qua cuộn dây cảm ứng biến thiên, sinh ra dòng điện cảm ứng đưa tới máy tăng âm và loa."})},
{id: "th10", bai: 19, muc: 2, dang: "chon", tao: r => {
  const D = ["Sóng vô tuyến", "Tia hồng ngoại", "Ánh sáng nhìn thấy", "Tia tử ngoại", "Tia X", "Tia gamma"], bo = r.n(0, 2, 1), L = D.slice(bo, bo + 4), dai = r.b(), dung = dai ? L[0] : L[3];
  return {p: {dung}, de: `Trong các sóng điện từ sau, sóng nào có <b>${dai ? "bước sóng lớn nhất" : "tần số lớn nhất"}</b> trong chân không?`,
    chon: [[dung + "."], ...L.filter(x => x !== dung).map(x => [x + ".", `${dung} đứng ở ${dai ? "đầu" : "cuối"} dãy này khi xếp theo tần số tăng dần.`])],
    giai: "Thứ tự tần số tăng dần (bước sóng giảm dần): sóng vô tuyến, hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X, tia gamma."}; }},
{id: "th11", bai: 14, muc: 2, dang: "ds", tao: () => ({
  de: "Xét các đường sức từ và từ trường của nam châm, dòng điện.",
  y: [["Qua mỗi điểm trong từ trường chỉ vẽ được một đường sức từ.", true, "Vì tại mỗi điểm, kim nam châm chỉ có một hướng cân bằng xác định."],
    ["Bên trong ống dây dài mang dòng điện, các đường sức song song và cách đều nhau.", true, "Từ trường trong lòng ống dây dài là từ trường đều."],
    ["Đổi chiều dòng điện trong dây dẫn thẳng thì chiều đường sức từ quanh dây cũng đổi.", true, "Theo quy tắc nắm tay phải, ngón cái đổi chiều thì các ngón còn lại đổi chiều."],
    ["Đường sức từ của thanh nam châm bắt đầu ở cực Bắc và kết thúc ở cực Nam.", false, "Đường sức từ khép kín, đi tiếp bên trong nam châm từ cực Nam về cực Bắc."],
    ["Bẻ đôi một thanh nam châm, ta được một mảnh chỉ có cực Bắc và một mảnh chỉ có cực Nam.", false, "Mỗi mảnh vẫn là một nam châm có đủ hai cực."],
    ["Các đường sức từ có thể cắt nhau ở nơi từ trường mạnh.", false, "Nếu cắt nhau thì tại điểm đó từ trường có hai hướng, điều này không xảy ra."]]})},
{id: "th12", bai: 15, muc: 2, dang: "ds", tao: r => {
  const a = r.p([2, 3, 4]), I = [1, 2, 3, 4], L = r.p([5, 10]), B = a / L * 100;
  return {p: {a, L}, de: `Học sinh đo lực từ tác dụng lên đoạn dây dài ${L} cm đặt vuông góc với đường sức của từ trường đều, thay đổi cường độ dòng điện và ghi số liệu vào bảng.`,
    hinh: bang(["Cường độ (A)", ...I.map(String)], [["Lực từ (mN)", ...I.map(x => so(a * x))]]),
    y: [["Lực từ tỉ lệ thuận với cường độ dòng điện.", true, `Tỉ số F/I ở các lần đo đều bằng ${a} mN/A.`],
      [`Khi cường độ dòng điện là 6 A, lực từ là ${6 * a} mN.`, true, `F = ${a} × 6 = ${6 * a} mN.`],
      [`Cảm ứng từ của từ trường là ${so(B)} mT.`, true, `B = F/(IL) = ${a} : (1 × ${so(L / 100)}) = ${so(B)} mT.`],
      ["Đồ thị biểu diễn F theo I là đường cong.", false, "F tỉ lệ thuận với I nên đồ thị là đường thẳng đi qua gốc toạ độ."],
      ["Tăng cường độ dòng điện thì cảm ứng từ của từ trường này tăng.", false, "Cảm ứng từ do nam châm tạo ra, không phụ thuộc dòng điện trong đoạn dây thử."],
      ["Xoay đoạn dây cho song song với đường sức thì lực từ lớn nhất.", false, "Khi song song, lực từ bằng không. Lực lớn nhất khi vuông góc."]]}; }},
{id: "th13", bai: 16, muc: 2, dang: "ds", tao: () => ({
  de: "Nối hai đầu một ống dây với điện kế nhạy. Đưa cực Bắc của thanh nam châm vào lòng ống dây rồi giữ yên, sau đó rút ra.",
  y: [["Khi nam châm đang đi vào ống dây, kim điện kế lệch.", true, "Từ thông qua ống dây biến thiên nên có dòng điện cảm ứng."],
    ["Khi rút nam châm ra, kim điện kế lệch ngược chiều so với khi đưa vào.", true, "Từ thông giảm thay vì tăng nên dòng điện cảm ứng đổi chiều."],
    ["Đưa nam châm vào nhanh hơn thì kim điện kế lệch nhiều hơn.", true, "Từ thông biến thiên càng nhanh thì suất điện động cảm ứng càng lớn."],
    ["Khi nam châm nằm yên trong ống dây, kim điện kế lệch nhiều nhất.", false, "Từ thông không đổi nên không có dòng điện cảm ứng, kim chỉ số 0."],
    ["Nếu giữ yên nam châm và cho ống dây chuyển động thì kim điện kế không lệch.", false, "Chỉ cần nam châm và ống dây chuyển động tương đối thì từ thông vẫn biến thiên."],
    ["Dùng ống dây có nhiều vòng hơn thì suất điện động cảm ứng nhỏ hơn.", false, "Suất điện động cảm ứng tỉ lệ thuận với số vòng dây."]]})},
{id: "th14", bai: 17, muc: 2, dang: "ds", tao: r => {
  const U = r.p([110, 120, 220]), f = r.p([50, 60]);
  return {p: {U, f}, de: `Điện áp xoay chiều giữa hai đầu một bóng đèn sợi đốt có biểu thức u = ${U}√2cos(${2 * f}πt) (V), t tính bằng giây.`,
    y: [[`Vôn kế xoay chiều mắc vào hai đầu đèn chỉ ${U} V.`, true, `Vôn kế chỉ giá trị hiệu dụng: ${U}√2 : √2 = ${U} V.`],
      [`Tần số của điện áp là ${f} Hz.`, true, `f = ω/(2π) = ${2 * f}π : 2π = ${f} Hz.`],
      [`Trong mỗi giây, điện áp đổi chiều ${2 * f} lần.`, true, `Mỗi chu kì đổi chiều 2 lần, mỗi giây có ${f} chu kì.`],
      [`Điện áp cực đại là ${U} V.`, false, `Điện áp cực đại là ${U}√2 ≈ ${so(U * Math.SQRT2, 0)} V.`],
      [`Tại thời điểm t = 0, điện áp bằng không.`, false, `Tại t = 0, cos0 = 1 nên điện áp đạt cực đại.`],
      [`Muốn đèn sáng như vậy bằng nguồn điện không đổi thì cần nguồn ${so(U * Math.SQRT2, 0)} V.`, false, `Chỉ cần nguồn không đổi ${U} V, đúng bằng giá trị hiệu dụng.`]]}; }},
{id: "th15", bai: 19, muc: 2, dang: "ds", tao: () => ({
  de: "Xét điện từ trường và sóng điện từ.",
  y: [["Nơi có từ trường biến thiên theo thời gian thì xuất hiện điện trường xoáy.", true, "Điện trường xoáy có đường sức là những đường cong kín."],
    ["Sóng Wi-Fi, ánh sáng và tia X truyền trong chân không với cùng tốc độ.", true, "Mọi sóng điện từ truyền trong chân không với tốc độ 3.10<sup>8</sup> m/s."],
    ["Trong sóng điện từ, cảm ứng từ và cường độ điện trường tại một điểm vuông góc với nhau.", true, "Hai vectơ này vuông góc với nhau và cùng vuông góc với phương truyền."],
    ["Khi sóng điện từ truyền từ không khí vào nước, tần số của nó giảm.", false, "Tần số không đổi. Tốc độ và bước sóng giảm."],
    ["Tại một điểm có sóng điện từ, điện trường và từ trường biến thiên ngược pha.", false, "Tại mỗi điểm, điện trường và từ trường biến thiên cùng pha."],
    ["Sóng điện từ không mang năng lượng vì không cần môi trường truyền.", false, "Sóng điện từ mang năng lượng, như ánh nắng làm nóng tấm pin mặt trời."]]})},

/* ───────── VẬN DỤNG: trả lời ngắn ───────── */
{id: "tv01", bai: 15, muc: 3, dang: "ngan", tao: r => {
  const B = r.p([20, 40, 50, 60]), I = r.p([2, 3, 4, 5]), L = r.p([10, 15, 20, 25]), g = r.p([30, 45, 60]), dap = B * I * L / 100 * Math.sin(g * Math.PI / 180);
  return {p: {B, I, L, g}, de: `Đoạn dây dẫn thẳng dài ${L} cm mang dòng điện ${I} A đặt trong từ trường đều có cảm ứng từ ${B} mT. Đoạn dây hợp với các đường sức từ góc ${g}°. Lực từ tác dụng lên đoạn dây là bao nhiêu mN?`,
    dap, sole: 1, dv: "mN", giai: `F = BIL.sinθ = ${B} × ${I} × ${so(L / 100)} × sin${g}° ≈ ${so(dap, 1)} mN (B để ở đơn vị mT thì F tính ra mN).`}; }},
{id: "tv02", bai: 15, muc: 3, dang: "ngan", tao: r => {
  const m = r.p([120, 135, 150]), d = r.p([2, 3, 4, 5]), I = r.p([2, 2.5, 4]), L = r.p([5, 8, 10]), dap = d * 9.8 / (I * L * 10);
  return {p: {m, d, I, L}, de: `Đặt nam châm lên cân điện tử, cho đoạn dây dẫn nằm ngang nằm giữa hai cực và vuông góc với đường sức từ. Phần dây nằm trong từ trường dài ${L} cm. Khi chưa có dòng điện, cân chỉ ${m} g. Khi dòng điện là ${so(I)} A, cân chỉ ${m + d} g. Lấy ${G98}. Cảm ứng từ giữa hai cực nam châm là bao nhiêu tesla?`,
    dap, sole: 2, dv: "T", giai: `Lực từ làm số chỉ của cân tăng: F = (${m + d} − ${m}) × 10<sup>−3</sup> × 9,8 = ${so(d * .0098)} N.<br>B = F/(IL) = ${so(d * .0098)} : (${so(I)} × ${so(L / 100)}) ≈ ${so(dap, 2)} T.`}; }},
{id: "tv03", bai: 15, muc: 3, dang: "ngan", tao: r => {
  const m = r.p([8, 10, 12, 15]), L = r.p([20, 25, 40, 50]), B = r.p([0.1, 0.2, 0.25]), dap = m * 9.8 / (B * L * 10);
  return {p: {m, L, B}, de: `Một đoạn dây dẫn nằm ngang dài ${L} cm, khối lượng ${m} g được treo bằng hai dây mềm nhẹ trong từ trường đều nằm ngang có cảm ứng từ ${so(B)} T, vuông góc với đoạn dây. Lấy ${G98}. Để lực căng của hai dây treo bằng không thì cường độ dòng điện qua đoạn dây phải bằng bao nhiêu ampe?`,
    dap, sole: 2, dv: "A", giai: `Lực từ hướng lên cân bằng với trọng lực: BIL = mg.<br>I = ${so(m / 1000)} × 9,8 : (${so(B)} × ${so(L / 100)}) ≈ ${so(dap, 2)} A.`}; }},
{id: "tv04", bai: 16, muc: 3, dang: "ngan", tao: r => {
  const N = r.p([100, 150, 200]), S = r.p([20, 25, 30, 40]), B = r.p([0.2, 0.3, 0.5]), t = r.p([0.05, 0.1, 0.2]), g = r.p([0, 60]), dap = N * S * 1e-4 * B / t * (g ? .5 : 1);
  return {p: {N, S, B, t, g}, de: `Một cuộn dây phẳng gồm ${N} vòng, mỗi vòng có diện tích ${S} cm<sup>2</sup>, đặt trong từ trường đều. Pháp tuyến của các vòng dây hợp với đường sức từ góc ${g}°. Cảm ứng từ giảm đều từ ${so(B)} T về 0 trong ${so(t)} s. Độ lớn suất điện động cảm ứng trong cuộn dây là bao nhiêu vôn?`,
    dap, sole: 2, dv: "V", giai: `Độ biến thiên từ thông qua cuộn dây: ΔΦ = N.S.ΔB.cosα = ${N} × ${mu(S, "−4")} × ${so(B)} × cos${g}° = ${so(dap * t)} Wb.<br>e = ΔΦ/Δt = ${so(dap * t)} : ${so(t)} ≈ ${so(dap, 2)} V.`}; }},
{id: "tv05", bai: 16, muc: 3, dang: "ngan", tao: r => {
  const B = r.p([0.2, 0.4, 0.5]), L = r.p([20, 25, 30, 50]), v = r.p([3, 4, 5, 6]), R = r.p([0.5, 0.8, 1.5, 2]), dap = B * L / 100 * v / R;
  return {p: {B, L, v, R}, de: `Thanh kim loại trượt đều với tốc độ ${v} m/s trên hai thanh ray song song cách nhau ${L} cm, trong từ trường đều ${so(B)} T vuông góc với mặt phẳng hai ray. Hai ray được nối với nhau qua điện trở ${so(R)} Ω. Bỏ qua điện trở của thanh và ray. Cường độ dòng điện cảm ứng trong mạch là bao nhiêu ampe?`,
    dap, sole: 2, dv: "A", giai: `Mỗi giây, diện tích mạch thay đổi ${so(L / 100)} × ${v} = ${so(L * v / 100)} m<sup>2</sup>.<br>e = BLv = ${so(B)} × ${so(L / 100)} × ${v} = ${so(B * L * v / 100)} V.<br>I = e/R = ${so(B * L * v / 100)} : ${so(R)} ≈ ${so(dap, 2)} A.`}; }},
{id: "tv06", bai: 17, muc: 3, dang: "ngan", tao: r => {
  const N = r.p([50, 100, 200]), S = r.p([100, 200, 250]), B = r.p([0.1, 0.2, 0.4]), n = r.p([10, 20, 25, 50]), dap = N * B * S * 1e-4 * 2 * 3.14 * n;
  return {p: {N, S, B, n}, de: `Khung dây phẳng gồm ${N} vòng, mỗi vòng có diện tích ${S} cm<sup>2</sup>, quay đều ${n} vòng mỗi giây quanh trục vuông góc với đường sức của từ trường đều ${so(B)} T. Lấy π = 3,14. Suất điện động cực đại trong khung là bao nhiêu vôn?`,
    dap, sole: dap < 99.95 ? 1 : 0, dv: "V", giai: `ω = 2πf = 2 × 3,14 × ${n} = ${so(6.28 * n)} rad/s.<br>E<sub>0</sub> = NBSω = ${N} × ${so(B)} × ${so(S / 1e4)} × ${so(6.28 * n)} ≈ ${so(dap, dap < 99.95 ? 1 : 0)} V.`}; }},
{id: "tv07", bai: 17, muc: 3, dang: "ngan", tao: r => {
  const I = r.p([2, 3, 4]), R = r.p([20, 25, 40, 50]), t = r.p([2, 5, 10]), dap = I * I / 2 * R * t * 60 / 1000;
  return {p: {I, R, t}, de: `Dòng điện xoay chiều có cường độ <b>cực đại</b> ${I} A chạy qua điện trở ${R} Ω trong ${t} phút. Nhiệt lượng toả ra trên điện trở là bao nhiêu kilôjun?`,
    dap, sole: dap < 99.95 ? 1 : 0, dv: "kJ", giai: `I = I<sub>0</sub>/√2 nên I<sup>2</sup> = ${I}<sup>2</sup> : 2 = ${so(I * I / 2)} A<sup>2</sup>.<br>Q = I<sup>2</sup>Rt = ${so(I * I / 2)} × ${R} × ${t * 60} = ${so(dap * 1000)} J ≈ ${so(dap, dap < 99.95 ? 1 : 0)} kJ.`}; }},
{id: "tv08", bai: 18, muc: 3, dang: "ngan", tao: r => {
  const N = r.p([880, 1100, 1320, 2200]), U = r.p([5, 10, 15, 20]), dap = N * U / 220;
  return {p: {N, U}, de: `Máy biến áp lí tưởng trong một bộ sạc có cuộn sơ cấp ${N} vòng, mắc vào điện áp hiệu dụng 220 V. Để điện áp hiệu dụng ở hai đầu cuộn thứ cấp để hở là ${U} V thì cuộn thứ cấp phải có bao nhiêu vòng?`,
    dap, sole: 0, dv: "vòng", giai: `U<sub>1</sub>/U<sub>2</sub> = N<sub>1</sub>/N<sub>2</sub> nên N<sub>2</sub> = ${N} × ${U} : 220 = ${so(dap)} vòng.`}; }},
{id: "tv09", bai: 19, muc: 3, dang: "ngan", tao: r => {
  const f = r.p([88.5, 91, 93.1, 95.6, 99.9, 102.7, 104.5]), dap = 300 / f;
  return {p: {f}, de: `Một đài phát thanh FM phát sóng ở tần số ${so(f)} MHz. Lấy ${TOC}. Bước sóng của sóng này trong không khí là bao nhiêu mét?`,
    dap, sole: 2, dv: "m", giai: `λ = c/f = ${mu(3, 8)} : (${mu(so(f), 6)}) ≈ ${so(dap, 2)} m.`}; }},

/* ───────── VẬN DỤNG: đúng/sai ───────── */
{id: "tv10", bai: 15, muc: 3, dang: "ds", tao: r => {
  const L = r.p([20, 25, 40]), B = r.p([0.2, 0.4, 0.5]), I = r.p([2, 3, 5]), P = 2, F = B * I * L / 100;
  return {p: {L, B, I}, de: `Đoạn dây dẫn nằm ngang dài ${L} cm được treo dưới một lực kế, trong từ trường đều nằm ngang ${so(B)} T vuông góc với đoạn dây. Khi chưa có dòng điện, lực kế chỉ 2 N. Cho dòng điện ${I} A chạy qua đoạn dây.`,
    y: [[`Lực từ tác dụng lên đoạn dây có độ lớn ${so(F)} N.`, true, `F = BIL = ${so(B)} × ${I} × ${so(L / 100)} = ${so(F)} N.`],
      [`Nếu lực từ hướng xuống dưới thì lực kế chỉ ${so(P + F)} N.`, true, `Lực từ cùng chiều trọng lực: 2 + ${so(F)} = ${so(P + F)} N.`],
      ["Đổi chiều dòng điện thì lực từ đổi chiều nhưng độ lớn không đổi.", true, "Độ lớn F = BIL không phụ thuộc chiều dòng điện."],
      ["Lực từ tác dụng lên đoạn dây có phương nằm ngang.", false, "Lực từ vuông góc với cả đoạn dây và đường sức, mà hai phương này đều nằm ngang, nên lực từ thẳng đứng."],
      ["Đổi chiều cả dòng điện lẫn từ trường thì lực từ đổi chiều.", false, "Đổi chiều cả hai thì lực từ giữ nguyên chiều."],
      ["Xoay đoạn dây trong mặt phẳng ngang cho song song với đường sức thì số chỉ lực kế khác 2 N.", false, "Khi đó lực từ bằng không, lực kế chỉ đúng 2 N."]]}; }},
{id: "tv11", bai: 16, muc: 3, dang: "ds", tao: r => {
  const P = r.p([4, 6, 8]), R = r.p([2, 4, 5]), e1 = P / .2, e3 = P / .1;
  return {p: {P, R}, de: `Đồ thị biểu diễn từ thông qua một khung dây kín có điện trở ${R} Ω theo thời gian.`,
    hinh: doThi({duong: [{p: [[0, 0], [.2, P], [.4, P], [.5, 0]], cham: 1}], xm: .5, y0: 0, y1: 10, xl: "t (s)", yl: "Φ (mWb)", xt: [0, .1, .2, .3, .4, .5], yt: [2, 4, 6, 8]}),
    y: [[`Từ 0 đến 0,2 s, suất điện động cảm ứng có độ lớn ${so(e1)} mV.`, true, `e = ΔΦ/Δt = ${P} : 0,2 = ${so(e1)} mV.`],
      ["Từ 0,2 s đến 0,4 s, trong khung không có dòng điện cảm ứng.", true, "Từ thông không đổi nên suất điện động bằng không."],
      [`Từ 0,4 s đến 0,5 s, cường độ dòng điện cảm ứng là ${so(e3 / R)} mA.`, true, `e = ${P} : 0,1 = ${so(e3)} mV, I = ${so(e3)} : ${R} = ${so(e3 / R)} mA.`],
      ["Dòng điện cảm ứng lớn nhất trong khoảng từ 0,2 s đến 0,4 s vì khi đó từ thông lớn nhất.", false, "Suất điện động phụ thuộc tốc độ biến thiên của từ thông, không phụ thuộc từ thông lớn hay nhỏ."],
      ["Dòng điện cảm ứng ở giai đoạn đầu và giai đoạn cuối cùng chiều.", false, "Từ thông tăng rồi giảm nên dòng điện cảm ứng ngược chiều nhau."],
      ["Suất điện động ở giai đoạn đầu và giai đoạn cuối có độ lớn bằng nhau.", false, `Độ lớn lần lượt là ${so(e1)} mV và ${so(e3)} mV, vì thời gian biến thiên khác nhau.`]]}; }},
{id: "tv12", bai: 17, muc: 3, dang: "ds", tao: r => {
  const I = r.p([2, 3, 4]), R = r.p([20, 30, 50]);
  return {p: {I, R}, de: `Dòng điện xoay chiều i = ${I}√2cos(100πt) (A), t tính bằng giây, chạy qua điện trở thuần ${R} Ω.`,
    y: [[`Điện áp hiệu dụng hai đầu điện trở là ${I * R} V.`, true, `U = IR = ${I} × ${R} = ${I * R} V.`],
      [`Công suất toả nhiệt trung bình trên điện trở là ${I * I * R} W.`, true, `P = I<sup>2</sup>R = ${I}<sup>2</sup> × ${R} = ${I * I * R} W.`],
      ["Điện áp hai đầu điện trở và dòng điện đạt cực đại cùng lúc.", true, "Với điện trở thuần, u = iR tại mọi thời điểm nên cùng pha."],
      ["Chu kì của dòng điện là 0,01 s.", false, "T = 2π/ω = 2π : 100π = 0,02 s."],
      [`Công suất toả nhiệt trung bình là ${2 * I * I * R} W.`, false, `Đó là công suất tức thời cực đại. Công suất trung bình dùng giá trị hiệu dụng, bằng ${I * I * R} W.`],
      [`Ampe kế xoay chiều mắc nối tiếp chỉ ${so(I * Math.SQRT2, 2)} A.`, false, `Ampe kế chỉ giá trị hiệu dụng ${I} A.`]]}; }},
{id: "tv13", bai: 18, muc: 3, dang: "ds", tao: r => {
  const [a, b, U] = r.p([[1100, 60, 12], [2200, 120, 12], [1100, 120, 24], [2200, 50, 5], [1100, 45, 9]]);
  return {p: {a, b, U}, de: `Máy biến áp lí tưởng có cuộn sơ cấp ${a} vòng, cuộn thứ cấp ${b} vòng. Cuộn sơ cấp mắc vào điện áp xoay chiều có giá trị hiệu dụng 220 V, tần số 50 Hz. Cuộn thứ cấp để hở.`,
    y: [[`Điện áp hiệu dụng ở hai đầu cuộn thứ cấp là ${U} V.`, true, `U<sub>2</sub> = U<sub>1</sub>.N<sub>2</sub>/N<sub>1</sub> = 220 × ${b} : ${a} = ${U} V.`],
      ["Đây là máy hạ áp.", true, "Cuộn thứ cấp có ít vòng hơn nên điện áp ra nhỏ hơn điện áp vào."],
      ["Điện áp ở cuộn thứ cấp có tần số 50 Hz.", true, "Máy biến áp không làm thay đổi tần số."],
      [`Mắc cuộn sơ cấp vào nguồn điện không đổi 220 V thì điện áp ở cuộn thứ cấp vẫn là ${U} V.`, false, "Dòng điện không đổi tạo từ thông không đổi, nên không có suất điện động cảm ứng ở cuộn thứ cấp."],
      ["Tăng gấp đôi số vòng của cuộn thứ cấp thì điện áp ở cuộn này giảm một nửa.", false, `Điện áp ở cuộn thứ cấp tỉ lệ thuận với số vòng của nó nên tăng gấp đôi, thành ${2 * U} V.`],
      ["Cuộn dây nối với nguồn điện gọi là cuộn thứ cấp.", false, "Cuộn nối với nguồn là cuộn sơ cấp. Cuộn nối với tải tiêu thụ là cuộn thứ cấp."]]}; }},
{id: "tv14", bai: 18, muc: 3, dang: "ds", tao: () => ({
  de: "Bếp từ có một cuộn dây đặt dưới mặt kính, được cấp dòng điện xoay chiều tần số cao. Khi đặt nồi có đáy bằng thép lên bếp, nồi nóng lên.",
  y: [["Từ trường biến thiên của cuộn dây sinh ra dòng điện xoáy trong đáy nồi.", true, "Từ thông qua đáy nồi biến thiên nên có dòng điện cảm ứng khép kín trong khối kim loại."],
    ["Đáy nồi nóng lên chủ yếu nhờ tác dụng nhiệt của dòng điện xoáy.", true, "Dòng điện xoáy chạy trong đáy nồi có điện trở nên toả nhiệt."],
    ["Nồi đất nung không có đế kim loại thì không nóng lên trên bếp từ.", true, "Đất nung không dẫn điện nên không có dòng điện xoáy."],
    ["Mặt kính của bếp nóng lên trước rồi truyền nhiệt cho nồi.", false, "Kính không dẫn điện nên không có dòng điện xoáy. Kính nóng lên là do nồi truyền nhiệt xuống."],
    ["Có thể cấp dòng điện không đổi cho cuộn dây mà nồi vẫn nóng như cũ.", false, "Dòng điện không đổi tạo từ trường không đổi, không có dòng điện cảm ứng."],
    ["Lõi thép máy biến áp được đúc thành khối đặc để làm tăng dòng điện xoáy như ở bếp từ.", false, "Lõi thép gồm nhiều lá mỏng cách điện để làm giảm dòng điện xoáy, tránh hao phí."]]})},

/* ───────── VẬN DỤNG: nhiều lựa chọn ───────── */
{id: "tv15", bai: 15, muc: 3, dang: "chon", tao: r => {
  const a = r.p([2, 3, 4, 5]), L = r.p([5, 10, 20]), B = a / L * 100;
  return {p: {a, L}, de: `Đồ thị biểu diễn lực từ tác dụng lên đoạn dây dài ${L} cm theo cường độ dòng điện. Đoạn dây đặt vuông góc với đường sức của từ trường đều. Cảm ứng từ là`,
    hinh: doThi({duong: [{p: [[0, 0], [5, 5 * a]]}], diem: [[4, 4 * a]], giong: [[4, 4 * a]], xm: 5, y0: 0, y1: 6 * a, xl: "I (A)", yl: "F (mN)", xt: [0, 1, 2, 3, 4, 5], yt: [a, 2 * a, 3 * a, 4 * a, 5 * a]}),
    chon: [[`${so(B)} mT.`], [`${a} mT.`, "Đó là hệ số góc F/I. Em cần chia thêm cho chiều dài L."], [`${so(4 * B)} mT.`, "Em quên chia cho cường độ dòng điện."], [`${so(B / 100)} mT.`, "Em quên đổi cm sang m."]],
    giai: `Tại I = 4 A, F = ${4 * a} mN.<br>B = F/(IL) = ${4 * a} : (4 × ${so(L / 100)}) = ${so(B)} mT.`}; }},
{id: "tv16", bai: 16, muc: 3, dang: "chon", tao: r => {
  const N = r.p([50, 100, 200]), S = r.p([10, 20, 30]), b = r.p([20, 40, 80]), e = N * S * 1e-4 * b / .2;
  return {p: {N, S, b}, de: `Cuộn dây ${N} vòng, mỗi vòng có diện tích ${S} cm<sup>2</sup>, đặt vuông góc với đường sức từ. Cảm ứng từ thay đổi theo đồ thị. Độ lớn suất điện động cảm ứng trong cuộn dây là`,
    hinh: doThi({duong: [{p: [[0, b], [.2, 2 * b]], cham: 1}], giong: [[.2, 2 * b]], xm: .25, y0: 0, y1: 2.5 * b, xl: "t (s)", yl: "B (mT)", xt: [0, .1, .2], yt: [b, 2 * b]}),
    chon: [[`${so(e)} mV.`], [`${so(2 * e)} mV.`, "Em lấy giá trị cuối của B. Phải lấy độ biến thiên ΔB."], [`${so(e / N)} mV.`, "Đó là suất điện động trong một vòng dây, em quên nhân số vòng."], [`${so(e * .2)} mV.`, "Em quên chia cho thời gian biến thiên 0,2 s."]],
    giai: `ΔB = ${2 * b} − ${b} = ${b} mT trong 0,2 s.<br>e = NS.ΔB/Δt = ${N} × ${mu(S, "−4")} × ${b} : 0,2 = ${so(e)} mV.`}; }},
{id: "tv17", bai: 17, muc: 3, dang: "chon", tao: r => {
  const T = r.p([10, 20, 40]), U = r.p([100, 200, 300]), w = 2000 / T, b = (A, o, p = "") => `u = ${A}cos(${o}πt${p}) (V)`;
  return {p: {T, U}, de: "Đồ thị biểu diễn một điện áp xoay chiều theo thời gian. Biểu thức của điện áp (t tính bằng giây) là",
    hinh: doThi({duong: [{p: cong(t => U * Math.cos(2 * Math.PI * t / T), 0, 1.5 * T, 80)}], khong: 1, xm: 1.5 * T, y0: -U * 1.2, y1: U * 1.2, xl: "t (ms)", yl: "u (V)", xt: [0, T / 2, T, 1.5 * T], yt: [-U, 0, U]}),
    chon: [[b(U, w)], [b(U, w / 2), `Em lấy ω = π/T. Phải là ω = 2π/T.`], [b(U, w, " + π/2"), "Tại t = 0 điện áp đang cực đại, nên pha ban đầu bằng 0."], [b(U + "√2", w), "Giá trị đọc trên đỉnh đồ thị đã là giá trị cực đại, không nhân thêm √2."]],
    giai: `Đỉnh đồ thị: U<sub>0</sub> = ${U} V. Chu kì T = ${T} ms = ${so(T / 1000)} s nên ω = 2π/T = ${w}π rad/s.<br>Tại t = 0, u = U<sub>0</sub> nên pha ban đầu bằng 0.`}; }},
{id: "tv18", bai: 18, muc: 3, dang: "chon", tao: r => {
  const [N, n, U, V] = r.p([[60, 30, 12, 18], [40, 20, 6, 9], [90, 30, 9, 12], [120, 60, 24, 36], [100, 20, 10, 12]]);
  return {p: {N, n, U, V}, de: `Một máy biến áp lí tưởng có cuộn thứ cấp để hở, điện áp hiệu dụng ở hai đầu cuộn này là ${U} V. Giữ nguyên cuộn sơ cấp và nguồn điện, quấn thêm ${n} vòng vào cuộn thứ cấp thì điện áp này là ${V} V. Lúc đầu cuộn thứ cấp có`,
    chon: [[`${N} vòng.`], [`${N + n} vòng.`, "Đó là số vòng sau khi đã quấn thêm."], [`${n} vòng.`, "Đó là số vòng quấn thêm."], [`${so(n * V / U)} vòng.`, "Em lấy số vòng quấn thêm nhân với tỉ số hai điện áp. Tỉ số này áp dụng cho toàn bộ số vòng của cuộn thứ cấp."]],
    giai: `Điện áp thứ cấp tỉ lệ thuận với số vòng: (N + ${n})/N = ${V} : ${U}.<br>Suy ra N = ${n} × ${U} : (${V} − ${U}) = ${N} vòng.`}; }},
{id: "tv19", bai: 19, muc: 3, dang: "chon", tao: r => {
  const t = r.p([0.1, 0.2, 0.3, 0.4, 0.6]), d = 150 * t;
  return {p: {t}, de: `Ra-đa phát một xung sóng điện từ và nhận được xung phản xạ từ máy bay sau ${so(t)} ms. Lấy ${TOC}. Khoảng cách từ ra-đa đến máy bay là`,
    chon: [[`${so(d)} km.`], [`${so(2 * d)} km.`, "Đó là quãng đường cả đi và về. Phải chia 2."], [`${so(d / 2)} km.`, "Em chia 2 hai lần."], [`${so(1000 * d)} km.`, "Em nhầm đơn vị: kết quả này tính bằng mét."]],
    giai: `Quãng đường đi và về: ${mu(3, 8)} × ${mu(so(t), "−3")} = ${so(2 * d)}.10<sup>3</sup> m.<br>Khoảng cách: ${so(2 * d)} : 2 = ${so(d)} km.`}; }}
);
