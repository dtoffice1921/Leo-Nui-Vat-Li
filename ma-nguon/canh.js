/* Cảnh núi: vẽ bằng SVG trong toạ độ cố định (rộng 560, cao 1240), máy quay di chuyển bằng cách đổi viewBox. */
const MOC = [[96, 1112], [232, 1066], [392, 1012], [262, 946], [146, 872], [286, 814], [410, 748], [304, 684], [206, 612], [296, 540], [366, 458], [272, 372], [290, 238]];
const DO_CAO = [1500, 1675, 1850, 2025, 2200, 2350, 2500, 2650, 2800, 2887, 2974, 3060, 3147];
const TRAM = {0: "Bản dưới chân núi", 4: "Trạm 2.200 m", 8: "Trạm 2.800 m", 12: "Đỉnh Fansipan"};
const docCao = h => Math.round(h).toString().replace(/\B(?=(\d{3})+$)/, ".");
/* Nhiệt độ sôi ước tính của nước theo độ cao: áp suất theo khí quyển chuẩn, rồi phương trình Antoine */
const nhietSoi = h => { const p = 760 * (1 - 2.25577e-5 * h) ** 5.25588; return 1730.63 / (8.07131 - Math.log10(p)) - 233.426; };

const DOAN = MOC.slice(0, -1).map((a, i) => {                         // đường mòn: các đoạn cong nối mốc
  const b = MOC[i + 1], t = MOC[i - 1] || a, s = MOC[i + 2] || b, k = .16;
  return [a, [a[0] + (b[0] - t[0]) * k, a[1] + (b[1] - t[1]) * k], [b[0] - (s[0] - a[0]) * k, b[1] - (s[1] - a[1]) * k], b];
});
const viTri = u => {
  u = Math.max(0, Math.min(12, u)); const i = Math.min(11, Math.floor(u)), t = u - i, q = 1 - t, p = DOAN[i];
  return [0, 1].map(k => q ** 3 * p[0][k] + 3 * q * q * t * p[1][k] + 3 * q * t * t * p[2][k] + t ** 3 * p[3][k]);
};

function veNui(svg) {
  const r = xucXac(2027), c = [], W0 = -900, W1 = 1460;
  const dai = (y, bien, buoc, mau, day = 1300) => { let d = `M${W0} ${day}`; for (let x = W0; x <= W1; x += buoc) d += `L${x} ${(y + (r.f() - .5) * bien).toFixed(0)}`; return `<path d="${d}L${W1} ${day}Z" fill="${mau}"/>`; };
  const may = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M-70 18C-84 18-86-2-68-4C-66-24-38-30-28-16C-18-36 18-34 24-12C40-22 62-12 58 4C76 4 76 18 62 18Z" fill="#fff"/></g>`;
  const NUI = "M-170 1260L-96 1150L-40 1096L-4 1010L40 962L62 880L104 812L112 742L150 690L158 610L196 548L204 476L232 424L240 352L262 306L276 250L290 228L306 252L316 300L342 344L350 410L384 462L396 530L430 586L442 660L478 712L492 790L528 842L544 930L590 990L620 1070L690 1150L760 1260Z";
  // cây thông, bụi đỗ quyên, đá: chỉ đặt trong lòng núi, tránh đường mòn
  const xaDuong = (x, y, d) => { for (let u = 0; u <= 12; u += .1) { const [a, b] = viTri(u); if (Math.hypot(a - x, (b - y) * 1.2) < d) return false; } return true; };
  const bien = y => { const p = NUI.match(/-?\d+ \d+/g).map(s => s.split(" ").map(Number)); let lo = -170, hi = 760; for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) { const x = a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0]); if (b[1] < a[1]) lo = x; else hi = x; } } return [lo, hi]; };
  const rai = (y0, y1, n, d, ve) => { const m = []; for (let i = 0; i < n * 6 && m.length < n; i++) { const y = y0 + r.f() * (y1 - y0), [lo, hi] = bien(y), x = lo + 14 + r.f() * (hi - lo - 28); if (xaDuong(x, y - 8, d)) m.push([x, y]); } return m.sort((a, b) => a[1] - b[1]).map(([x, y]) => ve(x.toFixed(0), y.toFixed(0), r.f())).join(""); };
  const thong = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${(.75 + k * .5).toFixed(2)})"><path d="M-2 0h4v-7h-4z" fill="#5a4632"/><path d="M0-40L10-20H5L13-6H-13L-5-20H-10Z" fill="${k > .5 ? "#1b5748" : "#236a55"}"/><path d="M0-40L10-20H5L13-6H0Z" fill="#103f38" opacity=".35"/></g>`;
  const quyen = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${(.7 + k * .5).toFixed(2)})"><path d="M-13 0C-17-10-7-17 0-14C8-18 18-9 13 0Z" fill="#2c6b62"/>${[[-7, -7], [0, -11], [7, -7], [2, -4], [-3, -3]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.6" fill="${k > .4 ? "#e0436c" : "#f28aa5"}"/>`).join("")}</g>`;
  const da = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${(.6 + k * .7).toFixed(2)})" d="M-14 0L-9-10L2-14L12-6L15 0Z" fill="${k > .5 ? "#8fa3b3" : "#6d8496"}"/>`;
  const leu = (x, y, m) => `<g transform="translate(${x} ${y})"><path d="M-26 0L0-32L26 0Z" fill="${m}"/><path d="M0-32L26 0H8Z" fill="#10303f" opacity=".22"/><path d="M-7 0L0-20L7 0Z" fill="#10303f"/><path d="M0-32V-38" stroke="#10303f" stroke-width="2"/></g>`;
  const nha = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0V-14H20V0Z" fill="#7a5636"/><path d="M-28-12L-14-32H14L28-12Z" fill="#4a3424"/><path d="M-5 0V-10H5V0Z" fill="#ffdf8e"/></g>`;
  const duong = "M" + MOC[0].join(" ") + DOAN.map(d => "C" + d.slice(1).map(p => p.map(n => n.toFixed(1)).join(" ")).join(" ")).join("");
  // ruộng bậc thang
  let ruong = ""; for (let i = 0; i < 13; i++) { const y = 1010 + i * 21, m = ["#f1c04d", "#dcbf46", "#b9c351", "#e9b13b"][i % 4]; let d = `M${W0} 1300`; for (let x = W0; x <= W1; x += 40) d += `L${x} ${(y + Math.sin(x / 74 + i * .55) * 11 + Math.sin(x / 31 + i) * 3.5).toFixed(1)}`; ruong += `<path d="${d}L${W1} 1300Z" fill="${m}" stroke="#8d8a2c" stroke-width="1.6"/>`; }
  c.push(`<defs><linearGradient id="gTroi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#174f7a"/><stop offset=".22" stop-color="#2f7ea6"/><stop offset=".5" stop-color="#8fcad3"/><stop offset=".74" stop-color="#ffe2a6"/><stop offset="1" stop-color="#f6b75f"/></linearGradient><clipPath id="cNui"><path d="${NUI}"/></clipPath></defs>
  <rect x="${W0}" y="-700" width="${W1 - W0}" height="2100" fill="#174f7a"/><rect x="${W0}" y="0" width="${W1 - W0}" height="1240" fill="url(#gTroi)"/>
  <circle cx="470" cy="760" r="46" fill="#fff3cf"/>`);
  c.push(dai(720, 150, 90, "#7fb6c0"), dai(860, 130, 80, "#5c9ba6"), `<g class="may m1">${may(-10, 640, 1.1, .85)}${may(560, 590, 1.3, .8)}${may(-330, 560, 1.5, .8)}${may(900, 700, 1.6, .8)}</g>`, dai(960, 90, 70, "#3f8288"));
  c.push(`<path d="${NUI}" fill="#8197a8"/><g clip-path="url(#cNui)">
    <path d="M-200 470L150 452L215 474L262 440L300 470L345 436L400 470L800 460V1300H-200Z" fill="#4d8f84"/>
    <path d="M-200 700L90 676L160 706L228 672L300 712L372 674L440 706L800 690V1300H-200Z" fill="#2c7160"/>
    <path d="M290 228L276 300L300 372L282 470L316 560L296 660L338 760L322 880L372 980L360 1300H800V228Z" fill="#0e3346" opacity=".2"/>
    <path d="M290 228L262 306L240 352L250 372L268 344L278 366L288 318L300 344L318 306L306 252Z" fill="#f4f8f6"/>
    <path d="M196 548L232 520L250 560L214 640L180 650ZM104 812L150 770L176 820L130 900L80 890ZM360 520L396 530L420 600L380 584Z" fill="#fff" opacity=".1"/></g>`);
  c.push(rai(300, 470, 12, 26, da), rai(480, 690, 34, 24, quyen), rai(700, 985, 60, 26, thong), ruong, nha(40, 1126, 1), nha(148, 1172, .85), nha(440, 1150, .9), nha(-60, 1160, .9), nha(620, 1140, .9));
  c.push(`<path d="${duong}" fill="none" stroke="#10303f" stroke-opacity=".28" stroke-width="11" stroke-linecap="round"/><path d="${duong}" fill="none" stroke="#fff6dc" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11"/>`);
  c.push(leu(182, 868, "#f28c38"), leu(170, 608, "#2f7ea6"));
  c.push(MOC.map(([x, y], i) => i === 12 ? "" : `<g class="moc" id="moc${i}" transform="translate(${x} ${y})"><circle r="${i % 4 ? 8 : 11}" /><text y="${i % 4 ? 4 : 4.5}" text-anchor="middle">${i || ""}</text></g>`).join(""));
  // chóp kim loại trên đỉnh và lá cờ (cờ chỉ hiện khi lên tới đỉnh)
  c.push(`<g transform="translate(290 238)"><path d="M-17 0L6-34L20 0Z" fill="#dfe8ec"/><path d="M6-34L20 0H4Z" fill="#9fb2bd"/><path d="M-17 0L6-34L20 0Z" fill="none" stroke="#10303f" stroke-width="1.6" stroke-linejoin="round"/></g>
  <g id="co" transform="translate(322 240)"><path d="M0 0V-58" stroke="#10303f" stroke-width="3" stroke-linecap="round"/><path class="vai" d="M1-57H36V-33H1Z" fill="#da251d"/><path class="vai" d="M18.500-53.500l2.100 6.300h6.700l-5.400 3.900 2.100 6.400-5.500-4-5.500 4 2.100-6.400-5.400-3.900h6.700z" fill="#ff0"/></g>`);
  c.push(`<g id="nguoi"><ellipse cx="0" cy="1" rx="15" ry="3.500" fill="#10303f" opacity=".25"/><g id="xoay"><g id="huong">
    <path class="chan c1" d="M-2-17L-7-1H-1" /><path class="chan c2" d="M3-17L6-1H12"/>
    <rect x="-17" y="-39" width="13" height="21" rx="5" fill="#e9b13b" stroke="#10303f" stroke-width="1.500"/>
    <path d="M-7-38C-7-42 8-42 9-37L10-16H-7Z" fill="#d8345f" stroke="#10303f" stroke-width="1.500"/><path d="M-4-39V-18" stroke="#8d1f3f" stroke-width="2.500"/>
    <g class="tay"><path d="M4-34L14-26" stroke="#d8345f" stroke-width="5.500" stroke-linecap="round"/><path d="M15-30L18 0" stroke="#5a4632" stroke-width="2.200" stroke-linecap="round"/><circle cx="15" cy="-26" r="2.800" fill="#f3c9a0"/></g>
    <circle cx="2" cy="-48" r="9" fill="#f3c9a0" stroke="#10303f" stroke-width="1.500"/><path d="M-8-49C-8-62 12-62 12-49L13-47H-8Z" fill="#1d5c4e" stroke="#10303f" stroke-width="1.500" stroke-linejoin="round"/><circle cx="2" cy="-60" r="3.200" fill="#fff6dc"/>
    <circle cx="7" cy="-45" r="1.300" fill="#10303f"/><path class="mieng" d="M5-41.500Q7.500-39.800 9.500-42" fill="none" stroke="#10303f" stroke-width="1.200" stroke-linecap="round"/></g></g></g>`);
  c.push(`<g class="may m2">${may(30, 700, .8, .9)}${may(540, 780, .9, .9)}${may(470, 420, .6, .85)}${may(84, 330, .7, .85)}</g><g id="hat"></g>`);
  svg.innerHTML = c.join("");
}

/* Máy quay và người leo núi */
const Canh = {
  svg: null, u: 0, cam: [290, 620, 600], dangLeo: 0,
  dung(svg) { this.svg = svg; veNui(svg); this.dat(0); new ResizeObserver(() => this.quay()).observe(svg); },
  tiLe() { const b = this.svg.getBoundingClientRect(); return b.height ? b.width / b.height : 1; },
  quay(x, y, w) { if (x !== undefined) this.cam = [x, y, w]; const [cx, cy, cw] = this.cam, k = this.tiLe(), h = cw / k; this.svg.setAttribute("viewBox", `${(cx - cw / 2).toFixed(1)} ${(cy - h / 2).toFixed(1)} ${cw.toFixed(1)} ${h.toFixed(1)}`); },
  toanCanh() { const k = this.tiLe(); return k < .62 ? [286, 548, 1370 * k] : [286, 610, 1290 * k]; },
  gan(u) { const [x, y] = viTri(u), k = this.tiLe(), w = k > 1 ? Math.max(330, 235 * k) : 400; return [x * .72 + 290 * .28, y - (w / k) * (.14), w]; },
  dat(u, to = 1) { this.u = u; const [x, y] = viTri(u); this.svg.querySelector("#nguoi").setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${to})`); },
  toMoc(n) { this.svg.querySelectorAll(".moc").forEach((m, i) => m.classList.toggle("qua", i < n)); this.svg.classList.toggle("toi", n === 12); },
  chay(ms, ve) { if (matchMedia("(prefers-reduced-motion:reduce)").matches) ms = 1; const ma = ++this.dangLeo, t0 = performance.now(); return new Promise(ok => { const f = t => { if (ma !== this.dangLeo) return ok(false); const k = Math.max(0, Math.min(1, (t - t0) / ms)); ve(k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2, k); k < 1 ? requestAnimationFrame(f) : ok(true); }; requestAnimationFrame(f); }); },
  bay(dich, ms = 900) { const a = [...this.cam]; return this.chay(ms, e => this.quay(...a.map((v, i) => v + (dich[i] - v) * e))); },
  async di(toi) {                                                      // toi > u: leo lên; toi < u: trượt xuống
    const tu = this.u, len = toi > tu, n = this.svg.querySelector("#nguoi"), a = [...this.cam], b = this.gan(toi);
    if (toi === tu) { n.classList.add("lac"); await this.chay(500, () => 0); n.classList.remove("lac"); return; }
    const huong = viTri(toi)[0] >= viTri(tu)[0] ? 1 : -1;
    this.svg.querySelector("#huong").setAttribute("transform", `scale(${len ? huong : -huong} 1)`);
    n.classList.add(len ? "di" : "truot");
    const xong = await this.chay(Math.abs(toi - tu) > 1 ? 1800 : len ? 1300 : 850, e => { this.dat(tu + (toi - tu) * e); this.quay(...a.map((v, i) => v + (b[i] - v) * e)); });
    n.classList.remove("di", "truot");
    if (!xong) return; this.dat(toi);
  },
  hoa() { const g = this.svg.querySelector("#hat"), r = xucXac(Date.now()), [x, y] = viTri(12); g.innerHTML = Array.from({length: 46}, () => `<path class="canh" style="--x:${(r.f() * 260 - 130).toFixed(0)}px;--y:${(120 + r.f() * 130).toFixed(0)}px;--q:${(r.f() * 720).toFixed(0)}deg;animation-delay:${(r.f() * 1.4).toFixed(2)}s" d="M${(x + r.f() * 240 - 120).toFixed(0)} ${(y - 130 + r.f() * 50).toFixed(0)}q5-7 10 0q-5 7-10 0Z" fill="${r.p(["#e0436c", "#f28aa5", "#fff", "#f1c04d"])}"/>`).join(""); }
};
