"""Kiểm tra độc lập câu hỏi Chương II, III, IV: đọc số trong ĐỀ BÀI, tự giải bằng công thức viết riêng ở đây, so với đáp án của trò chơi."""
import json, re, subprocess, sys, collections
from math import *
N = 300
r_ = subprocess.run(["node", "-e", f'const b=require("./gom.js");const o=[];for(const q of b.CAU_HOI)if(q.bai>7)for(let i=0;i<{N};i++)o.push([q.id,q.dang,q.tao(b.xucXac(i*7919+13))]);console.log(JSON.stringify(o))'],
                    capture_output=True, text=True, cwd=__file__.rpartition("/")[0] or ".")
if r_.returncode: sys.exit(r_.stderr[-600:])
data = json.loads(r_.stdout)
def nums(s):
    s = re.sub(r"<svg.*?</svg>", " ", s, flags=re.S).replace("−", "-")
    s = re.sub(r"([\d,]+)\.10<sup>(-?\d+)</sup>", lambda m: " " + format(float(m[1].replace(",", ".")) * 10.0 ** int(m[2]), ".12g") .replace(".", ",") + " ", s)
    s = re.sub(r"<su[bp]>.*?</su[bp]>", "", s); s = re.sub(r"<[^>]+>", " ", s)
    return [float(x.replace(",", ".")) for x in re.findall(r"(?<![\w,.])-?\d+(?:,\d+)?(?:e[+-]?\d+)?", s)]
sau = lambda de, chu: nums(re.search(re.escape(chu) + r"(.*)", de, re.S)[1])[0]     # số đầu tiên đứng sau cụm chữ
cot = lambda h: [nums(x) for x in re.findall(r"<tr>(.*?)</tr>", h, re.S)]
hat = lambda s: [(int(a), int(b.replace("−", "-"))) for a, b in re.findall(r'<span class="hn"><sup>(\d+)</sup><sub>([−\d]+)</sub></span>', s)]
R_, k_ = 8.31, 1.38e-23
def kv03(n): V, h, p0, d, g = n[0], n[1], n[2], n[3], n[4]; assert (p0, d, g) == (1e5, 1000, 10); return V*(p0+d*g*h)/p0
def kv07(n): V, p, t, M, R = n[:5]; assert (M, R) == (32, R_); return p*V/1000/(R*(t+273))*M/1000
def tv01(n): L, I, B, g = n[:4]; return B*1e-3*I*L/100*sin(radians(g))*1000
def tv02(n): L, m1, I, m2, g = n; assert g == 9.8; return (m2-m1)/1000*g/(I*L/100)
def tv04(n): N_, S, g, B, z, t = n; assert z == 0; return N_*S*1e-4*B*cos(radians(g))/t
def tv06(n): N_, S, f, B, pi_ = n; assert pi_ == 3.14; return 2*pi_*f*N_*B*S*1e-4
def bv02(n, de): (A, Z), = hat(de); m, mp, mn, u, mev = n; assert (mp, mn, u, mev) == (1.0073, 1.0087, 1, 931.5); return (Z*mp+(A-Z)*mn-m)*mev/A
def bv03(n, de, q):
    h = hat(de.split("Khối lượng")[0]); assert len(h) == 4 and h[0][0]+h[1][0] == h[2][0]+h[3][0] and h[0][1]+h[1][1] == h[2][1]+h[3][1]
    M = {(2,1): 2.0136, (3,1): 3.0155, (4,2): 4.0015, (1,0): 1.0087, (1,1): 1.0073, (6,3): 6.0135, (7,3): 7.0144, (3,2): 3.0149}
    assert all(abs(M[x] - y) < 1e-9 for x, y in zip(list(dict.fromkeys(h)), q["p"]["kl"])); assert all(f"{y}".replace(".", ",") + "u" in de for y in q["p"]["kl"])
    return (M[h[0]]+M[h[1]]-M[h[2]]-M[h[3]])*931.5
def bv05(n, de): k, A, T, NA, _, s = n[0], n[-5], n[-4], n[-3], n[-2], n[-1]; e = int(re.search(r"x\.10<sup>(\d+)", de)[1]); assert s == 86400 and NA == 6.02e23; return log(2)/(T*s)*k*1e-6/A*NA/10**e
giai = {
 "kv01": lambda n, de, q: n[0]/n[1]*n[2]/1e23, "kv02": lambda n, de, q: (n[1]*n[0]+n[4]*n[2]*n[3])/n[0], "kv03": lambda n, de, q: kv03(n),
 "kv04": lambda n, de, q: n[0]*(n[2]+273)/(n[1]+273), "kv05": lambda n, de, q: n[1]*(n[2]+273)/(n[0]+273),
 "kv06": lambda n, de, q: (n[1]+273)*n[3]/n[0]/n[2], "kv07": lambda n, de, q: kv07(n), "kv08": lambda n, de, q: 1.5*n[0]*(n[2]+273)/1e-21,
 "kv09": lambda n, de, q: sqrt(3*n[0]/n[1]),
 "tv01": lambda n, de, q: tv01(n), "tv02": lambda n, de, q: tv02(n), "tv03": lambda n, de, q: n[1]/1000*n[3]/(n[2]*n[0]/100),
 "tv04": lambda n, de, q: tv04(n), "tv05": lambda n, de, q: n[2]*n[1]/100*n[0]/n[3], "tv06": lambda n, de, q: tv06(n),
 "tv07": lambda n, de, q: (n[0]/sqrt(2))**2*n[1]*n[2]*60/1000, "tv08": lambda n, de, q: n[0]*n[2]/n[1], "tv09": lambda n, de, q: n[1]/(n[0]*1e6),
 "bv01": lambda n, de, q: (lambda h: n[0]/n[1]*n[2]*(h[0]-h[1])/1e23)(hat(de)[0]), "bv02": lambda n, de, q: bv02(n, de), "bv03": lambda n, de, q: bv03(n, de, q),
 "bv04": lambda n, de, q: sau(de, "ban đầu chứa")*exp(-log(2)*sau(de, "Sau")/sau(de, "bán rã")), "bv05": lambda n, de, q: bv05(n, de),
 "bv06": lambda n, de, q: log(100/sau(de, "bằng"))/log(2)*5.73, "bv07": lambda n, de, q: sau(de, "Khi")/235*6.02e23*200*1.6e-13/1e10,
 "bv08": lambda n, de, q: n[0]*1e6*86400/(n[1]/100)/n[2] if n[2] == 1 else None, "bv09": lambda n, de, q: n[2]*log(2)/log(n[0]/n[1])}
giai["bv08"] = lambda n, de, q: n[0]*1e6*86400/(n[1]/100)/8.2e13 if 8.2e13 in n else None
a0 = lambda q: nums(q["chon"][0][0])
chon = {
 "kn06": lambda n, a, q: a[0] == n[0], "kn14": None,
 "kh02": lambda n, a, q: abs(a[0]-n[0]/n[1]) < 1e-9, "kh05": lambda n, a, q: abs(a[0]-(n[1]+273)/(n[0]+273)) < 1e-6, "kh10": lambda n, a, q: abs(a[0]-n[1]/n[0]) < 1e-9,
 "kv15": lambda n, a, q: abs((1e5+1000*10*a[0])/1e5 - n[3]) < 1e-9, "kv16": lambda n, a, q: abs(a[0]+273-300*(1+n[1]/100)) < 1e-6,
 "kv18": lambda n, a, q: abs(a[0]-sqrt(n[1]/n[0])) <= .0051, "kv19": lambda n, a, q: abs(a[0]-100*(1-(n[0]+273)/(n[1]+273))) <= .0501,
 "tn12": lambda n, a, q: ("√2cos" in q["de"]) and a[0] == (n[0] if re.search(r"i = \d", q["de"]) else 1), "th05": lambda n, a, q: abs(a[0]-n[1]*n[0]*1e-4*sin(radians(n[2]))*1000) < 1e-9,
 "th07": lambda n, a, q: a[0] == 1000/q["p"]["T"], "th08": lambda n, a, q: abs(a[0]-n[0]*sqrt(2)) <= .5, "th09": lambda n, a, q: a[0] == n[0]**2,
 "tv15": lambda n, a, q: abs(a[0]*1e-3*4*n[0]/100 - 4*q["p"]["a"]*1e-3) < 1e-9, "tv16": lambda n, a, q: abs(a[0]-n[0]*n[1]*1e-4*q["p"]["b"]/.2) < 1e-6,
 "tv17": lambda n, a, q: a[0] == q["p"]["U"] and abs(a[1]*pi - 2*pi/(q["p"]["T"]/1000)) < 1e-6, "tv18": lambda n, a, q: abs(a[0]-n[0]/n[1]**2) <= .0051,
 "tv19": lambda n, a, q: abs(a[0]*1000*2 - 3e8*n[0]*1e-3) < 1e-3,
 "bn02": lambda n, a, q: a[0] == (lambda h: h[0]-h[1])(hat(q["de"])[0]),
 "bh01": lambda n, a, q: abs(a[0]-(q["p"]["A2"]/q["p"]["A1"])**(1/3)) < 1e-9,
 "bh04": lambda n, a, q: (lambda h, t: a[:2] == [h[1]+t[1], h[0]+t[0]-h[1]-t[1]])(hat(q["de"])[0], (-4, -2) if "xạ α" in q["de"] else (0, 1) if "−" in q["de"].split("phóng xạ")[1] else (0, -1)),
 "bh08": lambda n, a, q: a[0] == q["p"]["T"],
 "bv16": lambda n, a, q: abs(a[0]*1000*3e7 - n[1]*10**0) <= .051*1000*3e7 if n[1] > 1e10 else abs(a[0]*1000*3e7 - n[2]) <= .051*1000*3e7,
 "bv17": lambda n, a, q: abs((1-.5**(a[0]/n[0]))/.5**(a[0]/n[0]) - n[1]) < 1e-9,
 "bv18": lambda n, a, q: abs(a[0] - .5**(n[2]/n[1])/.5**(n[2]/n[0])) < 1e-9, "bv19": lambda n, a, q: abs(2**(a[0]/n[0])-n[1]) < 1e-9,
 "bv15": lambda n, a, q: (lambda h: h[0][0]-4*a[0] == h[1][0] and h[0][1]-2*a[0]+a[1] == h[1][1])(hat(q["de"]))}
def bh05(q):
    n = nums(q["de"]); con = .5**(n[1]/n[0]); a, b = map(int, re.match(r"(\d+)/(\d+)", q["chon"][0][0]).groups()); return abs(a/b - (con if "còn lại" in q["de"] else 1-con)) < 1e-9
def bh02(q):
    h = hat(q["de"]); tr, sa = q["de"].split("→"); A = sum(x[0] for x in hat(tr))-sum(x[0] for x in hat(sa)); Z = sum(x[1] for x in hat(tr))-sum(x[1] for x in hat(sa))
    T = {"neutron.": (1, 0), "proton.": (1, 1), "hạt α.": (4, 2), "deuteri.": (2, 1), "electron.": (0, -1)}
    return T[q["chon"][0][0]] == (A, Z) and all(T[x[0]] != (A, Z) for x in q["chon"][1:])
def bh03(q):
    e = {re.sub("<.*?>", "", a): nums(b)[0]/int(re.search(r"\d+", re.sub("<.*?>", "", a))[0]) for a, b in re.findall(r"<tr><th>(.*?)</th><td>(.*?)</td></tr>", re.search("<tbody>.*", q["hinh"], re.S)[0])}
    k = (max if "bền vững nhất" in q["de"] and "kém" not in q["de"] else min)(e, key=e.get); return len(e) == 4 and re.sub("<.*?>", "", q["chon"][0][0]) == k+"."
def th03(q):   # lực từ F = I.L x B, tính bằng tích có hướng
    ra = "từ trong ra ngoài" in q["de"]; d = re.search(r'class="net n0" d="M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)"', q["hinh"]); x1, y1, x2, y2 = map(float, d.groups())
    L = (x2-x1, -(y2-y1), 0); B = (0, 0, 1 if ra else -1); F = (L[1]*B[2]-L[2]*B[1], L[2]*B[0]-L[0]*B[2])
    assert ('class="cham"' in q["hinh"]) == ra
    return q["chon"][0][0] == ("Hướng sang phải." if F[0] > 0 else "Hướng sang trái." if F[0] < 0 else "Hướng lên trên." if F[1] > 0 else "Hướng xuống dưới.")
rieng = {"bh05": bh05, "bh02": bh02, "bh03": bh03, "th03": th03}
Y = lambda q, i: nums(q["y"][i][0])
g = lambda a, b, e=1e-6: abs(a-b) <= e
def kv12(q, n): V, t = n[0], n[3]; d = 1.2*300/(t+273); return n[1:3] == [27, 1.2] and g(Y(q, 1)[0], d) and g(Y(q, 2)[0], V*(1.2-d))
def kv13(q, n): return g(Y(q, 0)[0]/1e23, n[0]*6.02) and g(Y(q, 1)[0]/1e-21, 1.5*1.38e-2*n[1], 1e-6) and Y(q, 2)[0] == 2*n[1]
def tv13(q, n): P, R, U = n; I = P/U; h = I*I*R/1000; return g(Y(q, 0)[0], I) and g(Y(q, 1)[0], h) and g(Y(q, 2)[1], (P/20)**2*R/1000) and not g(Y(q, 3)[0], h/P*100)
ds = {
 "kh12": lambda q, n: (lambda c: len({round(a*b, 6) for a, b in zip(c[0], c[1])}) == 1 and g(Y(q, 1)[-1]*30, c[0][0]*c[1][0]))(cot(q["hinh"])),
 "kh13": lambda q, n: (lambda c: len({round(b/(a+273), 9) for a, b in zip(c[0], c[1])}) == 1 and g(Y(q, 2)[-1], c[1][0]/(c[0][0]+273)*360))(cot(q["hinh"])),
 "kv10": lambda q, n: n[1] == 100 and n[3] == 300 and (lambda V, T: g(Y(q, 0)[-1], T/3) and g(Y(q, 1)[-1], V*T/300) and Y(q, 2)[-1] == T)(n[2], n[5]),
 "kv11": lambda q, n: g(Y(q, 0)[1]*8, q["p"]["C"]) and g(Y(q, 1)[0]*3, q["p"]["C"]), "kv12": kv12, "kv13": kv13,
 "kv14": lambda q, n: g(Y(q, 0)[0], n[0]*n[2]/n[1]) and g(Y(q, 1)[0], 100*(1-n[2]/n[1])),
 "th12": lambda q, n: (lambda c, L: g(Y(q, 1)[1], c[1][0]*6) and g(Y(q, 2)[0], c[1][0]/(1*L/100)) and all(g(b/a, c[1][0]) for a, b in zip(*c)))(cot(q["hinh"]), n[0]),
 "th14": lambda q, n: Y(q, 0)[0] == n[0] and Y(q, 1)[0] == n[2]/2 and Y(q, 2)[0] == n[2] and "√2cos" in q["de"],
 "tv10": lambda q, n: g(Y(q, 0)[0], n[1]*n[3]*n[0]/100) and g(Y(q, 1)[0], 2+n[1]*n[3]*n[0]/100) and n[2] == 2,
 "tv11": lambda q, n: g(Y(q, 0)[-1], q["p"]["P"]/.2) and g(Y(q, 2)[-1], q["p"]["P"]/.1/n[0]),
 "tv12": lambda q, n: Y(q, 0)[0] == n[0]*n[3] and Y(q, 1)[0] == n[0]**2*n[3] and Y(q, 4)[0] != n[0]**2*n[3] and Y(q, 3)[0] == .01, "tv13": tv13,
 "bh11": lambda q, n: (lambda h: Y(q, 0)[0] == h[0] and Y(q, 1)[0] == h[1] and Y(q, 2)[0] == h[1] and Y(q, 3)[0] != h[0]-h[1])(hat(q["de"])[0]),
 "bh14": lambda q, n: (lambda c: Y(q, 0)[0] == c[0][1] and Y(q, 1)[0] == 4*c[0][1] and g(Y(q, 1)[1], c[1][0]/16) and Y(q, 2)[0] == c[0][2])(cot(q["hinh"])),
 "bv11": lambda q, n: Y(q, 1)[1] == n[0]/8 and Y(q, 0)[0] == 54, "bv12": lambda q, n: Y(q, 0)[0] == q["p"]["T"],
 "bv13": lambda q, n: g(Y(q, 0)[0], n[0]/(n[1]/100)) and g(Y(q, 1)[0]/1e18, n[0]/(n[1]/100)*1e6/3.2e-11/1e18, .51)}
loi, dem, mien = [], collections.Counter(), collections.defaultdict(list)
VT = re.compile(r"(?<![\w])\d+\.\d")
for id, dang, q in data:
    de = q["de"]; allt = json.dumps({k: v for k, v in q.items() if k not in ("p", "dap")}, ensure_ascii=False)
    if re.search(r"NaN|undefined|null|Infinity|\[object", allt): loi.append((id, "NaN", allt[:200]))
    if VT.search(re.sub(r"\d\.10<sup>|<svg.*?</svg>", "", allt, flags=re.S)): loi.append((id, "dấu chấm thập phân", VT.search(re.sub(r"\d\.10<sup>|<svg.*?</svg>", "", allt, flags=re.S))[0], de))
    if re.search(r"—|–", allt.replace("p – V", "").replace("p – T", "").replace("V – T", "")): loi.append((id, "gạch dài"))
    n = nums(de)
    try:
        if dang == "chon":
            t = [x[0] for x in q["chon"]]
            if len(t) != 4 or len(set(t)) != 4 or any(len(x) < 2 or not x[1] for x in q["chon"][1:]): loi.append((id, "phương án", t))
            if len({(re.sub(r"[\d,]+", "#", x), tuple(nums(x))) for x in t}) != 4 and not re.search("<su[bp]>|/", "".join(t)): loi.append((id, "hai phương án bằng nhau", t))
            f = rieng.get(id) and rieng[id](q)
            if id in chon and chon[id]: f = chon[id](n, a0(q), q)
            if f is not None:
                dem[id] += 1
                if not f: loi.append((id, de, t[0], n))
        elif dang == "ds":
            if len(q["y"]) != 6 or sum(x[1] for x in q["y"]) != 3 or any(not x[2] for x in q["y"]): loi.append((id, "ý đúng/sai"))
            if id in ds:
                dem[id] += 1
                if not ds[id](q, n): loi.append((id, "số trong ý", n, [x[0] for x in q["y"]]))
        else:
            kq, a, d = giai[id](n, de, q), q["dap"], q["sole"]; dem[id] += 1; mien[id].append(a)
            if abs(kq-a) > 1e-6*max(1, abs(a)): loi.append((id, "đáp số", kq, a, n, de))
            s = f"{int(kq*10**d+.5+1e-7)/10**d:.{d}f}".replace(".", ",")
            if len(s) > 4: loi.append((id, "quá 4 kí tự", s))
            if re.sub(",?0+$", "", s) if "," in s and not re.sub(",?0+$", "", s) in q["giai"] else s not in q["giai"] and re.sub(r",0+$", "", s) not in q["giai"]: loi.append((id, "lời giải không có đáp số", s, q["giai"]))
    except Exception as e: loi.append((id, "máy kiểm tra dừng", repr(e), n, de))
con = sorted({x[0] for x in data if x[1] == "ngan"} - set(dem)); print("Đã giải lại:", len(dem), "câu.", "Câu trả lời ngắn chưa giải:", con)
for k, v in mien.items(): print(f"  {k}: {min(v):.3g} đến {max(v):.3g}, {len(set(round(x, 4) for x in v))} đáp số khác nhau")
xem = collections.OrderedDict()
for x in loi: xem.setdefault((x[0], x[1] if len(str(x[1])) < 40 else ""), x)
print("LỖI:" if loi else "Không có lỗi.", len(loi))
for x in list(xem.values())[:25]: print("  ", x)
sys.exit(bool(loi))
