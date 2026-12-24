/* Cảnh núi: vẽ bằng SVG trong toạ độ cố định (rộng 560, cao 1240), máy quay di chuyển bằng cách đổi viewBox. */
const DO_CAO_CU = [1500, 1675, 1850, 2025, 2200, 2350, 2500, 2650, 2800, 2887, 2974, 3060, 3147];       // độ cao ghi trong tiến độ của bản đầu tiên
const docCao = h => Math.round(h).toString().replace(/\B(?=(\d{3})+$)/, ".");
/* Nhiệt độ sôi ước tính của nước theo độ cao: áp suất theo khí quyển chuẩn, rồi phương trình Antoine */
const nhietSoi = h => { const p = 760 * (1 - 2.25577e-5 * h) ** 5.25588; return 1730.63 / (8.07131 - Math.log10(p)) - 233.426; };

let DOAN = [];                                                        // đường mòn của ngọn núi đang mở: các đoạn cong nối mốc
const noiMoc = moc => moc.slice(0, -1).map((a, i) => {
  const b = moc[i + 1], t = moc[i - 1] || a, s = moc[i + 2] || b, k = .16;
  return [a, [a[0] + (b[0] - t[0]) * k, a[1] + (b[1] - t[1]) * k], [b[0] - (s[0] - a[0]) * k, b[1] - (s[1] - a[1]) * k], b];
});
const viTri = u => {
  const n = DOAN.length; u = Math.max(0, Math.min(n, u)); const i = Math.min(n - 1, Math.floor(u)), t = u - i, q = 1 - t, p = DOAN[i];
  return [0, 1].map(k => q ** 3 * p[0][k] + 3 * q * q * t * p[1][k] + 3 * q * t * t * p[2][k] + t ** 3 * p[3][k]);
};

function veNui(svg, N) {
  DOAN = noiMoc(N.moc);
  const r = xucXac(2027), c = [], W0 = -900, W1 = 1460, dinh = N.moc[N.n];
  const dai = (y, bien, buoc, mau, day = 1300) => { let d = `M${W0} ${day}`; for (let x = W0; x <= W1; x += buoc) d += `L${x} ${(y + (r.f() - .5) * bien).toFixed(0)}`; return `<path d="${d}L${W1} ${day}Z" fill="${mau}"/>`; };
  const may = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${N.dem ? o * .35 : o}"><path d="M-70 18C-84 18-86-2-68-4C-66-24-38-30-28-16C-18-36 18-34 24-12C40-22 62-12 58 4C76 4 76 18 62 18Z" fill="#fff"/></g>`;
  // cây, bụi, đá: rải trong lòng núi, tránh đường mòn. Tìm hai sườn núi bằng cách hỏi trình duyệt điểm nào nằm trong hình
  const thu = document.createElementNS("http://www.w3.org/2000/svg", "path"); svg.innerHTML = ""; svg.append(thu);
  const trong_ = (d, x, y) => { thu.setAttribute("d", d); const p = svg.createSVGPoint(); p.x = x; p.y = y; return thu.isPointInFill(p); };
  const mau = []; for (let u = 0; u <= N.n; u += .1) mau.push(viTri(u));
  const xaDuong = (x, y, d) => mau.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.2) >= d);
  const rai = (y0, y1, n, d, ve) => { const m = []; for (let i = 0; i < n * 9 && m.length < n; i++) { const y = y0 + r.f() * (y1 - y0), x = -330 + r.f() * 1240; if (N.nui.some(k => trong_(k.d, x - 14, y) && trong_(k.d, x + 14, y)) && xaDuong(x, y - 8, d)) m.push([x, y]); } return m.sort((a, b) => a[1] - b[1]).map(([x, y]) => ve(x.toFixed(0), y.toFixed(0), r.f())).join(""); };
  const bui = (la, h1, h2) => (x, y, k) => `<g transform="translate(${x} ${y}) scale(${(.7 + k * .5).toFixed(2)})"><path d="M-13 0C-17-10-7-17 0-14C8-18 18-9 13 0Z" fill="${la}"/>${h1 ? [[-7, -7], [0, -11], [7, -7], [2, -4], [-3, -3]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.6" fill="${k > .4 ? h1 : h2}"/>`).join("") : ""}</g>`;
  const VE = {
    thong: (x, y, k) => `<g transform="translate(${x} ${y}) scale(${(.75 + k * .5).toFixed(2)})"><path d="M-2 0h4v-7h-4z" fill="#5a4632"/><path d="M0-40L10-20H5L13-6H-13L-5-20H-10Z" fill="${N.dem ? k > .5 ? "#12344a" : "#183f55" : k > .5 ? "#1b5748" : "#236a55"}"/><path d="M0-40L10-20H5L13-6H0Z" fill="#0a2630" opacity=".35"/></g>`,
    quyen: bui("#2c6b62", "#e0436c", "#f28aa5"), daquy: bui("#4c7a34", "#ffc928", "#ffe07a"), bui: bui(N.dem ? "#1a4358" : "#2a6e45"),
    da: (x, y, k) => `<path transform="translate(${x} ${y}) scale(${(.6 + k * .7).toFixed(2)})" d="M-14 0L-9-10L2-14L12-6L15 0Z" fill="${N.id === "nhiet" ? k > .5 ? "#b9765a" : "#7a4231" : k > .5 ? "#8fa3b3" : "#6d8496"}"/>`
  };
  const leu = (x, y, m) => `<g transform="translate(${x} ${y})"><path d="M-26 0L0-32L26 0Z" fill="${m}"/><path d="M0-32L26 0H8Z" fill="#10303f" opacity=".22"/><path d="M-7 0L0-20L7 0Z" fill="#10303f"/><path d="M0-32V-38" stroke="#10303f" stroke-width="2"/></g>`;
  const NHA = {
    nha: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0V-14H20V0Z" fill="#7a5636"/><path d="M-28-12L-14-32H14L28-12Z" fill="#4a3424"/><path d="M-5 0V-10H5V0Z" fill="#ffdf8e"/></g>`,
    san: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0v-10M-8 0v-10M8 0v-10M22 0v-10" stroke="#4a3424" stroke-width="3"/><path d="M-26-9V-22H26V-9Z" fill="#7a5636"/><path d="M-32-20L-20-42H20L32-20Z" fill="#5d3a22"/><path d="M-4-9V-19H5V-9Z" fill="#ffdf8e"/></g>`,
    nharong: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 0v-10M0 0v-10M18 0v-10" stroke="#2a1c14" stroke-width="3"/><path d="M-22-9V-20H22V-9Z" fill="#6b4a30"/><path d="M-28-18L-13-66H13L28-18Z" fill="#8a6238"/><path d="M0-66H13L28-18H0Z" fill="#3a2415" opacity=".35"/><path d="M-14-10V-17H-5V-10ZM5-10V-17H14V-10Z" fill="#ffd36b"/></g>`,
    thotnot: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0C-1-28 1-50 0-74" fill="none" stroke="#6b5236" stroke-width="6" stroke-linecap="round"/>${[-150, -120, -90, -60, -30, 0, 180].map(g => `<path transform="translate(0 -76) rotate(${g})" d="M2 0C10-9 24-10 32-3L27 0L32 4C24 10 10 9 2 0Z" fill="${g % 60 ? "#2f7a3e" : "#1f5f33"}"/>`).join("")}</g>`
  }[N.nha];
  const duong = "M" + N.moc[0].join(" ") + DOAN.map(d => "C" + d.slice(1).map(p => p.map(n => n.toFixed(1)).join(" ")).join(" ")).join("");
  let ruong = ""; for (let i = 0; i < 13; i++) { const y = 1010 + i * 21; let d = `M${W0} 1300`; for (let x = W0; x <= W1; x += 40) d += `L${x} ${(y + Math.sin(x / 74 + i * .55) * 11 + Math.sin(x / 31 + i) * 3.5).toFixed(1)}`; ruong += `<path d="${d}L${W1} 1300Z" fill="${N.dat[i % 4]}" stroke="#10303f" stroke-opacity=".28" stroke-width="1.6"/>`; }
  c.push(`<defs><linearGradient id="gTroi" x1="0" y1="0" x2="0" y2="1">${N.troi.map((m, i) => `<stop offset="${[0, .4, .74, 1][i]}" stop-color="${m}"/>`).join("")}</linearGradient>${N.nui.map((k, i) => `<clipPath id="cNui${i}"><path d="${k.d}"/></clipPath>`).join("")}</defs>
  <rect x="${W0}" y="-700" width="${W1 - W0}" height="2100" fill="${N.troi[0]}"/><rect x="${W0}" y="0" width="${W1 - W0}" height="1240" fill="url(#gTroi)"/>`);
  if (N.dem) c.push(Array.from({length: 90}, () => `<circle cx="${(r.f() * 1900 - 700).toFixed(0)}" cy="${(r.f() * 1000 - 380).toFixed(0)}" r="${(.9 + r.f() * 1.8).toFixed(1)}" fill="#fff" opacity="${(.45 + r.f() * .55).toFixed(2)}"/>`).join(""));
  const [sx, sy, sr, sm] = N.sang; c.push(`<circle cx="${sx}" cy="${sy}" r="${sr}" fill="${sm}"/>${N.dem ? `<circle cx="${sx + 15}" cy="${sy - 8}" r="${sr - 5}" fill="#16285a"/>` : ""}`);
  c.push(dai(720, 150, 90, N.xa[0]), dai(860, 130, 80, N.xa[1]), `<g class="may m1">${may(-10, 640, 1.1, .85)}${may(560, 590, 1.3, .8)}${may(-330, 560, 1.5, .8)}${may(900, 700, 1.6, .8)}</g>`, dai(960, 90, 70, N.xa[2]));
  c.push(N.nui.map((k, i) => `<path d="${k.d}" fill="${k.mau}"/><g clip-path="url(#cNui${i})">${k.lop.map(([d, m, o]) => `<path d="${d}" fill="${m}"${o ? ` opacity="${o}"` : ""}/>`).join("")}</g>`).join(""));
  if (N.them === "captreo") c.push(`<path d="M-300 1010L-60 880L ${dinh[0] - 26} ${dinh[1] + 6}" fill="none" stroke="#1c1f48" stroke-width="2.200"/>${[[-180, 945], [-6, 777], [90, 583], [180, 402]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M0 0V13" stroke="#1c1f48" stroke-width="2"/><rect x="-13" y="12" width="26" height="20" rx="5" fill="${i % 2 ? "#e9b13b" : "#d8345f"}" stroke="#1c1f48" stroke-width="1.500"/><path d="M-9 16h7v7h-7zM2 16h7v7H2z" fill="#eaf4f7"/></g>`).join("")}`);
  c.push(N.cay.map(([k, a, b, n, d]) => rai(a, b, n, d, VE[k])).join(""), ruong, NHA(40, 1126, 1), NHA(148, 1172, .85), NHA(440, 1150, .9), NHA(-60, 1160, .9), NHA(620, 1140, .9));
  c.push(`<path d="${duong}" fill="none" stroke="#10303f" stroke-opacity="${N.dem ? .6 : .28}" stroke-width="11" stroke-linecap="round"/><path d="${duong}" fill="none" stroke="#fff6dc" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11"/>`);
  if (N.them === "khicau") c.push([[86, 470, .9, "#e4572e", "#ffd166"], [520, 380, .7, "#7b4fb0", "#f7c6e0"], [-150, 700, 1, "#1f7a8c", "#ffe08a"]].map(([x, y, s, a, b]) => `<g class="may m2"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0-62C-46-62-52-14-14 22H14C52-14 46-62 0-62Z" fill="${a}"/><path d="M0-62C-20-50-20-8-6 22H6C20-8 20-50 0-62Z" fill="${b}"/><path d="M-12 22L-7 40M12 22L7 40" stroke="#10303f" stroke-width="1.600"/><rect x="-9" y="40" width="18" height="13" rx="3" fill="#7a5636"/></g></g>`).join(""));
  c.push(Object.keys(N.tram).map((t, i) => { const [x, y] = N.moc[t], b = N.n > 12 && N.moc[t][1] === 452; return b ? "" : leu(x + (x < 290 ? -36 : 36), y - 4, ["#f28c38", "#2f7ea6", "#8a5bb5", "#d8345f"][i % 4]); }).join(""));
  if (N.n === 16) { const [x, y] = N.moc[8]; c.push(`<g transform="translate(${x} ${y - 10})"><path d="M0 0V-46" stroke="#10303f" stroke-width="3" stroke-linecap="round"/><path d="M1-45L30-35L1-25Z" fill="#f1c04d"/></g>`); }
  c.push(N.moc.map(([x, y], i) => i === N.n ? "" : `<g class="moc" id="moc${i}" transform="translate(${x} ${y})"><circle r="${N.tram[i] || !i ? 11 : 8}" /><text y="4" text-anchor="middle"${i > 9 && !N.tram[i] ? ' style="font-size:9.500px"' : ""}>${i || ""}</text></g>`).join(""));
  if (N.them === "chop") c.push(`<g transform="translate(290 238)"><path d="M-17 0L6-34L20 0Z" fill="#dfe8ec"/><path d="M6-34L20 0H4Z" fill="#9fb2bd"/><path d="M-17 0L6-34L20 0Z" fill="none" stroke="#10303f" stroke-width="1.600" stroke-linejoin="round"/></g>`);
  else c.push(`<g transform="translate(${dinh[0]} ${dinh[1] + 2})"><path d="M-13 0V-15L0-20L13-15V0Z" fill="#dfe0d4" stroke="#10303f" stroke-width="1.600" stroke-linejoin="round"/><path d="M-6-9H6M-6-5H6" stroke="#8a9a9a" stroke-width="1.600"/></g>`);
  c.push(`<g id="co" transform="translate(${dinh[0] + 32} ${dinh[1] + 2})"><path d="M0 0V-58" stroke="#10303f" stroke-width="3" stroke-linecap="round"/><path class="vai" d="M1-57H36V-33H1Z" fill="#da251d"/><path class="vai" d="M18.500-53.500l2.100 6.300h6.700l-5.400 3.900 2.100 6.400-5.500-4-5.500 4 2.100-6.400-5.400-3.900h6.700z" fill="#ff0"/></g>`);
  c.push(`<g id="nguoi"><ellipse cx="0" cy="1" rx="15" ry="3.500" fill="#10303f" opacity=".25"/><g id="xoay"><g id="huong">
    <path class="chan c1" d="M-2-17L-7-1H-1" /><path class="chan c2" d="M3-17L6-1H12"/>
    <rect x="-17" y="-39" width="13" height="21" rx="5" fill="#e9b13b" stroke="#10303f" stroke-width="1.500"/>
    <path d="M-7-38C-7-42 8-42 9-37L10-16H-7Z" fill="#d8345f" stroke="#10303f" stroke-width="1.500"/><path d="M-4-39V-18" stroke="#8d1f3f" stroke-width="2.500"/>
    <g class="tay"><path d="M4-34L14-26" stroke="#d8345f" stroke-width="5.500" stroke-linecap="round"/><path d="M15-30L18 0" stroke="#5a4632" stroke-width="2.200" stroke-linecap="round"/><circle cx="15" cy="-26" r="2.800" fill="#f3c9a0"/></g>
    <circle cx="2" cy="-48" r="9" fill="#f3c9a0" stroke="#10303f" stroke-width="1.500"/><path d="M-8-49C-8-62 12-62 12-49L13-47H-8Z" fill="#1d5c4e" stroke="#10303f" stroke-width="1.500" stroke-linejoin="round"/><circle cx="2" cy="-60" r="3.200" fill="#fff6dc"/>
    <circle cx="7" cy="-45" r="1.300" fill="#10303f"/><path class="mieng" d="M5-41.500Q7.500-39.800 9.500-42" fill="none" stroke="#10303f" stroke-width="1.200" stroke-linecap="round"/></g></g></g>`);
  c.push(`<g class="may m2">${may(30, 700, .8, .9)}${may(540, 780, .9, .9)}${may(N.n === 16 ? 290 : 470, 420, .6, .85)}${may(N.n === 16 ? -20 : 84, 330, .7, .85)}</g><g id="hat"></g>`);
  svg.innerHTML = c.join("");
  svg.setAttribute("aria-label", `Núi ${N.ten.replace(/^Núi /, "")} với đường mòn ${N.n} chặng và người leo núi`);
}

/* Máy quay và người leo núi */
const Canh = {
  svg: null, nui: null, u: 0, cam: [290, 620, 600], dangLeo: 0,
  dung(svg) { this.svg = svg; new ResizeObserver(() => this.nui && this.quay()).observe(svg); },
  mo(nui) { if (this.nui === nui) return; this.dangLeo++; this.nui = nui; veNui(this.svg, nui); this.dat(0); },
  tiLe() { const b = this.svg.getBoundingClientRect(); return b.height ? b.width / b.height : 1; },
  quay(x, y, w) { if (x !== undefined) this.cam = [x, y, w]; const [cx, cy, cw] = this.cam, k = this.tiLe(), h = cw / k; this.svg.setAttribute("viewBox", `${(cx - cw / 2).toFixed(1)} ${(cy - h / 2).toFixed(1)} ${cw.toFixed(1)} ${h.toFixed(1)}`); },
  toanCanh() { const k = this.tiLe(); return k < .62 ? [286, 548, 1370 * k] : [286, 610, 1290 * k]; },
  gan(u) { const [x, y] = viTri(u), k = this.tiLe(), w = k > 1 ? Math.max(330, 235 * k) : 400; return [x * .72 + 290 * .28, y - (w / k) * (.14), w]; },
  dat(u, to = 1) { this.u = u; const [x, y] = viTri(u); this.svg.querySelector("#nguoi").setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${to})`); },
  toMoc(n) { this.svg.querySelectorAll(".moc").forEach((m, i) => m.classList.toggle("qua", i < n)); this.svg.classList.toggle("toi", n === this.nui.n); },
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
  hoa() { const g = this.svg.querySelector("#hat"), r = xucXac(Date.now()), [x, y] = viTri(this.nui.n); g.innerHTML = Array.from({length: 46}, () => `<path class="canh" style="--x:${(r.f() * 260 - 130).toFixed(0)}px;--y:${(120 + r.f() * 130).toFixed(0)}px;--q:${(r.f() * 720).toFixed(0)}deg;animation-delay:${(r.f() * 1.4).toFixed(2)}s" d="M${(x + r.f() * 240 - 120).toFixed(0)} ${(y - 130 + r.f() * 50).toFixed(0)}q5-7 10 0q-5 7-10 0Z" fill="${r.p(["#e0436c", "#f28aa5", "#fff", "#f1c04d"])}"/>`).join(""); }
};

/* Hình thu nhỏ của từng ngọn núi trên màn hình chọn núi (khung 200 x 100, chân núi ở đáy) */
const HINH_NHO = {
  totnghiep: [`<path d="M0 100L40 62L66 74L104 40L128 62L150 34L176 58L214 22L240 50L262 40L300 78L330 62L372 100Z" fill="#5c9ba6"/><path d="M58 100L92 66L112 72L140 38L152 42L184 4L196 -4L208 6L226 30L238 32L262 62L282 66L316 100Z" fill="#8197a8"/><path d="M196-4L188 26L202 46L190 70L206 100H316L282 66L262 62L238 32L226 30L208 6Z" fill="#0e3346" opacity=".22"/><path d="M140 38L152 42L184 4L196-4L208 6L226 30L214 26L204 34L194 22L182 32L170 28L156 48L148 44Z" fill="#f4f8f6"/><path d="M58 100L92 66L112 72L128 80L150 70L174 84L200 72L226 86L252 74L284 88L316 100Z" fill="#2c7160"/><path d="M188-4L198-20L206-4Z" fill="#dfe8ec" stroke="#10303f" stroke-width="1.200"/>`, [196, -6], "0 -26 372 126"],
  hk1: [`<path d="M66 100C88 84 98 22 128 14C158 22 168 84 192 100Z" fill="#4f9560"/><path d="M128 14C140 40 132 70 142 100H192C168 84 158 22 128 14Z" fill="#0b3a3a" opacity=".18"/><path d="M6 100C28 88 40 40 70 32C100 40 110 88 134 100Z" fill="#6fb574"/><path d="M70 32C82 56 74 78 84 100H134C110 88 100 40 70 32Z" fill="#0b3a3a" opacity=".16"/><path d="M20 78q18-10 36-2q16-9 34 2q-34 8-70 0ZM116 60q14-8 28-1q12-6 24 2q-26 6-52-1Z" fill="#fff" opacity=".75"/>`, [128, 14]],
  hk2: [`<path d="M4 100L34 62L46 60L70 14L82 24L100 60L122 100Z" fill="#6b8ca0"/><path d="M70 14L74 44L66 70L78 100H122L100 60L82 24Z" fill="#0d2348" opacity=".25"/><path d="M70 100L98 66L112 60L134 32L146 36L166 66L194 100Z" fill="#7da09b"/><path d="M134 32L138 60L130 80L142 100H194L166 66L146 36Z" fill="#0d2348" opacity=".2"/>${[14, 30, 44, 60, 76, 92, 108, 124, 140, 156, 172, 186].map((x, i) => `<path d="M${x} ${72 + i % 3 * 5}l8 28h-16z" fill="${i % 2 ? "#1b5748" : "#28705a"}"/>`).join("")}`, [70, 14]],
  nhiet: [`<path d="M6 100L44 60L70 26L80 22L90 32L112 33L124 18L134 20L158 58L194 100Z" fill="#a4603f"/><path d="M80 22L90 32L112 33L124 18L120 34L108 40L92 39Z" fill="#5c2f26"/><path d="M6 100L34 71L58 78L84 68L112 80L140 68L172 74L194 100Z" fill="#7f9a3c"/><path d="M134 20L128 50L140 74L134 100H194L158 58Z" fill="#3b1f1c" opacity=".2"/>${[[30, 90], [46, 82], [60, 93], [78, 84], [94, 94], [108, 87], [124, 93], [142, 82], [158, 92], [174, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.200" fill="#ffc928"/>`).join("")}`, [126, 18]],
  tu: [`<path d="M4 100L48 66L84 24L100 12L116 24L150 66L196 100Z" fill="#5a7391"/><path d="M4 100L48 66L70 76L96 62L124 77L150 66L196 100Z" fill="#2d6a58"/><path d="M100 12L98 40L110 66L102 100H196L150 66L116 24Z" fill="#1c1f48" opacity=".24"/><path d="M0 74L92 18" stroke="#fff" stroke-width="1.500"/>${[[22, 61, "#ff6d8f"], [58, 39, "#ffd166"]].map(([x, y, m]) => `<path d="M${x} ${y}v5" stroke="#fff" stroke-width="1.500"/><rect x="${x - 7}" y="${y + 4}" width="14" height="10" rx="3" fill="${m}" stroke="#1c1f48"/>`).join("")}`, [100, 12]],
  khi: [`<path d="M4 100C40 88 52 30 100 14C148 30 160 88 196 100Z" fill="#3f8f58"/><path d="M4 100C24 92 36 78 46 62C70 78 92 60 112 72C132 82 146 66 156 66C166 82 178 94 196 100Z" fill="#23633c"/><path d="M100 14C112 40 102 70 114 100H196C160 88 148 30 100 14Z" fill="#0b3a3a" opacity=".16"/><g transform="translate(168 26)"><path d="M0-20C-16-20-18-3-5 9H5C18-3 16-20 0-20Z" fill="#e4572e"/><path d="M0-20C-7-15-7-2-2 9H2C7-2 7-15 0-20Z" fill="#ffd166"/><path d="M-4 9L-2.500 14H2.500L4 9" fill="none" stroke="#fff"/><rect x="-3.500" y="14" width="7" height="5" rx="1" fill="#7a5636"/></g><path d="M8 56q10-12 22-4q12-8 20 5q-20 7-42-1Z" fill="#fff" opacity=".9"/>`, [100, 14]],
  hatnhan: [`<path d="M2 100L24 76L36 72L58 42L68 40L92 10L102 6L114 22L126 28L142 52L156 58L176 82L198 100Z" fill="#51699b"/><path d="M102 6L98 34L110 60L102 100H198L176 82L156 58L142 52L126 28L114 22Z" fill="#050d28" opacity=".34"/>${[8, 22, 36, 50, 64, 80, 96, 112, 128, 144, 160, 176, 190].map((x, i) => `<path d="M${x} ${76 + i % 3 * 4}l7 24h-14z" fill="${i % 2 ? "#12344a" : "#1d4a60"}"/>`).join("")}<circle cx="168" cy="20" r="9" fill="#fdf4d2"/>${[[20, 22], [44, 12], [66, 20], [140, 10], [188, 44], [8, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="#fff"/>`).join("")}`, [102, 6]]
};
const veNho = (id, co) => { const [h, [x, y], vb] = HINH_NHO[id]; return `<svg viewBox="${vb || "0 -8 200 108"}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${h}${co ? `<g transform="translate(${x} ${y})"><path d="M0 0V-24" stroke="#10303f" stroke-width="2" stroke-linecap="round"/><path d="M1-24H18V-13H1Z" fill="#da251d"/><path d="M9.500-22l1 2.700h2.800l-2.200 1.700.8 2.700-2.400-1.600-2.400 1.600.8-2.700-2.200-1.700h2.800z" fill="#ff0"/></g>` : ""}</svg>`; };
