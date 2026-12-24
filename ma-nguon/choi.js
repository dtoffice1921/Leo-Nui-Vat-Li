/* Luật chơi, giao diện và lưu tiến độ (chỉ trong máy người chơi, không gửi đi đâu) */
{
const $ = s => document.querySelector(s), KHOA = "leo-nui-vat-li:nhiet12:v1", THEO = Object.fromEntries(CAU_HOI.map(q => [q.id, q]));
const doc = () => { try { return JSON.parse(localStorage.getItem(KHOA)) || {}; } catch { return {}; } };
let kho = Object.assign({luot: null, cao: 0, dinh: 0, gap: {}, tieng: true}, window.claude?.hot?.data?.kho || doc());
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
const KIEU = {1: ["chon", "chon", "chon", "chon"], 2: ["chon", "ds", "chon", "chon"], 3: ["ngan", "ds", "ngan", "chon"]};
function chonCau() {
  const cuoi = L.chang === 11, den = L.cho.filter(c => cuoi || c.han <= L.so);
  if (den.length) return {id: den[0].id, hat: hat(), lai: true};
  const muc = Math.min(3, Math.floor(L.chang / 4) + 1), kieu = KIEU[muc][L.chang % 4], cho = new Set(L.cho.map(c => c.id));
  let ds = CAU_HOI.filter(q => q.muc === muc && !L.qua.includes(q.id) && !cho.has(q.id));
  if (!ds.length) ds = CAU_HOI.filter(q => q.muc === muc && !cho.has(q.id));
  const demBai = b => L.qua.filter(id => THEO[id].bai === b).length;
  const diem = q => (q.dang === kieu ? 0 : 6) + demBai(q.bai) * 3 + Math.min(4, kho.gap[q.id] || 0) * 1.6 + Math.random();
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
function hud(cao = DO_CAO[L.chang]) {
  $("#cao").innerHTML = docCao(cao) + "<small> m</small>"; $("#chang").textContent = L.chang === 12 ? "Đỉnh núi" : `Chặng ${L.chang + 1} trên 12`;
  $("#soi").textContent = `Nước sôi ở ${Math.round(nhietSoi(cao))} °C`;
  $("#tim").innerHTML = [0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < L.mang ? "" : "het"}">${TIM}</svg>`).join(""); $("#tim").setAttribute("aria-label", `Còn ${L.mang} mạng`);
}
const nhan = () => `<div class="nhan"><b class="m${cau.q.muc}">${MUC[cau.q.muc]}</b>${cau.lai ? "<i>Gặp lại câu đã sai</i>" : ""}<span>Bài ${cau.q.bai}. ${BAI[cau.q.bai].ten}</span></div>`;
const goi = {ngan: d => `<p class="lam">${["Làm tròn kết quả đến hàng đơn vị.", "Làm tròn kết quả đến chữ số hàng phần mười. Dùng dấu phẩy hoặc dấu chấm đều được."][d]}</p>`};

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
  document.body.className = "choi"; $("#dau").hidden = true; $("#hud").hidden = $("#bang").hidden = false;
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
  const id = cau.id, bai = cau.q.bai, tu = L.chang, giu = so4 === 3;
  kho.gap[id] = (kho.gap[id] || 0) + 1; if (!L.qua.includes(id)) L.qua.push(id);
  const b = L.bai[bai] ||= [0, 0]; b[1]++; if (dung) b[0]++;
  L.cho = L.cho.filter(c => c.id !== id); if (!dung) L.cho.push({id, han: L.so + 2});
  let y2 = "", hoi = false;
  if (dung) {
    if (cau.lai) { L.go++; if (L.mang < 3) { L.mang++; hoi = true; } }
    if (tu === 11 && L.cho.length) y2 = `Còn ${L.cho.length} câu từng sai phải làm lại rồi mới lên đỉnh được.`; else L.chang++;
  } else if (!giu) { L.mang--; if (tu % 4) L.chang--; }
  if (!dung) { const s = L.sai.findIndex(s => s.id === id); if (s >= 0) L.sai.splice(s, 1); L.sai.push({id, hat: cau.hat}); }
  if (dung && L.chang === 12) L.thang = true;
  if (L.mang <= 0) L.het = true;
  kho.cao = Math.max(kho.cao, DO_CAO[L.chang]); if (L.thang) kho.dinh++;
  L.cau = null; luu();

  const len = L.chang > tu, tram = len && L.chang % 4 === 0 && L.chang < 12;
  const tieu = dung ? (L.thang ? "Đúng rồi, em lên tới đỉnh!" : tram ? `Đúng rồi, em tới ${TRAM[L.chang].toLowerCase()}!` : len ? "Đúng rồi, lên một chặng!" : "Đúng rồi!") : giu ? "Đúng 3 trên 4 ý, em đứng yên tại chỗ" : L.chang < tu ? "Chưa đúng, tụt xuống một chặng" : "Chưa đúng, mất một mạng";
  const phu = [so4 !== null && !dung && !giu ? `Em đúng ${so4} trên 4 ý.` : "", giu ? "Không mất mạng. Câu này sẽ quay lại." : !dung && L.mang > 0 ? (L.chang === tu ? "Trạm nghỉ giữ em lại nên không bị tụt. " : "") + `Còn ${L.mang} mạng. Câu này sẽ quay lại, làm đúng thì hồi 1 mạng.` : "", hoi ? "Làm đúng câu từng sai nên em được hồi 1 mạng." : "", tram ? "Từ đây có sai cũng không tụt xuống dưới trạm này." : "", y2].filter(Boolean).join(" ");
  const saiChon = d === "chon" && !dung ? `<p><b>Em chọn:</b> ${cau.chon[chon].t.replace(/\.$/, "")}. ${cau.chon[chon].g}</p>` : d === "ngan" && !dung ? `<p><b>Đáp số:</b> ${VN(cau.dap, cau.sole)} ${cau.dv}</p>` : "";
  const html = `<section class="kq ${dung ? "" : giu ? "giu" : "sai"}" role="status"><h2>${tieu}</h2>${phu ? `<p class="gi">${phu}</p>` : ""}${saiChon}${cau.giai ? `<p><b>Lời giải.</b> ${cau.giai}</p>` : ""}</section>`;
  tt = "di"; veCau({dung, html}); document.body.classList.add("xong");
  hud(DO_CAO[L.chang]); nut(L.thang || L.het ? "Xem kết quả" : "Leo tiếp", true);
  keu(dung ? "dung" : giu ? "giu" : "sai"); if (tram) keu("tram"); if (L.thang) keu("dinh");
  await new Promise(r => requestAnimationFrame(r));
  await Canh.di(L.chang); Canh.toMoc(L.chang); if (L.thang) Canh.hoa();
  if (L.het) keu("het");
  tt = "xem"; nut($("#nut").textContent, false);
}
const VN = (x, d) => so(x, d);

/* ── Màn kết ── */
function ket() {
  tt = "ket"; document.body.className = "choi xong"; $("#dau").hidden = true; $("#hud").hidden = $("#bang").hidden = false; hud();
  const tong = Object.values(L.bai).reduce((a, [d, t]) => [a[0] + d, a[1] + t], [0, 0]), bai = Object.entries(L.bai).map(([b, [d, t]]) => ({b, d, t, k: d / t})).sort((a, b) => a.k - b.k || b.t - a.t);
  const yeu = bai.filter(x => x.k < .7);
  $("#go").innerHTML = ""; $("#cuon").innerHTML = `<div id="ket"><h2>${L.thang ? "Em đã lên đỉnh Fansipan" : `Hết mạng ở ${docCao(DO_CAO[L.chang])} m`}</h2>
  <p class="lon">${L.thang ? (L.sai.length ? "Những câu từng sai em đều đã gỡ được trước khi lên đỉnh." : "Em không sai câu nào. Lượt sau câu hỏi và số liệu sẽ khác.") : `Xem lại phần cần ôn bên dưới rồi leo tiếp nhé.`}</p>
  <div class="ba"><div><b>${tong[0]}/${tong[1]}</b>câu đúng</div><div><b>${docCao(DO_CAO[L.chang])}</b>mét</div><div><b>${L.go}</b>câu sai đã gỡ</div></div>
  <h3>${yeu.length ? "Phần cần ôn đứng đầu danh sách" : "Kết quả theo từng bài"}</h3>${bai.map(x => `<div class="bb ${x.k < .7 ? "yeu" : ""}"><span>Bài ${x.b}. ${BAI[x.b].ten}</span><b>${x.d}/${x.t}</b><u><i style="width:${Math.max(3, x.k * 100)}%"></i></u>${x.k < .7 ? `<p>${BAI[x.b].nho}</p>` : ""}</div>`).join("")}
  ${L.sai.length ? `<h3>Những câu em đã sai</h3>${L.sai.map(s => { const c = dungCau(s); return `<details><summary>${c.de}</summary><div>${c.hinh || ""}${c.q.dang === "ds" ? c.y.map(y => `<p><b>${y.k ? "Đúng" : "Sai"}:</b> ${y.t} ${y.g}</p>`).join("") : `<p><b>Đáp án:</b> ${c.q.dang === "chon" ? c.chon.find(x => x.dung).t : VN(c.dap, c.sole) + " " + c.dv}</p><p>${c.giai}</p>`}</div></details>`; }).join("")}` : ""}
  ${L.het && L.chang >= 4 ? '<button type="button" class="nut phu" data-lam="lai">Leo lại từ chân núi</button>' : ""}<button type="button" class="nut phu" data-lam="ve">Về màn hình đầu</button></div>`;
  $("#cuon").scrollTop = 0; const san = L.chang - L.chang % 4;
  nut(L.het && L.chang >= 4 ? `Leo tiếp từ ${TRAM[san].toLowerCase()}` : "Leo lượt mới", false);
}
const moi = () => ({chang: 0, mang: 3, so: 0, cho: [], qua: [], bai: {}, sai: [], go: 0, cau: null, het: false, thang: false});
function batDau(l) { kho.luot = L = l; luu(); Canh.svg.querySelector("#hat").innerHTML = ""; Canh.dat(L.chang); Canh.toMoc(L.chang); hoiCau(); }
function veDau() {
  tt = "dau"; document.body.className = ""; $("#dau").hidden = false; $("#hud").hidden = $("#bang").hidden = true;
  const l = kho.luot, do_ = l && !l.het && !l.thang && l.so > 0;
  $("#tiep").hidden = !do_; if (do_) $("#tiep").textContent = `Leo tiếp từ ${docCao(DO_CAO[l.chang])} m`;
  $("#moi").textContent = do_ ? "Leo lượt mới" : "Bắt đầu leo"; $("#moi").className = do_ ? "nut phu" : "nut";
  $("#kyluc").hidden = !kho.cao; $("#kyluc").textContent = `Cao nhất: ${docCao(kho.cao)} m${kho.dinh ? `. Đã lên đỉnh ${kho.dinh} lần` : ""}`;
  Canh.dat(do_ ? l.chang : 10, 1.7); Canh.toMoc(do_ ? l.chang : 0);
  requestAnimationFrame(() => Canh.quay(...Canh.toanCanh()));
}
const tiengHinh = () => { $("#tieng").innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>${kho.tieng ? '<path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>' : '<path d="M17 9.500l5 5M22 9.500l-5 5"/>'}</svg>`; $("#tieng").setAttribute("aria-label", kho.tieng ? "Tắt âm thanh" : "Bật âm thanh"); };

/* ── Sự kiện ── */
const go = k => { if (tt !== "hoi" || cau.q.dang !== "ngan") return; $("#loi").textContent = ""; chon = k === "⌫" ? chon.slice(0, -1) : chon.length < 9 ? chon + k : chon; $("#o").value = chon; nut("Trả lời", !duocTra()); };
$("#cuon").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.lam === "lai") return batDau(moi()); if (b.dataset.lam === "ve") return veDau();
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
  if (tt === "ket") { if (L.het && L.chang >= 4) { const san = L.chang - L.chang % 4; return batDau({...moi(), chang: san, qua: L.qua, cho: L.cho.map(c => ({...c, han: 2}))}); } return batDau(moi()); }
};
$("#moi").onclick = () => { if (!$("#tiep").hidden) $("#hoi").hidden = false; else batDau(moi()); };
$("#tiep").onclick = () => batDau(kho.luot);
$("#boOk").onclick = () => { $("#hoi").hidden = true; batDau(moi()); }; $("#boKhong").onclick = () => $("#hoi").hidden = true;
$("#ve").onclick = () => { if (tt !== "di") veDau(); };
$("#tieng").onclick = () => { kho.tieng = !kho.tieng; luu(); tiengHinh(); if (kho.tieng) keu("giu"); };

Canh.dung($("#nui")); tiengHinh(); veDau();
new ResizeObserver(() => { if (tt === "dau") Canh.quay(...Canh.toanCanh()); }).observe($("#nui"));
window.__leoNui = {trangThai: () => ({tt, L, cau, kho}), datLuot: l => batDau({...moi(), ...l})};    // dùng cho bài kiểm tra tự động
}
