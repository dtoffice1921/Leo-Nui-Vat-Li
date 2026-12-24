/* Luật chơi, giao diện và lưu tiến độ (chỉ trong máy người chơi, không gửi đi đâu) */
{
const $ = s => document.querySelector(s), KHOA = "leo-nui-vat-li:nhiet12:v1", THEO = Object.fromEntries(CAU_HOI.map(q => [q.id, q]));
const doc = () => { try { return JSON.parse(localStorage.getItem(KHOA)) || {}; } catch { return {}; } };
/* Tiến độ bản 2: mỗi ngọn núi giữ riêng lượt đang leo, chặng cao nhất, số lần lên đỉnh. Bản đầu chỉ có một ngọn núi, nay là núi của chương Vật lí nhiệt. */
const nangCap = k => {
  if (!k.nui) { k = {nui: {nhiet: {luot: k.luot || null, cao: k.cao ? DO_CAO_CU.filter(h => h <= k.cao).length - 1 : 0, dinh: k.dinh || 0}}, gap: k.gap || {}, tieng: k.tieng !== false}; }
  for (const n of NUI) k.nui[n.id] = Object.assign({luot: null, cao: 0, dinh: 0}, k.nui[n.id]);
  return Object.assign({gap: {}, tieng: true}, k);
};
let kho = nangCap(window.claude?.hot?.data?.kho || doc()), nui = NUI[0], cua = kho.nui[nui.id];      // nui: ngọn núi đang mở; cua: tiến độ của ngọn núi đó
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(kho)); } catch { /* máy chặn lưu: vẫn chơi bình thường */ } };
window.claude?.hot?.snapshot?.(() => ({kho}));
let L = null, cau = null, chon = null, tt = "";                       // L: lượt chơi; cau: câu đang hiện; chon: phần học sinh chọn
const hat = () => Math.floor(Math.random() * 2 ** 31);

/* ── Âm thanh tự tạo ── */
let ac;
const not = (f, t, d, k = "triangle", v = .12) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = k; o.frequency.setValueAtTime(f, s); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .015); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d + .05); return o; };
const TIENG = {
  dung: () => [392, 494, 587, 784].forEach((f, i) => not(f, i * .11, .22)),
  sai: () => { const o = not(330, 0, .6, "sine", .16); o.frequency.exponentialRampToValueAtTime(110, ac.currentTime + .55); },
  giu: () => [440, 440].forEach((f, i) => not(f, i * .16, .16, "sine")),
  tram: () => [523, 659, 784, 1047].forEach((f, i) => not(f, .5 + i * .13, .4)),
  dinh: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => { not(f, .3 + i * .17, .42); not(f / 2, .3 + i * .17, .42, "sine", .08); }),
  het: () => [392, 330, 262].forEach((f, i) => not(f, i * .24, .5, "sine"))
};
const keu = t => { if (!kho.tieng) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume?.(); TIENG[t](); } catch { /* không có âm thanh cũng không sao */ } };

/* ── Chọn câu ── */
function chonCau() {
  const cuoi = L.chang === nui.n - 1, den = L.cho.filter(c => cuoi || c.han <= L.so);
  if (den.length) return {id: den[0].id, hat: hat(), lai: true};
  const y = nui.yeu(L.chang), cho = new Set(L.cho.map(c => c.id)), hop = q => q.muc === y.muc && y.chuong.includes(chuongCua(q.bai)) && !cho.has(q.id);
  let ds = CAU_HOI.filter(q => hop(q) && !L.qua.includes(q.id));
  if (!ds.length) ds = CAU_HOI.filter(hop);
  const dem = f => L.qua.filter(id => f(THEO[id].bai)).length;
  const diem = q => (q.dang === y.dang ? 0 : 20) + dem(b => b === q.bai) * 3 + (y.chuong.length > 1 ? dem(b => chuongCua(b) === chuongCua(q.bai)) * 5 : 0) + Math.min(4, kho.gap[q.id] || 0) * 1.6 + Math.random();
  return {id: ds.map(q => [diem(q), q.id]).sort((a, b) => a[0] - b[0])[0][1], hat: hat(), lai: false};
}
function dungCau(c) {
  const q = THEO[c.id], r = xucXac(c.hat), b = q.tao(r);
  if (q.dang === "chon") b.chon = r.x(b.chon.map(([t, g], i) => ({t, g, dung: i === 0})));
  if (q.dang === "ds") b.y = r.x(b.y).slice(0, 4).map(([t, k, g]) => ({t, k, g}));
  return {...b, ...c, q};
}

/* ── Màn hình ── */
const TIM = '<path d="M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z"/>';
function hud() {
  const c = L.chang, dinh = c === nui.n, cao = nui.cao?.(c);
  $("#ten").textContent = nui.ten; $("#cao").textContent = dinh ? "Đỉnh núi" : `Chặng ${c + 1}/${nui.n}`;
  $("#soi").innerHTML = cao ? `${dinh ? "" : nui.phan(c) + ", "}${docCao(cao)} m<br>Nước sôi ở ${Math.round(nhietSoi(cao))} °C` : ""; $("#soi").hidden = !cao;
  $("#tim").innerHTML = Array.from({length: nui.mang}, (_, i) => `<svg viewBox="0 0 24 24" class="${i < L.mang ? "" : "het"}">${TIM}</svg>`).join(""); $(".phai").classList.toggle("nhieu", nui.mang > 3); $("#tim").setAttribute("aria-label", `Còn ${L.mang} mạng`);
}
const nhan = () => `<div class="nhan"><b class="m${cau.q.muc}">${MUC[cau.q.muc]}</b>${cau.lai ? "<i>Gặp lại câu đã sai</i>" : ""}<span>Bài ${cau.q.bai}. ${BAI[cau.q.bai].ten}</span></div>`;
const goi = {ngan: d => `<p class="lam">${["Làm tròn kết quả đến hàng đơn vị.", "Làm tròn kết quả đến chữ số hàng phần mười.", "Làm tròn kết quả đến chữ số hàng phần trăm."][d]}</p>`};

function veCau(kq) {
  const q = cau.q, xong = !!kq; let h = "";
  if (q.dang === "chon") h = `<div class="pa">${cau.chon.map((c, i) => `<button type="button" data-i="${i}" aria-pressed="${chon === i}" class="${xong ? c.dung ? "ok" : chon === i ? "no" : "" : ""}" ${xong ? "disabled" : ""}><span>${"ABCD"[i]}</span><span>${c.t}</span></button>`).join("")}</div>`;
  if (q.dang === "ds") h = `<p class="lam">Chọn Đúng hoặc Sai cho từng ý.</p>${cau.y.map((y, i) => `<div class="y"><span>${"abcd"[i]}) ${y.t}</span>${xong ? `<b>${y.k ? "Đúng" : "Sai"}</b><small><b class="${chon[i] === y.k ? "ok" : "no"}">${chon[i] === y.k ? "Em chọn đúng." : `Em chọn ${chon[i] ? "Đúng" : "Sai"}, chưa đúng.`}</b> ${y.g}</small>` : `<span class="cap" role="group" aria-label="Ý ${"abcd"[i]}">${[true, false].map(v => `<button type="button" data-y="${i}" data-v="${v}" aria-pressed="${chon[i] === v}">${v ? "Đúng" : "Sai"}</button>`).join("")}</span>`}</div>`).join("")}`;
  if (q.dang === "ngan") h = goi.ngan(cau.sole);
  $("#go").innerHTML = q.dang !== "ngan" ? "" : `<p class="loi" id="loi" role="alert"></p><div class="nhap"><input id="o" inputmode="none" autocomplete="off" aria-label="Đáp số" placeholder="Đáp số" value="${chon}" ${xong ? `disabled class="${kq.dung ? "ok" : "no"}"` : ""} maxlength="9"><span>${cau.dv}</span></div>${xong ? "" : `<div class="phim">${["1", "2", "3", "4", "5", "⌫", "6", "7", "8", "9", "0", ","].map(k => `<button type="button" data-k="${k}" ${k === "⌫" ? 'aria-label="Xoá một kí tự"' : k === "," ? 'aria-label="Dấu phẩy"' : ""}>${k}</button>`).join("")}</div>`}`;
  document.body.classList.toggle("go", q.dang === "ngan" && !xong);
  $("#cuon").innerHTML = (kq?.html || "") + nhan() + `<p class="de">${cau.de}</p>` + (cau.hinh || "") + h;
  $("#cuon").scrollTop = 0;
}
function hoiCau() {
  document.body.className = "choi"; $("#chonnui").hidden = $("#dau").hidden = true; $("#hud").hidden = $("#bang").hidden = false;
  if (!L.cau) { L.cau = chonCau(); L.so++; luu(); }
  cau = dungCau(L.cau); chon = {chon: null, ds: [null, null, null, null], ngan: ""}[cau.q.dang]; tt = "hoi";
  hud(); veCau(); nut("Trả lời", true);
  requestAnimationFrame(() => Canh.bay(Canh.gan(L.chang), 500));
}
const nut = (t, khoa) => { $("#nut").textContent = t; $("#nut").disabled = khoa; };
const duocTra = () => cau.q.dang === "chon" ? chon !== null : cau.q.dang === "ds" ? !chon.includes(null) : chon !== "";

/* ── Chấm và di chuyển ── */
async function tra() {
  const d = cau.q.dang; let so4 = null, dung;
  if (d === "ngan") {
    const v = docSo(chon);
    if (v === null) { $("#loi").textContent = "Đáp số chưa đúng dạng số. Ví dụ: 12,5. Em sửa lại nhé, chưa bị trừ mạng."; return; }
    dung = dungSo(v, cau.dap, cau.sole);
  } else if (d === "chon") dung = cau.chon[chon].dung;
  else { so4 = cau.y.filter((y, i) => y.k === chon[i]).length; dung = so4 === 4; }
  const id = cau.id, bai = cau.q.bai, tu = L.chang, giu = so4 === 3, san = sanCua(nui, tu);
  if (!cau.lai && !(tu in (L.diem ||= {}))) L.diem[tu] = d === "ds" ? [0, .1, .25, .5, 1][so4] : dung ? .25 : 0;      // điểm theo thang đề tốt nghiệp, chỉ tính câu trả lời đầu tiên ở mỗi chặng
  kho.gap[id] = (kho.gap[id] || 0) + 1; if (!L.qua.includes(id)) L.qua.push(id);
  const b = L.bai[bai] ||= [0, 0]; b[1]++; if (dung) b[0]++;
  L.cho = L.cho.filter(c => c.id !== id); if (!dung) L.cho.push({id, han: L.so + 2});
  let y2 = "", hoi = false;
  if (dung) {
    if (cau.lai) { L.go++; if (L.mang < nui.mang) { L.mang++; hoi = true; } }
    if (tu === nui.n - 1 && L.cho.length) y2 = `Còn ${L.cho.length} câu từng sai phải làm lại rồi mới lên đỉnh được.`;
    else if (nui.phan && cau.lai) y2 = "Đây là câu gỡ lại nên em chưa lên chặng mới."; else L.chang++;      // núi tốt nghiệp: đủ 28 câu của đề, câu gỡ lại không thay cho câu nào
  } else if (!giu) { L.mang--; if (tu > san) L.chang--; }
  if (!dung) { const s = L.sai.findIndex(s => s.id === id); if (s >= 0) L.sai.splice(s, 1); L.sai.push({id, hat: cau.hat}); }
  if (dung && L.chang === nui.n) L.thang = true;
  if (L.mang <= 0) L.het = true;
  cua.cao = Math.max(cua.cao, L.chang); if (L.thang) cua.dinh++;
  L.cau = null; luu();

  const len = L.chang > tu, tram = len && nui.tram[L.chang];
  const tieu = dung ? (L.thang ? "Đúng rồi, em lên tới đỉnh!" : tram ? `Đúng rồi, em tới ${tram}!` : len ? "Đúng rồi, lên một chặng!" : "Đúng rồi!") : giu ? "Đúng 3 trên 4 ý, em đứng yên tại chỗ" : L.chang < tu ? "Chưa đúng, tụt xuống một chặng" : "Chưa đúng, mất một mạng";
  const phu = [so4 !== null && !dung && !giu ? `Em đúng ${so4} trên 4 ý.` : "", giu ? "Không mất mạng. Câu này sẽ quay lại." : !dung && L.mang > 0 ? (L.chang === tu ? tu ? "Trạm nghỉ giữ em lại nên không bị tụt. " : "" : "") + `Còn ${L.mang} mạng. Câu này sẽ quay lại, làm đúng thì hồi 1 mạng.` : "", hoi ? "Làm đúng câu từng sai nên em được hồi 1 mạng." : "", tram ? "Từ đây có sai cũng không tụt xuống dưới chỗ này." : "", y2].filter(Boolean).join(" ");
  const saiChon = d === "chon" && !dung ? `<p><b>Em chọn:</b> ${cau.chon[chon].t.replace(/\.$/, "")}. ${cau.chon[chon].g}</p>` : d === "ngan" && !dung ? `<p><b>Đáp số:</b> ${VN(cau.dap, cau.sole)} ${cau.dv}</p>` : "";
  const html = `<section class="kq ${dung ? "" : giu ? "giu" : "sai"}" role="status"><h2>${tieu}</h2>${phu ? `<p class="gi">${phu}</p>` : ""}${saiChon}${cau.giai ? `<p><b>Lời giải.</b> ${cau.giai}</p>` : ""}</section>`;
  tt = "di"; veCau({dung, html}); document.body.classList.add("xong");
  hud(); nut(L.thang || L.het ? "Xem kết quả" : "Leo tiếp", true);
  keu(dung ? "dung" : giu ? "giu" : "sai"); if (tram) keu("tram"); if (L.thang) keu("dinh");
  await new Promise(r => requestAnimationFrame(r));
  if (!dung || L.chang !== tu) await Canh.di(L.chang); Canh.toMoc(L.chang); if (L.thang) Canh.hoa();
  if (L.het) keu("het");
  tt = "xem"; nut($("#nut").textContent, false);
}
const VN = (x, d) => so(x, d);

/* ── Màn kết ── */
function ket() {
  tt = "ket"; document.body.className = "choi xong"; $("#chonnui").hidden = $("#dau").hidden = true; $("#hud").hidden = $("#bang").hidden = false; hud();
  const tong = Object.values(L.bai).reduce((a, [d, t]) => [a[0] + d, a[1] + t], [0, 0]), bai = Object.entries(L.bai).map(([b, [d, t]]) => ({b, d, t, k: d / t})).sort((a, b) => a.k - b.k || b.t - a.t);
  const yeu = bai.filter(x => x.k < .7), du = nui.phan && Object.keys(L.diem || {}).length === nui.n, diem = du && Object.values(L.diem).reduce((a, x) => a + x, 0), san = sanCua(nui, L.chang);
  $("#go").innerHTML = ""; $("#cuon").innerHTML = `<div id="ket"><h2>${L.thang ? `Em đã lên đỉnh ${nui.ten}` : `Hết mạng ở chặng ${L.chang + 1} trên ${nui.n}`}</h2>
  <p class="lon">${L.thang ? (L.sai.length ? "Những câu từng sai em đều đã gỡ được trước khi lên đỉnh." : "Em không sai câu nào. Lượt sau câu hỏi và số liệu sẽ khác.") : `Xem lại phần cần ôn bên dưới rồi leo tiếp nhé.`}</p>
  <div class="ba"><div><b>${tong[0]}/${tong[1]}</b>câu đúng</div><div><b>${du ? so(+diem.toFixed(2)) : `${L.chang}/${nui.n}`}</b>${du ? "điểm" : "chặng"}</div><div><b>${L.go}</b>câu sai đã gỡ</div></div>${du ? `<p class="lam">Điểm tính theo thang 10 của đề tốt nghiệp, chỉ lấy câu trả lời đầu tiên ở mỗi chặng.</p>` : ""}
  <h3>${yeu.length ? "Phần cần ôn đứng đầu danh sách" : "Kết quả theo từng bài"}</h3>${bai.map(x => `<div class="bb ${x.k < .7 ? "yeu" : ""}"><span>Bài ${x.b}. ${BAI[x.b].ten}</span><b>${x.d}/${x.t}</b><u><i style="width:${Math.max(3, x.k * 100)}%"></i></u>${x.k < .7 ? `<p>${BAI[x.b].nho}</p>` : ""}</div>`).join("")}
  ${L.sai.length ? `<h3>Những câu em đã sai</h3>${L.sai.map(s => { const c = dungCau(s); return `<details><summary>${c.de}</summary><div>${c.hinh || ""}${c.q.dang === "ds" ? c.y.map(y => `<p><b>${y.k ? "Đúng" : "Sai"}:</b> ${y.t} ${y.g}</p>`).join("") : `<p><b>Đáp án:</b> ${c.q.dang === "chon" ? c.chon.find(x => x.dung).t : VN(c.dap, c.sole) + " " + c.dv}</p><p>${c.giai}</p>`}</div></details>`; }).join("")}` : ""}
  ${L.het && san ? '<button type="button" class="nut phu" data-lam="lai">Leo lại từ chân núi</button>' : ""}<button type="button" class="nut phu" data-lam="ve">Chọn núi khác</button></div>`;
  $("#cuon").scrollTop = 0;
  nut(L.het && san ? `Leo tiếp từ ${nui.tram[san]}` : "Leo lượt mới", false);
}
const moi = () => ({chang: 0, mang: nui.mang, so: 0, cho: [], qua: [], bai: {}, sai: [], go: 0, diem: {}, cau: null, het: false, thang: false});
function batDau(l) { cua.luot = L = l; luu(); Canh.mo(nui); Canh.svg.querySelector("#hat").innerHTML = ""; Canh.dat(L.chang); Canh.toMoc(L.chang); hoiCau(); }
const doDang = c => c.luot && !c.luot.het && !c.luot.thang && c.luot.so > 0;
function moNui(id) {                                                  // màn hình đầu của một ngọn núi
  nui = nuiCua(id); cua = kho.nui[id]; tt = "dau"; document.body.className = ""; $("#dau").hidden = false; $("#chonnui").hidden = $("#hud").hidden = $("#bang").hidden = true;
  const l = cua.luot, do_ = doDang(cua), tr = Object.keys(nui.tram).length;
  $("#tenNui").textContent = nui.ten; $("#monNui").textContent = nui.mon;
  $("#luat1").textContent = nui.phan ? "28 chặng theo đề tốt nghiệp: 18 câu nhiều lựa chọn, 4 câu đúng/sai, 6 câu trả lời ngắn." : nui.n === 16 ? `Hai đỉnh, 16 chặng: 8 chặng đầu ${CHUONG[nui.yeu(0).chuong[0]]}, 8 chặng sau ${CHUONG[nui.yeu(8).chuong[0]]}.` : "Trả lời đúng thì leo một chặng. Có 12 chặng, càng lên càng khó.";
  $("#luat2").textContent = `Trả lời sai thì tụt xuống và mất 1 trong ${nui.mang} mạng.`;
  $("#tiep").hidden = !do_; if (do_) $("#tiep").textContent = `Leo tiếp chặng ${l.chang + 1}`;
  $("#moi").textContent = do_ ? "Leo lượt mới" : "Bắt đầu leo"; $("#moi").className = do_ ? "nut phu" : "nut";
  $("#kyluc").hidden = !cua.cao; $("#kyluc").textContent = cua.dinh ? `Đã lên đỉnh ${cua.dinh} lần` : `Cao nhất: qua ${cua.cao} trên ${nui.n} chặng`;
  Canh.mo(nui); Canh.svg.querySelector("#hat").innerHTML = ""; Canh.dat(do_ ? l.chang : nui.n * .84, 1.7); Canh.toMoc(do_ ? l.chang : 0);
  requestAnimationFrame(() => Canh.quay(...Canh.toanCanh()));
}
function veChon() {                                                   // màn hình chính: chọn núi
  tt = "chon"; document.body.className = "chonnui"; $("#chonnui").hidden = false; $("#dau").hidden = $("#hud").hidden = $("#bang").hidden = true;
  $("#nuiDs").innerHTML = ["totnghiep", "hk1", "hk2", "nhiet", "tu", "khi", "hatnhan"].map(id => {
    const n = nuiCua(id), c = kho.nui[id], td = doDang(c) ? `Đang ở chặng ${c.luot.chang + 1}/${n.n}` : c.dinh ? `Đã lên đỉnh ${c.dinh} lần` : c.cao ? `Cao nhất ${c.cao}/${n.n} chặng` : `${n.n} chặng`;
    return `<button type="button" class="ngon" id="nui-${id}" data-nui="${id}"><span class="hinh">${veNho(id, c.dinh)}</span><span class="bang2"><b>${n.ten}</b><span>${n.mon}</span><i class="${doDang(c) || c.dinh ? "co" : ""}">${td}</i></span></button>`; }).join("");
}
const tiengHinh = () => { $("#tieng").innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>${kho.tieng ? '<path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>' : '<path d="M17 9.500l5 5M22 9.500l-5 5"/>'}</svg>`; $("#tieng").setAttribute("aria-label", kho.tieng ? "Tắt âm thanh" : "Bật âm thanh"); };

/* ── Sự kiện ── */
const go = k => { if (tt !== "hoi" || cau.q.dang !== "ngan") return; $("#loi").textContent = ""; chon = k === "⌫" ? chon.slice(0, -1) : chon.length < 9 ? chon + k : chon; $("#o").value = chon; nut("Trả lời", !duocTra()); };
$("#cuon").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.lam === "lai") return batDau(moi()); if (b.dataset.lam === "ve") return veChon();
  if (tt !== "hoi") return;
  if (b.dataset.i) { chon = +b.dataset.i; b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); }
  if (b.dataset.y) { chon[+b.dataset.y] = b.dataset.v === "true"; b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); }
  nut("Trả lời", !duocTra());
});
$("#go").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) go(b.dataset.k); });
$("#go").addEventListener("input", e => { if (e.target.id === "o") { chon = e.target.value; $("#loi").textContent = ""; nut("Trả lời", !duocTra()); } });
$("#go").addEventListener("keydown", e => { if (e.target.id === "o" && e.key === "Enter" && duocTra()) tra(); });
$("#nut").onclick = () => {
  if (tt === "hoi" && duocTra()) return tra();
  if (tt === "xem") return L.thang || L.het ? ket() : (document.body.classList.remove("xong"), hoiCau());
  if (tt === "ket") { const san = sanCua(nui, L.chang); if (L.het && san) { return batDau({...moi(), chang: san, qua: L.qua, diem: Object.fromEntries(Object.entries(L.diem || {})), cho: L.cho.map(c => ({...c, han: 2}))}); } return batDau(moi()); }
};
$("#moi").onclick = () => { if (!$("#tiep").hidden) $("#hoi").hidden = false; else batDau(moi()); };
$("#tiep").onclick = () => batDau(cua.luot);
$("#nuiDs").addEventListener("click", e => { const b = e.target.closest("[data-nui]"); if (b) moNui(b.dataset.nui); });
$("#vechon").onclick = veChon;
$("#boOk").onclick = () => { $("#hoi").hidden = true; batDau(moi()); }; $("#boKhong").onclick = () => $("#hoi").hidden = true;
$("#ve").onclick = () => { if (tt !== "di") veChon(); };
$("#tieng").onclick = () => { kho.tieng = !kho.tieng; luu(); tiengHinh(); if (kho.tieng) keu("giu"); };

Canh.dung($("#nui")); tiengHinh(); veChon();
new ResizeObserver(() => { if (tt === "dau") Canh.quay(...Canh.toanCanh()); }).observe($("#nui"));
window.__leoNui = {trangThai: () => ({tt, L, cau, kho, nui: nui.id}), moNui, datLuot: (l, id = "nhiet") => { nui = nuiCua(id); cua = kho.nui[id]; batDau({...moi(), ...l}); }};    // dùng cho bài kiểm tra tự động
}
