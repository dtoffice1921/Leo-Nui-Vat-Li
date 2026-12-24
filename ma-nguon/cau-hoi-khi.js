/* Bộ câu hỏi Chương II. Khí lí tưởng (Bài 8 đến Bài 12). Cách viết câu: xem đầu tệp cau-hoi.js.
   Dùng chung các hàm so, mu, bang, doThi, cong của cau-hoi.js. */
const RK = "R = 8,31 J/(mol.K)", KB = "k = " + mu("1,38", "−23") + " J/K", NA = mu("6,02", 23);
CAU_HOI.push(
/* ───────── NHẬN BIẾT ───────── */
{id: "kn01", bai: 8, muc: 1, dang: "chon", tao: () => ({
  de: "Quan sát khói trong không khí bằng kính hiển vi, ta thấy các hạt khói chuyển động hỗn loạn không ngừng. Nguyên nhân là",
  chon: [["các phân tử không khí chuyển động hỗn loạn va chạm vào hạt khói từ mọi phía."], ["các hạt khói tự có năng lượng để chuyển động.", "Hạt khói bị các phân tử không khí đẩy, không tự chuyển động."], ["trọng lực kéo các hạt khói về mọi phía.", "Trọng lực chỉ hướng xuống dưới."], ["các hạt khói hút và đẩy lẫn nhau.", "Các hạt khói ở rất xa nhau, tương tác giữa chúng không gây ra chuyển động này."]],
  giai: "Đây là chuyển động Brown. Hạt khói bị các phân tử không khí va chạm không cân bằng từ mọi phía nên chuyển động hỗn loạn."})},
{id: "kn02", bai: 8, muc: 1, dang: "chon", tao: () => ({
  de: "Theo mô hình khí lí tưởng, các phân tử khí tương tác với nhau",
  chon: [["chỉ khi va chạm."], ["bằng lực hút ở mọi khoảng cách.", "Mô hình khí lí tưởng bỏ qua lực hút giữa các phân tử khi chúng chưa va chạm."], ["bằng lực đẩy ở mọi khoảng cách.", "Mô hình khí lí tưởng bỏ qua lực đẩy giữa các phân tử khi chúng chưa va chạm."], ["mạnh hơn trong chất lỏng.", "Phân tử khí ở rất xa nhau nên lực tương tác rất yếu."]],
  giai: "Trong mô hình khí lí tưởng, các phân tử được coi là chất điểm và chỉ tương tác khi va chạm. Các va chạm là va chạm đàn hồi."})},
{id: "kn03", bai: 8, muc: 1, dang: "chon", tao: () => ({
  de: "Chất khí gây áp suất lên thành bình chứa vì các phân tử khí",
  chon: [["chuyển động hỗn loạn và va chạm vào thành bình."], ["hút thành bình.", "Áp suất đẩy thành bình ra ngoài, không phải do lực hút."], ["có trọng lượng đè lên đáy bình.", "Áp suất khí tác dụng lên mọi thành bình, kể cả nắp bình. Trọng lượng của khí rất nhỏ."], ["dao động quanh vị trí cân bằng cố định.", "Đó là phân tử chất rắn."]],
  giai: "Mỗi va chạm tác dụng lên thành bình một lực. Rất nhiều va chạm liên tục tạo ra áp suất của khí."})},
{id: "kn04", bai: 9, muc: 1, dang: "chon", tao: () => ({
  de: "Định luật Boyle áp dụng cho một lượng khí xác định khi đại lượng nào được giữ không đổi?",
  chon: [["Nhiệt độ."], ["Áp suất.", "Áp suất không đổi là điều kiện của định luật Charles."], ["Thể tích.", "Trong định luật Boyle, thể tích thay đổi."], ["Khối lượng riêng.", "Khi nén khí, khối lượng riêng tăng."]],
  giai: "Định luật Boyle: khi nhiệt độ của một lượng khí xác định không đổi thì áp suất tỉ lệ nghịch với thể tích, pV = hằng số."})},
{id: "kn05", bai: 9, muc: 1, dang: "chon", tao: () => ({
  de: "Trong hệ toạ độ p – V, đường đẳng nhiệt của khí lí tưởng là",
  chon: [["một nhánh của đường hypebol."], ["đường thẳng song song với trục V.", "Đó là đường đẳng áp, vì p không đổi."], ["đường thẳng song song với trục p.", "Đó là đường đẳng tích, vì V không đổi."], ["đường thẳng kéo dài đi qua gốc toạ độ.", "Khi đó p tỉ lệ thuận với V. Quá trình đẳng nhiệt thì p tỉ lệ nghịch với V."]],
  giai: "pV = hằng số, suy ra p = hằng số/V. Đồ thị của hàm này là một nhánh hypebol."})},
{id: "kn06", bai: 9, muc: 1, dang: "chon", tao: r => {
  const k = r.p([2, 3, 4, 5]);
  return {p: {k}, de: `Nén một lượng khí xác định ở nhiệt độ không đổi sao cho thể tích giảm ${k} lần. Áp suất của khí`,
    chon: [[`tăng ${k} lần.`], [`giảm ${k} lần.`, "p tỉ lệ nghịch với V: V giảm thì p tăng."], ["không đổi.", "Nhiệt độ không đổi chứ không phải áp suất không đổi."], [`tăng ${k * k} lần.`, "p tỉ lệ nghịch với V, không phải với V bình phương."]],
    giai: `pV = hằng số nên V giảm ${k} lần thì p tăng ${k} lần.`}; }},
{id: "kn07", bai: 10, muc: 1, dang: "chon", tao: () => ({
  de: "Khi áp suất của một lượng khí xác định được giữ không đổi, thể tích của khí",
  chon: [["tỉ lệ thuận với nhiệt độ tuyệt đối."], ["tỉ lệ thuận với nhiệt độ Celsius.", "V tỉ lệ thuận với T (K). Ở 0 °C khí vẫn có thể tích khác không."], ["tỉ lệ nghịch với nhiệt độ tuyệt đối.", "Khí nóng lên thì nở ra, không co lại."], ["không phụ thuộc vào nhiệt độ.", "Khí nở ra rõ rệt khi nóng lên."]],
  giai: "Đây là định luật Charles: V/T = hằng số khi p không đổi."})},
{id: "kn08", bai: 10, muc: 1, dang: "chon", tao: () => ({
  de: "Trong hệ toạ độ V – T (T là nhiệt độ tuyệt đối), đường đẳng áp là",
  chon: [["đường thẳng có đường kéo dài đi qua gốc toạ độ."], ["một nhánh của đường hypebol.", "Hypebol là đường đẳng nhiệt trong hệ p – V."], ["đường thẳng song song với trục T.", "Khi đó V không đổi, là đường đẳng tích."], ["đường thẳng cắt trục T tại 273 K.", "V tỉ lệ thuận với T nên đường kéo dài đi qua điểm T = 0, V = 0."]],
  giai: "V/T = hằng số nên V tỉ lệ thuận với T, đồ thị là đường thẳng kéo dài qua gốc toạ độ."})},
{id: "kn09", bai: 11, muc: 1, dang: "chon", tao: () => ({
  de: "Với một lượng khí lí tưởng xác định, hệ thức nào sau đây đúng cho mọi quá trình biến đổi trạng thái?",
  chon: [["pV/T = hằng số."], ["pT/V = hằng số.", "p và V nằm cùng ở tử số, T ở mẫu số."], ["VT/p = hằng số.", "p và V nằm cùng ở tử số, T ở mẫu số."], ["pV = hằng số.", "Hệ thức này chỉ đúng khi nhiệt độ không đổi."]],
  giai: "Phương trình trạng thái của khí lí tưởng: pV/T = hằng số với một lượng khí xác định."})},
{id: "kn10", bai: 11, muc: 1, dang: "chon", tao: () => ({
  de: "Trong phương trình Clapeyron pV = nRT, đại lượng n là",
  chon: [["số mol khí."], ["số phân tử khí.", "Số phân tử là N = n.N<sub>A</sub>."], ["mật độ phân tử khí.", "Mật độ phân tử là số phân tử trong một đơn vị thể tích."], ["khối lượng mol của khí.", "Khối lượng mol kí hiệu là M, và n = m/M."]],
  giai: "n là số mol khí, R là hằng số khí lí tưởng, T là nhiệt độ tuyệt đối."})},
{id: "kn11", bai: 11, muc: 1, dang: "chon", tao: () => ({
  de: "Trạng thái của một lượng khí xác định được mô tả bằng ba thông số nào?",
  chon: [["Áp suất, thể tích, nhiệt độ tuyệt đối."], ["Áp suất, thể tích, khối lượng.", "Với một lượng khí xác định, khối lượng không đổi nên không phải thông số trạng thái."], ["Áp suất, nhiệt độ tuyệt đối, khối lượng mol.", "Khối lượng mol là đặc trưng của loại khí."], ["Thể tích, nhiệt độ tuyệt đối, tốc độ phân tử.", "Tốc độ các phân tử khác nhau và luôn thay đổi, không dùng làm thông số trạng thái."]],
  giai: "Ba thông số trạng thái của một lượng khí là áp suất p, thể tích V và nhiệt độ tuyệt đối T."})},
{id: "kn12", bai: 12, muc: 1, dang: "chon", tao: () => ({
  de: "Động năng tịnh tiến trung bình của phân tử khí lí tưởng",
  chon: [["tỉ lệ thuận với nhiệt độ tuyệt đối của khí."], ["tỉ lệ thuận với nhiệt độ Celsius của khí.", "Phải dùng nhiệt độ tuyệt đối T (K)."], ["tỉ lệ nghịch với nhiệt độ tuyệt đối của khí.", "Khí càng nóng, phân tử chuyển động càng nhanh."], ["chỉ phụ thuộc vào áp suất của khí.", "W = 1,5kT, chỉ phụ thuộc nhiệt độ."]],
  giai: "Động năng tịnh tiến trung bình của phân tử là 3/2 lần kT, với k là hằng số Boltzmann."})},
{id: "kn13", bai: 12, muc: 1, dang: "chon", tao: () => ({
  de: "Áp suất khí lí tưởng lên thành bình <b>không</b> phụ thuộc trực tiếp vào",
  chon: [["hình dạng của bình."], ["mật độ phân tử khí.", "Mật độ càng lớn, số va chạm vào thành bình càng nhiều nên áp suất càng lớn."], ["khối lượng của mỗi phân tử.", "Khối lượng phân tử có trong biểu thức của áp suất."], ["trung bình của bình phương tốc độ phân tử.", "Đại lượng này có trong biểu thức của áp suất."]],
  giai: "Áp suất bằng 1/3 tích của mật độ phân tử, khối lượng một phân tử và trung bình của bình phương tốc độ phân tử. Hình dạng bình không có trong biểu thức."})},
{id: "kn14", bai: 12, muc: 1, dang: "chon", tao: () => ({
  de: "Gọi R là hằng số khí lí tưởng, N<sub>A</sub> là số Avogadro. Hằng số Boltzmann được tính bằng",
  chon: [["k = R/N<sub>A</sub>."], ["k = R.N<sub>A</sub>.", "k rất nhỏ (cỡ 10<sup>−23</sup> J/K), còn tích R.N<sub>A</sub> rất lớn."], ["k = N<sub>A</sub>/R.", "Tỉ số này rất lớn, còn k cỡ 10<sup>−23</sup> J/K."], ["k = R + N<sub>A</sub>.", "Hai đại lượng khác đơn vị nên không cộng được."]],
  giai: `k = R/N<sub>A</sub> = 8,31 : (${NA}) ≈ ${mu("1,38", "−23")} J/K.`})},

/* ───────── THÔNG HIỂU ───────── */
{id: "kh01", bai: 8, muc: 2, dang: "chon", tao: () => ({
  de: "Bịt kín đầu một xilanh rồi đẩy pit-tông: nếu trong xilanh là không khí thì nén được dễ dàng, nếu là nước thì gần như không nén được. Lí do là",
  chon: [["khoảng cách giữa các phân tử khí lớn hơn nhiều so với giữa các phân tử nước."], ["phân tử khí mềm hơn phân tử nước.", "Khi nén khí, các phân tử lại gần nhau hơn, bản thân phân tử không bị ép nhỏ."], ["phân tử khí không chuyển động, còn phân tử nước có chuyển động.", "Phân tử của mọi chất đều chuyển động không ngừng."], ["khối lượng phân tử khí nhỏ hơn khối lượng phân tử nước.", "Phân tử nitrogen và oxygen nặng hơn phân tử nước."]],
  giai: "Ở thể khí, các phân tử ở rất xa nhau nên dễ dồn chúng lại gần. Ở thể lỏng, các phân tử đã ở sát nhau."})},
{id: "kh02", bai: 8, muc: 2, dang: "chon", tao: r => {
  const [ten, M] = r.p([["oxygen (O<sub>2</sub>)", 32], ["nitrogen (N<sub>2</sub>)", 28], ["helium (He)", 4], ["carbon dioxide (CO<sub>2</sub>)", 44]]), n = r.p([0.25, 0.5, 1.5, 2.5]), m = n * M;
  return {p: {M, n}, de: `Bình chứa ${so(m)} g khí ${ten}, có khối lượng mol ${M} g/mol. Số mol khí trong bình là`,
    chon: [[so(n) + " mol."], [so(n / 2) + " mol.", "Em chia thêm cho 2. Số mol phân tử chỉ cần lấy m chia M."], [so(2 * n) + " mol.", "Khối lượng mol đề cho đã tính cho cả phân tử, không chia hay nhân thêm 2."], [so(m) + " mol.", "Con số này là khối lượng khí tính bằng gam."]],
    giai: `n = m/M = ${so(m)} : ${M} = ${so(n)} mol.`}; }},
{id: "kh03", bai: 9, muc: 2, dang: "chon", tao: r => {
  const k = r.b(), a = k ? 1 : 2, b = k ? 2 : 1;
  return {de: "Hai đường đẳng nhiệt của cùng một lượng khí, ứng với nhiệt độ T<sub>1</sub> và T<sub>2</sub>, được vẽ trên cùng hệ toạ độ. So sánh hai nhiệt độ này.",
    hinh: doThi({duong: [{p: cong(v => 600 / v, 6.4, 20), ten: "T" + "₁₂"[a - 1], o: [6.8, 92]}, {p: cong(v => 300 / v, 3.2, 20), ten: "T" + "₁₂"[b - 1], o: [1.4, 80]}], xm: 20, y0: 0, y1: 110, xl: "V (lít)", yl: "p (kPa)", xt: [0, 5, 10, 15, 20], yt: [20, 40, 60, 80, 100]}),
    chon: [[`T<sub>${a}</sub> > T<sub>${b}</sub>`], [`T<sub>${a}</sub> < T<sub>${b}</sub>`, "Kẻ đường thẳng đứng ở cùng một thể tích: đường nằm trên có áp suất lớn hơn, tức nhiệt độ cao hơn."], [`T<sub>${a}</sub> = T<sub>${b}</sub>`, "Nếu cùng nhiệt độ thì hai đường trùng nhau, vì là cùng một lượng khí."], ["Không so sánh được, vì chưa biết loại khí", "Cùng một lượng khí thì chỉ cần so sánh tích pV."]],
    giai: `Ở cùng thể tích, đường T<sub>${a}</sub> có áp suất lớn hơn. Tích pV lớn hơn nên T<sub>${a}</sub> cao hơn. Đường đẳng nhiệt càng xa gốc toạ độ thì nhiệt độ càng cao.`}; }},
{id: "kh04", bai: 9, muc: 2, dang: "chon", tao: () => ({
  de: "Nén chậm khí trong xilanh để nhiệt độ không đổi. Áp suất khí tăng là do",
  chon: [["mật độ phân tử khí tăng nên số va chạm vào thành bình trong mỗi giây tăng."], ["các phân tử khí chuyển động nhanh hơn.", "Nhiệt độ không đổi nên tốc độ trung bình của phân tử không đổi."], ["số phân tử khí trong xilanh tăng.", "Xilanh kín nên số phân tử không đổi."], ["khối lượng mỗi phân tử khí tăng.", "Khối lượng phân tử không đổi khi nén."]],
  giai: "Cùng số phân tử nhưng thể tích nhỏ hơn nên mật độ phân tử lớn hơn, phân tử va chạm vào thành bình dày đặc hơn và áp suất tăng."})},
{id: "kh05", bai: 10, muc: 2, dang: "chon", tao: r => {
  const [t1, t2] = r.p([[27, 327], [27, 177], [27, 102], [127, 327], [47, 367], [127, 227]]), k = (t2 + 273) / (t1 + 273);
  return {p: {t1, t2}, de: `Đun nóng một lượng khí ở áp suất không đổi từ ${t1} °C đến ${t2} °C. Lấy T (K) = t (°C) + 273. Thể tích của khí tăng lên`,
    chon: [[`${so(k)} lần.`], [`${so(t2 / t1, 1)} lần.`, "Em lấy tỉ số nhiệt độ Celsius. Phải đổi sang kelvin trước."], [`${so(t2 - t1)} lần.`, "Đó là độ tăng nhiệt độ, không phải tỉ số thể tích."], [`${so(k * k, 2)} lần.`, "V tỉ lệ thuận với T, không phải với T bình phương."]],
    giai: `T<sub>1</sub> = ${t1 + 273} K, T<sub>2</sub> = ${t2 + 273} K.<br>V<sub>2</sub>/V<sub>1</sub> = T<sub>2</sub>/T<sub>1</sub> = ${t2 + 273} : ${t1 + 273} = ${so(k)}.`}; }},
{id: "kh06", bai: 10, muc: 2, dang: "chon", tao: () => ({
  de: "Một quả bóng bay buộc kín được mang từ phòng lạnh ra ngoài nắng. Coi áp suất khí trong bóng không đổi. Quả bóng phồng to hơn vì",
  chon: [["nhiệt độ tuyệt đối của khí tăng nên thể tích khí tăng."], ["số phân tử khí trong bóng tăng.", "Bóng buộc kín nên số phân tử không tăng."], ["kích thước mỗi phân tử khí tăng.", "Khoảng cách giữa các phân tử tăng, bản thân phân tử không to lên."], ["khối lượng riêng của khí trong bóng tăng.", "Cùng khối lượng mà thể tích tăng thì khối lượng riêng giảm."]],
  giai: "Theo định luật Charles, khi p không đổi thì V tỉ lệ thuận với T. Khí nóng lên nên nở ra."})},
{id: "kh07", bai: 11, muc: 2, dang: "chon", tao: () => ({
  de: "Đậy kín một chai nhựa rỗng còn ấm rồi cho vào tủ lạnh, lát sau thấy chai bị móp vào. Nguyên nhân là",
  chon: [["nhiệt độ giảm làm áp suất khí trong chai nhỏ hơn áp suất không khí bên ngoài."], ["không khí trong chai thoát ra ngoài qua thành chai.", "Chai đậy kín, lượng khí coi như không đổi."], ["áp suất không khí trong tủ lạnh lớn hơn nhiều so với trong phòng.", "Tủ lạnh không kín khí tuyệt đối nên áp suất trong tủ xấp xỉ áp suất trong phòng."], ["nhựa co lại nhiều hơn không khí khi lạnh.", "Chất khí co lại khi lạnh nhiều hơn chất rắn rất nhiều."]],
  giai: "Lượng khí trong chai không đổi. Nhiệt độ giảm thì áp suất giảm, áp suất bên ngoài lớn hơn nên ép chai móp vào."})},
{id: "kh08", bai: 11, muc: 2, dang: "chon", tao: r => {
  const D = {t: "đẳng nhiệt", p: "đẳng áp", v: "đẳng tích"}, c = r.p([
    {q: "v", xl: "T (K)", yl: "p (kPa)", d: [[200, 80], [400, 160]], n: [[0, 0], [200, 80]], xm: 500, y1: 200, xt: [0, 100, 200, 300, 400, 500], yt: [40, 80, 120, 160], g: "p tỉ lệ thuận với T (đường kéo dài qua gốc toạ độ) nên V không đổi."},
    {q: "p", xl: "T (K)", yl: "V (lít)", d: [[200, 4], [400, 8]], n: [[0, 0], [200, 4]], xm: 500, y1: 10, xt: [0, 100, 200, 300, 400, 500], yt: [2, 4, 6, 8], g: "V tỉ lệ thuận với T (đường kéo dài qua gốc toạ độ) nên p không đổi."},
    {q: "p", xl: "V (lít)", yl: "p (kPa)", d: [[2, 120], [6, 120]], xm: 8, y1: 200, xt: [0, 2, 4, 6, 8], yt: [40, 80, 120, 160], g: "Đồ thị nằm ngang: p giữ nguyên 120 kPa khi V thay đổi."},
    {q: "v", xl: "V (lít)", yl: "p (kPa)", d: [[4, 40], [4, 160]], xm: 8, y1: 200, xt: [0, 2, 4, 6, 8], yt: [40, 80, 120, 160], g: "Đồ thị thẳng đứng: V giữ nguyên 4 lít khi p thay đổi."},
    {q: "t", xl: "T (K)", yl: "p (kPa)", d: [[300, 40], [300, 160]], xm: 500, y1: 200, xt: [0, 100, 200, 300, 400, 500], yt: [40, 80, 120, 160], g: "Đồ thị thẳng đứng: T giữ nguyên 300 K khi p thay đổi."}]);
  const sai = {t: "Quá trình đẳng nhiệt có T không đổi.", p: "Quá trình đẳng áp có p không đổi.", v: "Quá trình đẳng tích có V không đổi."};
  return {p: {q: c.q}, de: "Một lượng khí xác định biến đổi trạng thái theo đoạn thẳng nét liền trong đồ thị. Đó là quá trình",
    hinh: doThi({duong: [{p: c.d, cham: 1}], net: c.n ? [c.n] : [], xm: c.xm, y0: 0, y1: c.y1, xl: c.xl, yl: c.yl, xt: c.xt, yt: c.yt}),
    chon: [[D[c.q] + "."], ...Object.keys(D).filter(x => x !== c.q).map(x => [D[x] + ".", sai[x] + " Em xem lại đại lượng ghi trên hai trục."]), ["có cả p, V, T đều thay đổi.", "Có một thông số không đổi trong quá trình này."]],
    giai: c.g}; }},
{id: "kh09", bai: 12, muc: 2, dang: "chon", tao: () => ({
  de: "Hai bình chứa khí helium và khí oxygen ở cùng nhiệt độ. Phân tử oxygen nặng gấp 8 lần phân tử helium. Phát biểu nào đúng?",
  chon: [["Động năng tịnh tiến trung bình của hai loại phân tử bằng nhau."], ["Động năng tịnh tiến trung bình của phân tử oxygen lớn gấp 8 lần.", "Động năng trung bình chỉ phụ thuộc nhiệt độ, không phụ thuộc loại khí."], ["Trung bình của bình phương tốc độ của hai loại phân tử bằng nhau.", "Cùng động năng thì phân tử nặng hơn chuyển động chậm hơn."], ["Phân tử oxygen có trung bình của bình phương tốc độ lớn hơn.", "Phân tử nặng hơn thì chuyển động chậm hơn khi cùng nhiệt độ."]],
  giai: "W = 1,5kT chỉ phụ thuộc T nên bằng nhau. Phân tử helium nhẹ hơn nên chuyển động nhanh hơn."})},
{id: "kh10", bai: 12, muc: 2, dang: "chon", tao: r => {
  const [T1, k] = r.p([[200, 2], [250, 2], [300, 2], [150, 3], [200, 3], [200, 2.5], [160, 2.5]]), T2 = T1 * k;
  return {p: {T1, T2}, de: `Nhiệt độ của một khối khí lí tưởng tăng từ ${T1} K lên ${T2} K. Động năng tịnh tiến trung bình của phân tử khí`,
    chon: [[`tăng ${so(k)} lần.`], [`tăng ${so(k * k)} lần.`, "Động năng tỉ lệ thuận với T, không phải với T bình phương."], [`tăng ${so(1.5 * k)} lần.`, "Hệ số 3/2 có ở cả hai trạng thái nên giản ước khi lập tỉ số."], ["không đổi.", "Động năng trung bình của phân tử tăng theo nhiệt độ."]],
    giai: `W tỉ lệ thuận với T nên W<sub>2</sub>/W<sub>1</sub> = ${T2} : ${T1} = ${so(k)}.`}; }},
{id: "kh11", bai: 8, muc: 2, dang: "ds", tao: () => ({
  de: "Xét mô hình động học phân tử chất khí và chuyển động Brown.",
  y: [["Các phân tử khí chuyển động hỗn loạn, không ngừng.", true, "Đây là một giả thuyết của mô hình động học phân tử chất khí."],
    ["Khi nhiệt độ không khí tăng, các hạt khói lơ lửng chuyển động hỗn loạn mạnh hơn.", true, "Phân tử không khí chuyển động nhanh hơn nên va chạm vào hạt khói mạnh hơn."],
    ["Trong mô hình khí lí tưởng, giữa hai va chạm liên tiếp phân tử chuyển động thẳng đều.", true, "Vì bỏ qua lực tương tác khi các phân tử không va chạm."],
    ["Hạt phấn hoa trong thí nghiệm của Brown chính là một phân tử.", false, "Hạt phấn hoa lớn hơn phân tử rất nhiều. Nó chỉ bị các phân tử nước va chạm vào."],
    ["Tổng thể tích của bản thân các phân tử khí gần bằng thể tích bình chứa.", false, "Kích thước phân tử rất nhỏ so với khoảng cách giữa chúng, nên tổng thể tích của chúng rất nhỏ so với bình."],
    ["Các phân tử khí trong bình có tốc độ bằng nhau.", false, "Tốc độ các phân tử khác nhau và thay đổi sau mỗi va chạm, nên ta nói tới giá trị trung bình."]]})},
{id: "kh12", bai: 9, muc: 2, dang: "ds", tao: r => {
  const C = r.p([1200, 1800, 2400, 3000]), V = [12, 15, 20, 24], p = V.map(v => C / v);
  return {p: {C}, de: "Học sinh khảo sát quá trình biến đổi của một lượng khí trong xilanh kín ở nhiệt độ không đổi và ghi số liệu vào bảng.",
    hinh: bang(["Thể tích (cm<sup>3</sup>)", ...V.map(String)], [["Áp suất (kPa)", ...p.map(x => so(x))]]),
    y: [["Số liệu phù hợp với định luật Boyle.", true, `Tích pV ở các lần đo đều bằng ${C} kPa.cm<sup>3</sup>.`],
      [`Khi thể tích là 30 cm<sup>3</sup>, áp suất khí là ${so(C / 30)} kPa.`, true, `p = ${C} : 30 = ${so(C / 30)} kPa.`],
      ["Cần đẩy pit-tông thật chậm để nhiệt độ của khí không đổi.", true, "Đẩy nhanh làm khí nóng lên vì chưa kịp trao đổi nhiệt với bên ngoài."],
      ["Đồ thị biểu diễn p theo V là đường thẳng đi qua gốc toạ độ.", false, "p tỉ lệ nghịch với V nên đồ thị là một nhánh hypebol."],
      ["Khi thể tích tăng từ 12 cm<sup>3</sup> lên 24 cm<sup>3</sup>, áp suất tăng 2 lần.", false, `Áp suất giảm 2 lần, từ ${so(p[0])} kPa xuống ${so(p[3])} kPa.`],
      ["Trong quá trình nén, mật độ phân tử khí không đổi vì xilanh kín.", false, "Số phân tử không đổi nhưng thể tích giảm nên mật độ phân tử tăng."]]}; }},
{id: "kh13", bai: 10, muc: 2, dang: "ds", tao: r => {
  const a = r.p([0.15, 0.2, 0.25]), t = [7, 27, 47, 67], V = t.map(x => (x + 273) * a);
  return {p: {a}, de: "Học sinh đo thể tích của một lượng khí trong xilanh có pit-tông dịch chuyển tự do ở các nhiệt độ khác nhau. Lấy T (K) = t (°C) + 273.",
    hinh: bang(["Nhiệt độ (°C)", ...t.map(String)], [["Thể tích (cm<sup>3</sup>)", ...V.map(x => so(x))]]),
    y: [["Số liệu phù hợp với định luật Charles.", true, `Tỉ số V/T ở các lần đo đều bằng ${so(a)} cm<sup>3</sup>/K.`],
      ["Pit-tông dịch chuyển tự do nên áp suất khí trong xilanh coi như không đổi.", true, "Áp suất khí luôn cân bằng với áp suất bên ngoài."],
      [`Ở 87 °C, thể tích khí là ${so(360 * a)} cm<sup>3</sup>.`, true, `V = ${so(a)} × (87 + 273) = ${so(360 * a)} cm<sup>3</sup>.`],
      ["Thể tích khí tỉ lệ thuận với nhiệt độ đo bằng °C.", false, "V tỉ lệ thuận với T (K). Tỉ số V/t theo °C ở các lần đo không bằng nhau."],
      ["Khi nhiệt độ tăng từ 27 °C lên 54 °C, thể tích khí tăng gấp đôi.", false, "Phải dùng kelvin: từ 300 K lên 327 K, thể tích chỉ tăng 1,09 lần."],
      ["Khối lượng riêng của khí tăng khi nhiệt độ tăng.", false, "Khối lượng không đổi, thể tích tăng nên khối lượng riêng giảm."]]}; }},
{id: "kh14", bai: 11, muc: 2, dang: "ds", tao: () => ({
  de: "Một bình thép kín có dung tích không đổi chứa khí lí tưởng. Người ta nung nóng bình.",
  y: [["Áp suất khí trong bình tăng.", true, "Thể tích không đổi thì p tỉ lệ thuận với T."],
    ["Số mol khí trong bình không đổi.", true, "Bình kín nên không có khí ra hay vào."],
    ["Trong hệ toạ độ p – T, đồ thị của quá trình là đoạn thẳng có đường kéo dài đi qua gốc toạ độ.", true, "p/T = hằng số khi thể tích không đổi."],
    ["Khối lượng riêng của khí trong bình giảm.", false, "Khối lượng và thể tích đều không đổi nên khối lượng riêng không đổi."],
    ["Khi nhiệt độ tăng từ 50 °C lên 100 °C, áp suất tăng gấp đôi.", false, "Phải dùng kelvin: từ 323 K lên 373 K, áp suất chỉ tăng khoảng 1,15 lần."],
    ["Khoảng cách trung bình giữa các phân tử khí tăng.", false, "Số phân tử và thể tích không đổi nên khoảng cách trung bình không đổi."]]})},
{id: "kh15", bai: 12, muc: 2, dang: "ds", tao: () => ({
  de: "Xét áp suất và động năng phân tử của khí lí tưởng.",
  y: [["Nhiệt độ tuyệt đối tăng gấp đôi thì động năng tịnh tiến trung bình của phân tử tăng gấp đôi.", true, "Động năng tịnh tiến trung bình bằng 1,5kT, tỉ lệ thuận với T."],
    ["Ở cùng nhiệt độ, phân tử hydrogen chuyển động nhanh hơn phân tử oxygen tính trung bình.", true, "Cùng động năng trung bình, phân tử nhẹ hơn có tốc độ lớn hơn."],
    ["Giữ thể tích và lượng khí không đổi, tăng nhiệt độ thì mỗi va chạm vào thành bình mạnh hơn.", true, "Phân tử chuyển động nhanh hơn nên lực tác dụng khi va chạm lớn hơn."],
    ["Nhiệt độ tuyệt đối tăng gấp đôi thì tốc độ của phân tử tăng gấp đôi.", false, "Bình phương tốc độ mới tăng gấp đôi, tốc độ tăng khoảng 1,41 lần."],
    ["Ở cùng nhiệt độ, khí có phân tử nặng hơn thì động năng tịnh tiến trung bình lớn hơn.", false, "Động năng trung bình chỉ phụ thuộc nhiệt độ."],
    ["Ở 0 °C, các phân tử khí đứng yên.", false, "0 °C là 273 K, phân tử vẫn chuyển động với tốc độ hàng trăm mét mỗi giây."]]})},

/* ───────── VẬN DỤNG: trả lời ngắn ───────── */
{id: "kv01", bai: 8, muc: 3, dang: "ngan", tao: r => {
  const [ten, M, m] = r.p([["oxygen", 32, 16], ["oxygen", 32, 24], ["oxygen", 32, 40], ["nitrogen", 28, 7], ["nitrogen", 28, 21], ["nitrogen", 28, 35], ["carbon dioxide", 44, 11], ["carbon dioxide", 44, 33], ["carbon dioxide", 44, 55]]), n = m / M, dap = n * 6.02;
  return {p: {M, m}, de: `Bình chứa ${m} g khí ${ten} có khối lượng mol ${M} g/mol. Lấy N<sub>A</sub> = ${NA} mol<sup>−1</sup>. Số phân tử khí trong bình là x.10<sup>23</sup>. Tìm x.`,
    dap, sole: 2, dv: "", giai: `Số mol: n = ${m} : ${M} = ${so(n)} mol.<br>Số phân tử: N = n.N<sub>A</sub> = ${so(n)} × ${NA} ≈ ${so(dap, 2)}.10<sup>23</sup>.`}; }},
{id: "kv02", bai: 9, muc: 3, dang: "ngan", tao: r => {
  const [V, v] = r.p([[2, 0.1], [2.4, 0.12], [3, 0.15], [2, 0.08], [2.5, 0.1]]), n = r.p([15, 20, 25, 30, 35]), dap = 1 + n * v / V;
  return {p: {V, v, n}, de: `Một săm xe có dung tích không đổi ${so(V)} lít, chứa sẵn không khí ở áp suất 1,0 atm. Mỗi lần bơm đẩy vào săm ${so(v)} lít không khí ở áp suất 1,0 atm. Coi nhiệt độ không đổi. Sau ${n} lần bơm, áp suất khí trong săm là bao nhiêu atm?`,
    dap, sole: 1, dv: "atm", giai: `Gộp tất cả khí ở 1,0 atm: V<sub>1</sub> = ${so(V)} + ${n} × ${so(v)} = ${so(V + n * v)} lít.<br>Khí bị nén vào săm ${so(V)} lít: p = 1,0 × ${so(V + n * v)} : ${so(V)} ≈ ${so(dap, 1)} atm.`}; }},
{id: "kv03", bai: 9, muc: 3, dang: "ngan", tao: r => {
  const h = r.p([4, 5, 6, 8, 12, 15]), V = r.p([2, 3, 4, 5]), dap = V * (1 + h / 10);
  return {p: {h, V}, de: `Một bọt khí có thể tích ${V} mm<sup>3</sup> ở độ sâu ${h} m nổi lên mặt hồ. Áp suất khí quyển là ${mu("1,0", 5)} Pa, khối lượng riêng của nước là 1000 kg/m<sup>3</sup>, g = 10 m/s<sup>2</sup>. Coi nhiệt độ không đổi. Khi tới sát mặt hồ, bọt khí có thể tích bao nhiêu mm<sup>3</sup>?`,
    dap, sole: 1, dv: "mm³", giai: `Áp suất ở độ sâu ${h} m: p = ${mu("1,0", 5)} + 1000 × 10 × ${h} = ${mu(so(1 + h / 10), 5)} Pa.<br>Đẳng nhiệt: V' = ${V} × ${so(1 + h / 10)} : 1,0 = ${so(dap)} mm<sup>3</sup>.`}; }},
{id: "kv04", bai: 10, muc: 3, dang: "ngan", tao: r => {
  const V = r.p([3, 4, 5, 6]), t1 = r.p([27, 30, 32]), t2 = r.p([2, 4, 6, 10]), dap = V * (t2 + 273) / (t1 + 273);
  return {p: {V, t1, t2}, de: `Quả bóng bay có thể tích ${V} lít ở ${t1} °C được cho vào tủ lạnh ở ${t2} °C. Coi áp suất khí trong bóng không đổi và lượng khí không đổi. Lấy T (K) = t (°C) + 273. Khi khí trong bóng đã lạnh tới ${t2} °C, bóng có thể tích bao nhiêu lít?`,
    dap, sole: 2, dv: "lít", giai: `V<sub>2</sub> = V<sub>1</sub>.T<sub>2</sub>/T<sub>1</sub> = ${V} × ${t2 + 273} : ${t1 + 273} ≈ ${so(dap, 2)} lít.`}; }},
{id: "kv05", bai: 11, muc: 3, dang: "ngan", tao: r => {
  const p = r.p([220, 230, 240, 250]), t1 = r.p([25, 27, 30]), t2 = r.p([45, 50, 55, 60]), dap = p * (t2 + 273) / (t1 + 273);
  return {p: {p, t1, t2}, de: `Trước khi chạy, khí trong lốp ô tô có nhiệt độ ${t1} °C và áp suất ${p} kPa. Sau khi chạy đường dài, nhiệt độ khí trong lốp là ${t2} °C. Coi thể tích lốp không đổi, T (K) = t (°C) + 273. Áp suất khí trong lốp lúc này là bao nhiêu kPa?`,
    dap, sole: 0, dv: "kPa", giai: `Thể tích không đổi: p<sub>2</sub> = p<sub>1</sub>.T<sub>2</sub>/T<sub>1</sub> = ${p} × ${t2 + 273} : ${t1 + 273} ≈ ${so(dap, 0)} kPa.`}; }},
{id: "kv06", bai: 11, muc: 3, dang: "ngan", tao: r => {
  const t = r.p([27, 47, 57]), k = r.p([8, 9, 10]), p = r.p([15, 16, 18, 20]), dap = (t + 273) * p / k;
  return {p: {t, k, p}, de: `Trong kì nén của một động cơ, hỗn hợp khí ban đầu có áp suất ${mu("1,0", 5)} Pa và nhiệt độ ${t} °C bị nén tới thể tích nhỏ hơn ${k} lần, áp suất tăng tới ${mu(p, 5)} Pa. Lấy T (K) = t (°C) + 273. Nhiệt độ của khí cuối kì nén là bao nhiêu kelvin?`,
    dap, sole: 0, dv: "K", giai: `T<sub>1</sub> = ${t + 273} K. Từ pV/T = hằng số:<br>T<sub>2</sub> = T<sub>1</sub> × (p<sub>2</sub>/p<sub>1</sub>) × (V<sub>2</sub>/V<sub>1</sub>) = ${t + 273} × ${p} : ${k} ≈ ${so(dap, 0)} K.`}; }},
{id: "kv07", bai: 11, muc: 3, dang: "ngan", tao: r => {
  const V = r.p([10, 20, 40]), p = r.p([100, 120, 150]), t = r.p([25, 27, 30]), n = p * 100 * V / (8.31 * (t + 273)), dap = n * 0.032;
  return {p: {V, p, t}, de: `Một bình oxygen y tế có dung tích ${V} lít, áp suất khí trong bình là ${mu(p, 5)} Pa ở ${t} °C. Khối lượng mol của oxygen là 32 g/mol, ${RK}, T (K) = t (°C) + 273. Khối lượng oxygen trong bình là bao nhiêu kilôgam?`,
    dap, sole: 1, dv: "kg", giai: `Đổi ${V} lít = ${so(V / 1000)} m<sup>3</sup>, T = ${t + 273} K.<br>n = pV/(RT) = ${mu(p, 5)} × ${so(V / 1000)} : (8,31 × ${t + 273}) ≈ ${so(n, 1)} mol.<br>m = n.M ≈ ${so(n, 1)} × 0,032 ≈ ${so(dap, 1)} kg.`}; }},
{id: "kv08", bai: 12, muc: 3, dang: "ngan", tao: r => {
  const t = r.p([7, 17, 27, 37, 47, 77, 127, 177]), dap = 1.5 * 1.38 * (t + 273) / 100;
  return {p: {t}, de: `Cho ${KB}, T (K) = t (°C) + 273. Động năng tịnh tiến trung bình của phân tử khí ở ${t} °C là x.10<sup>−21</sup> J. Tìm x.`,
    dap, sole: 2, dv: "", giai: `T = ${t + 273} K.<br>W = 1,5kT = 1,5 × ${mu("1,38", "−23")} × ${t + 273} ≈ ${so(dap, 2)}.10<sup>−21</sup> J.`}; }},
{id: "kv09", bai: 12, muc: 3, dang: "ngan", tao: r => {
  const [ten, d] = r.p([["không khí", 1.2], ["không khí", 1.29], ["oxygen", 1.43], ["nitrogen", 1.25], ["carbon dioxide", 1.98]]), p = r.p([1, 1.01]), dap = Math.sqrt(3 * p * 1e5 / d);
  return {p: {d, p}, de: `Ở áp suất ${mu(so(p, 2), 5)} Pa, khí ${ten} có khối lượng riêng ${so(d)} kg/m<sup>3</sup>. Căn bậc hai của trung bình bình phương tốc độ phân tử khí là bao nhiêu m/s?`,
    dap, sole: 0, dv: "m/s", giai: `Áp suất p bằng 1/3 tích của khối lượng riêng và trung bình bình phương tốc độ, nên trung bình bình phương tốc độ là 3p/ρ.<br>v = √(3 × ${mu(so(p, 2), 5)} : ${so(d)}) ≈ ${so(dap, 0)} m/s.`}; }},

/* ───────── VẬN DỤNG: đúng/sai ───────── */
{id: "kv10", bai: 11, muc: 3, dang: "ds", tao: r => {
  const k = r.p([1.5, 2, 3]), V = r.p([2, 4, 6]);
  return {p: {k, V}, de: `Một lượng khí lí tưởng ở trạng thái (1) có p<sub>1</sub> = 100 kPa, V<sub>1</sub> = ${V} lít, T<sub>1</sub> = 300 K. Khí được đun nóng đẳng tích tới trạng thái (2) có T<sub>2</sub> = ${300 * k} K, sau đó dãn đẳng nhiệt tới trạng thái (3) có áp suất 100 kPa.`,
    y: [[`Áp suất ở trạng thái (2) là ${so(100 * k)} kPa.`, true, `Đẳng tích: p<sub>2</sub> = 100 × ${300 * k} : 300 = ${so(100 * k)} kPa.`],
      [`Thể tích ở trạng thái (3) là ${so(V * k)} lít.`, true, `Đẳng nhiệt: V<sub>3</sub> = ${so(100 * k)} × ${V} : 100 = ${so(V * k)} lít.`],
      [`Nhiệt độ ở trạng thái (3) là ${300 * k} K.`, true, "Quá trình từ (2) sang (3) là đẳng nhiệt nên T<sub>3</sub> = T<sub>2</sub>."],
      ["Trong quá trình từ (1) sang (2), khí thực hiện công.", false, "Thể tích không đổi nên khí không thực hiện công."],
      ["Trong quá trình từ (2) sang (3), mật độ phân tử khí tăng.", false, "Thể tích tăng mà số phân tử không đổi nên mật độ giảm."],
      ["Nối thẳng (1) và (3) trên đồ thị p – V, ta được đường đẳng nhiệt.", false, `Hai trạng thái này có cùng áp suất nhưng nhiệt độ khác nhau (300 K và ${300 * k} K).`]]}; }},
{id: "kv11", bai: 9, muc: 3, dang: "ds", tao: r => {
  const C = r.p([240, 360, 480]);
  return {p: {C}, de: "Đồ thị biểu diễn áp suất theo thể tích của một lượng khí xác định trong quá trình đẳng nhiệt.",
    hinh: doThi({duong: [{p: cong(v => C / v, 2, 12)}], diem: [[2, C / 2], [4, C / 4], [6, C / 6]], xm: 12, y0: 0, y1: C / 2 * 1.1, xl: "V (lít)", yl: "p (kPa)", xt: [0, 2, 4, 6, 8, 10, 12], yt: [C / 6, C / 4, C / 2], giong: [[2, C / 2], [4, C / 4], [6, C / 6]]}),
    y: [[`Khi thể tích khí là 8 lít, áp suất khí là ${so(C / 8)} kPa.`, true, `pV = ${C} kPa.lít nên p = ${C} : 8 = ${so(C / 8)} kPa.`],
      [`Muốn áp suất là ${so(C / 3)} kPa thì thể tích khí phải là 3 lít.`, true, `V = ${C} : ${so(C / 3)} = 3 lít.`],
      ["Từ V = 2 lít đến V = 6 lít, mật độ phân tử khí giảm 3 lần.", true, "Số phân tử không đổi, thể tích tăng 3 lần."],
      ["Từ V = 2 lít đến V = 4 lít, động năng trung bình của phân tử khí giảm 2 lần.", false, "Nhiệt độ không đổi nên động năng trung bình của phân tử không đổi."],
      ["Áp suất của khí tỉ lệ thuận với thể tích.", false, "Đồ thị là nhánh hypebol: p tỉ lệ nghịch với V."],
      ["Nếu làm lại với cùng lượng khí ở nhiệt độ cao hơn thì đường đẳng nhiệt nằm gần gốc toạ độ hơn.", false, "Nhiệt độ cao hơn thì tích pV lớn hơn, đường đẳng nhiệt nằm xa gốc toạ độ hơn."]]}; }},
{id: "kv12", bai: 10, muc: 3, dang: "ds", tao: r => {
  const t = r.p([87, 102, 127]), V = r.p([1500, 2000, 2500]), T = t + 273, d = 360 / T;
  return {p: {t, V}, de: `Khinh khí cầu có dung tích không đổi ${V} m<sup>3</sup>, miệng hở ở phía dưới nên áp suất khí bên trong luôn bằng bên ngoài. Không khí bên ngoài ở 27 °C có khối lượng riêng 1,2 kg/m<sup>3</sup>. Đốt nóng để không khí bên trong đạt ${t} °C. Lấy T (K) = t (°C) + 273.`,
    y: [["Khi được đốt nóng, một phần không khí thoát ra ngoài qua miệng khí cầu.", true, "Áp suất không đổi, khí nở ra mà dung tích không đổi nên phần dư thoát ra."],
      [`Khối lượng riêng của không khí nóng bên trong là ${so(d)} kg/m<sup>3</sup>.`, true, `Cùng áp suất, khối lượng riêng tỉ lệ nghịch với T: 1,2 × 300 : ${T} = ${so(d)} kg/m<sup>3</sup>.`],
      [`Khối lượng không khí đã thoát ra là ${so(V * (1.2 - d))} kg.`, true, `${V} × (1,2 − ${so(d)}) = ${so(V * (1.2 - d))} kg.`],
      ["Áp suất không khí bên trong tăng vì nhiệt độ tăng.", false, "Miệng khí cầu hở nên áp suất bên trong bằng áp suất bên ngoài."],
      ["Khối lượng không khí bên trong khí cầu không đổi.", false, "Một phần không khí đã thoát ra ngoài."],
      ["Muốn khí cầu nâng được nhiều hơn thì phải làm nguội không khí bên trong.", false, "Phải đốt nóng thêm để khối lượng riêng của không khí bên trong nhỏ hơn nữa."]]}; }},
{id: "kv13", bai: 12, muc: 3, dang: "ds", tao: r => {
  const n = r.p([0.5, 2, 3]), T = r.p([300, 400]), W = 1.5 * 1.38 * T / 100;
  return {p: {n, T}, de: `Bình kín chứa ${so(n)} mol khí helium ở nhiệt độ ${T} K. Lấy ${KB}, N<sub>A</sub> = ${NA} mol<sup>−1</sup>. Coi khí là khí lí tưởng.`,
    y: [[`Số nguyên tử helium trong bình là ${mu(so(n * 6.02), 23)}.`, true, `N = ${so(n)} × ${NA} = ${mu(so(n * 6.02), 23)}.`],
      [`Động năng tịnh tiến trung bình của một nguyên tử helium là ${mu(so(W), "−21")} J.`, true, `W = 1,5kT = 1,5 × ${mu("1,38", "−23")} × ${T} = ${mu(so(W), "−21")} J.`],
      [`Muốn động năng trung bình này tăng gấp đôi, phải tăng nhiệt độ lên ${2 * T} K.`, true, "Động năng tịnh tiến trung bình tỉ lệ thuận với T."],
      ["Nếu thay helium bằng cùng số mol khí neon ở cùng nhiệt độ thì áp suất khí trong bình lớn hơn.", false, "p = nRT/V không phụ thuộc loại khí nên áp suất không đổi."],
      ["Bơm thêm helium cùng nhiệt độ vào bình thì động năng trung bình của mỗi nguyên tử tăng.", false, "Nhiệt độ không đổi nên động năng trung bình không đổi. Áp suất mới tăng."],
      ["Mọi nguyên tử helium trong bình đều có động năng bằng giá trị trung bình.", false, "Tốc độ các nguyên tử khác nhau, đó chỉ là giá trị trung bình."]]}; }},
{id: "kv14", bai: 11, muc: 3, dang: "ds", tao: r => {
  const p1 = r.p([100, 120, 150]), k = r.p([0.4, 0.5, 0.6]), m = r.p([4, 5, 8]), p2 = p1 * k;
  return {p: {p1, k, m}, de: `Một bình khí nén của thợ hàn có dung tích không đổi, chứa ${m} kg oxygen ở áp suất ${so(p1)} atm. Sau một thời gian sử dụng, áp suất còn ${so(p2)} atm. Coi nhiệt độ bình không đổi và khí là khí lí tưởng.`,
    y: [[`Khối lượng oxygen còn lại trong bình là ${so(m * k)} kg.`, true, `Cùng V và T, khối lượng khí tỉ lệ thuận với áp suất: ${m} × ${so(p2)} : ${so(p1)} = ${so(m * k)} kg.`],
      [`Đã dùng ${so((1 - k) * 100)}% lượng oxygen ban đầu.`, true, `Phần đã dùng: 1 − ${so(p2)} : ${so(p1)} = ${so(1 - k)}, tức ${so((1 - k) * 100)}%.`],
      ["Mật độ phân tử khí trong bình đã giảm.", true, "Số phân tử giảm mà dung tích không đổi."],
      ["Có thể áp dụng định luật Boyle cho lượng khí trong bình trước và sau khi dùng.", false, "Định luật Boyle chỉ áp dụng cho một lượng khí xác định. Ở đây lượng khí đã thay đổi."],
      ["Động năng trung bình của phân tử oxygen trong bình đã giảm.", false, "Nhiệt độ không đổi nên động năng trung bình của phân tử không đổi."],
      [`Thể tích khí trong bình chỉ còn ${so(k * 100)}% dung tích bình.`, false, "Khí luôn chiếm toàn bộ dung tích bình."]]}; }},

/* ───────── VẬN DỤNG: nhiều lựa chọn ───────── */
{id: "kv15", bai: 9, muc: 3, dang: "chon", tao: r => {
  const k = r.p([1.5, 2, 2.5, 3]);
  return {p: {k}, de: `Một quả bóng nhỏ chứa khí được kéo từ mặt hồ xuống sâu. Áp suất khí quyển là ${mu("1,0", 5)} Pa, khối lượng riêng của nước là 1000 kg/m<sup>3</sup>, g = 10 m/s<sup>2</sup>. Coi nhiệt độ không đổi, bỏ qua lực căng của vỏ bóng. Ở độ sâu nào thể tích bóng giảm ${so(k)} lần so với ở mặt hồ?`,
    chon: [[`${so(10 * (k - 1))} m.`], [`${so(10 * k)} m.`, "Em quên áp suất khí quyển đã có sẵn ở mặt hồ."], [`${so(10 * (k + 1))} m.`, "Em cộng thêm áp suất khí quyển. Phải trừ đi."], [`${so(100 * (k - 1))} m.`, "Mỗi 10 m nước gây áp suất 1000 × 10 × 10 = 10<sup>5</sup> Pa."]],
    giai: `Thể tích giảm ${so(k)} lần thì áp suất tăng ${so(k)} lần: p = ${mu(so(k), 5)} Pa.<br>Phần do nước: ρgh = ${mu(so(k - 1), 5)} Pa, suy ra h = ${so(10 * (k - 1))} m.`}; }},
{id: "kv16", bai: 10, muc: 3, dang: "chon", tao: r => {
  const x = r.p([10, 20, 30, 40]), T = 300 * (1 + x / 100);
  return {p: {x}, de: `Một lượng khí ở 27 °C được đun nóng ở áp suất không đổi cho tới khi thể tích tăng thêm ${x}%. Lấy T (K) = t (°C) + 273. Nhiệt độ của khí lúc này là`,
    chon: [[`${so(T - 273)} °C.`], [`${so(27 * (1 + x / 100), 1)} °C.`, "Em tăng nhiệt độ Celsius theo phần trăm. Phải tính với kelvin."], [`${so(T)} °C.`, "Đó là nhiệt độ tính bằng kelvin, em quên đổi về °C."], [`${27 + x} °C.`, "Phần trăm thể tích không cộng trực tiếp vào nhiệt độ được."]],
    giai: `T<sub>1</sub> = 300 K. V tăng thêm ${x}% nên T<sub>2</sub> = 300 × ${so(1 + x / 100)} = ${so(T)} K.<br>t<sub>2</sub> = ${so(T)} − 273 = ${so(T - 273)} °C.`}; }},
{id: "kv17", bai: 10, muc: 3, dang: "chon", tao: r => {
  const k = r.b(), a = k ? 1 : 2, b = k ? 2 : 1;
  return {de: "Hai đường đẳng áp của cùng một lượng khí, ứng với áp suất p<sub>1</sub> và p<sub>2</sub>, được vẽ trong hệ toạ độ V – T. Kết luận nào đúng?",
    hinh: doThi({duong: [{p: [[150, 6], [400, 16]], ten: "p" + "₁₂"[a - 1], o: [408, 16]}, {p: [[150, 3], [400, 8]], ten: "p" + "₁₂"[b - 1], o: [408, 8]}], net: [[[0, 0], [150, 6]], [[0, 0], [150, 3]]], xm: 450, y0: 0, y1: 18, xl: "T (K)", yl: "V (lít)", xt: [0, 100, 200, 300, 400], yt: [4, 8, 12, 16]}),
    chon: [[`p<sub>${b}</sub> = 2p<sub>${a}</sub>`], [`p<sub>${a}</sub> = 2p<sub>${b}</sub>`, "Ở cùng nhiệt độ, thể tích lớn hơn thì áp suất nhỏ hơn."], [`p<sub>1</sub> = p<sub>2</sub>`, "Cùng lượng khí và cùng áp suất thì hai đường phải trùng nhau."], [`p<sub>${b}</sub> = 4p<sub>${a}</sub>`, "Ở cùng nhiệt độ, thể tích gấp 2 lần thì áp suất nhỏ hơn 2 lần, không phải 4 lần."]],
    giai: `Ở 400 K, đường p<sub>${a}</sub> có V = 16 lít, đường p<sub>${b}</sub> có V = 8 lít. Cùng nhiệt độ thì pV không đổi, nên p<sub>${b}</sub> lớn gấp 2 lần p<sub>${a}</sub>.`}; }},
{id: "kv18", bai: 12, muc: 3, dang: "chon", tao: r => {
  const [A, Ma, B, Mb] = r.p([["hydrogen", 2, "oxygen", 32], ["helium", 4, "oxygen", 32], ["helium", 4, "methane", 16], ["hydrogen", 2, "helium", 4], ["hydrogen", 2, "nitrogen", 28]]), k = Math.sqrt(Mb / Ma);
  return {p: {Ma, Mb}, de: `Khí ${A} (M = ${Ma} g/mol) và khí ${B} (M = ${Mb} g/mol) ở cùng nhiệt độ. Căn bậc hai của trung bình bình phương tốc độ của phân tử ${A} lớn hơn của phân tử ${B} khoảng`,
    chon: [[`${so(k, 2)} lần.`], [`${so(k * k, 2)} lần.`, "Đó là tỉ số của bình phương tốc độ. Em cần lấy căn bậc hai."], [`${so(k * k * k * k, 2)} lần.`, "Em bình phương tỉ số khối lượng. Phải lấy căn bậc hai."], ["1,00 lần.", "Hai loại phân tử có cùng động năng trung bình, nhưng khối lượng khác nhau nên tốc độ khác nhau."]],
    giai: `Cùng nhiệt độ thì cùng động năng trung bình, nên bình phương tốc độ tỉ lệ nghịch với khối lượng.<br>Tỉ số tốc độ: √(${Mb} : ${Ma}) ≈ ${so(k, 2)}.`}; }},
{id: "kv19", bai: 11, muc: 3, dang: "chon", tao: r => {
  const t1 = r.p([7, 12, 17]), t2 = r.p([32, 35, 37, 42]), x = (1 - (t1 + 273) / (t2 + 273)) * 100, f = v => so(v, 1) + "%.";
  return {p: {t1, t2}, de: `Một phòng học không kín, sáng sớm có nhiệt độ ${t1} °C, tới trưa là ${t2} °C. Áp suất không khí trong phòng không đổi. Lấy T (K) = t (°C) + 273. Phần không khí đã thoát ra khỏi phòng chiếm bao nhiêu phần trăm lượng không khí ban đầu?`,
    chon: [[f(x)], [f((1 - t1 / t2) * 100), "Em dùng nhiệt độ Celsius. Phải đổi sang kelvin."], [f(100 - x), "Đó là phần không khí còn lại trong phòng."], ["0,0%.", "Phòng không kín và áp suất không đổi, nên khi nóng lên một phần khí phải thoát ra."]],
    giai: `p và V không đổi nên số mol tỉ lệ nghịch với T.<br>Phần còn lại: ${t1 + 273} : ${t2 + 273} ≈ ${so(1 - x / 100, 3)}. Phần thoát ra ≈ ${so(x, 1)}%.`}; }}
);
