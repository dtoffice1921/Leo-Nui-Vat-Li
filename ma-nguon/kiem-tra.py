"""Kiểm tra độc lập: đọc SỐ TRONG ĐỀ BÀI (chữ mà học sinh thấy), tự giải lại bằng công thức viết riêng, rồi so với đáp số của trò chơi."""
import json, re, subprocess, sys, collections
from fractions import Fraction as Fr
N = 400
js = f'''const b=require("./cau-hoi.js");const o=[];for(const q of b.CAU_HOI)for(let i=0;i<{N};i++){{const c=q.tao(b.xucXac(i*7919+13));o.push([q.id,q.dang,c,c.dang])}};
const t=[["12,5",12.5],["12.5",12.5],[" 12,50 ",12.5],["−3",-3],["-3,0",-3],["1,2,3",null],["abc",null],["",null],[",",null],["12kJ",null],["5,",5],[",5",.5],["--2",null]];
for(const [s,k] of t) if(b.docSo(s)!==k) throw Error("docSo "+s);
for(const [v,d,s,k] of [[3.4,3.387,1,true],[3.387,3.387,1,true],[3.3,3.387,1,false],[3.39,3.387,1,true],[398,398.23,0,true],[397,398.23,0,false],[2.5,2.45,1,true],[2.4,2.45,1,true],[2.3,2.45,1,false]]) if(b.dungSo(v,d,s)!==k) throw Error("dungSo "+[v,d,s]);
console.log(JSON.stringify(o))'''
r_ = subprocess.run(["node", "-e", js], capture_output=True, text=True, cwd=__file__.rpartition("/")[0] or ".")
if r_.returncode: sys.exit(r_.stderr[-600:])
data = json.loads(r_.stdout)
def nums(s):
    s = re.sub(r"(\d+(?:,\d+)?)\.10<sup>(-?\d+)</sup>", lambda m: str(float(Fr(m[1].replace(",", ".")) * Fr(10) ** int(m[2])).__int__()), s)
    s = re.sub(r"<su[bp]>.*?</su[bp]>", "", s); s = re.sub(r"<svg.*?</svg>|<[^>]+>", " ", s, flags=re.S)
    return [Fr(x.replace("−", "-").replace(",", ".")) for x in re.findall(r"(?<![\w])[−-]?\d+(?:,\d+)?", s)]
c, lam, L = 4200, 334000, 2260000
def v07(n): P, H, m, t0, t1, cc = n[:6]; assert (t1, cc) == (100, c); return m*cc*(t1-t0)/(P*H/100)/60
def v08(n): m, t0, ts, t = n; return m*(t-t0)/(ts-t)
def v10(n): cd, la, m, t = n[:4]; assert (cd, la) == (2100, lam); return (m*cd*abs(t)+la*m)/1000
def v11(n):
    d, z, M, t1, cc, la = n; d, M = d/1000, M/1000; assert (cc, la) == (c, lam)
    lo, hi = Fr(0), t1                                  # tìm nhiệt độ cân bằng bằng chia đôi, không dùng công thức gộp
    for _ in range(60):
        t = (lo+hi)/2
        if M*cc*(t1-t) > d*la+d*cc*t: lo = t
        else: hi = t
    return lo
def v13(n): P, t, LL = n; assert LL == L; return P*t*60/LL*1000
def v14(n): m, t0, ts, h, cc, LL = n; assert (cc, LL) == (c, L); return (m*cc*(ts-t0)+h*LL)/1000
giai = {"v03": lambda n: n[0]-n[2]*n[1]/100, "v04": lambda n: n[1]*n[0]/n[2],
  "v05": lambda n: (n[4]-n[1])/(n[3]-n[1])*100, "v06": lambda n: (n[0]-32)*5/9+273, "v07": v07, "v08": v08, "v10": v10, "v11": v11, "v13": v13, "v14": v14}
loi, dem, mien = [], collections.Counter(), collections.defaultdict(list)
def tron(x, d): q = Fr(10)**d; return Fr(int(x*q+Fr(1, 2)))/q
for id, dang, q, _ in data:
    de = q["de"]
    allt = json.dumps(q, ensure_ascii=False)
    if re.search(r"NaN|undefined|null|Infinity", allt): loi.append((id, "NaN", allt[:200]))
    if re.search(r"\d\.\d", re.sub(r"\d\.10<sup>|<svg.*?</svg>", "", re.sub(r'"(?:p|dap)": ?(?:\{.*?\}|[\d.]+)', "", allt), flags=re.S)): loi.append((id, "dấu chấm thập phân", allt[:300]))
    if dang == "chon":
        t = [x[0] for x in q["chon"]]
        if len(t) != 4 or len(set(t)) != 4: loi.append((id, "phương án", t))
        if any(not x[1] for x in q["chon"][1:]): loi.append((id, "thiếu giải thích phương án sai", t))
        n = nums(de); a = t[0]
        chk = {"n07": lambda: nums(a)[0] == n[0]+273, "h07": lambda: nums(a)[0] == n[0],
               "h05": lambda: nums(a)[0] == (n[0]-n[1]),
               "v22": lambda: abs(nums(a)[0] - n[0]*(n[1]*Fr(1000, 3600))**2/2/(n[2]*n[3])) <= Fr(1, 20),
               "v23": lambda: nums(a)[0] == (n[0]-100)*Fr(100, 40) + 273,
               "v24": lambda: abs(nums(a)[0] - n[1]*q["p"]["s"]/(n[0]*40)) <= Fr(1, 2),
               "v25": lambda: abs(nums(a)[0] - n[1]*c*n[2]/lam) <= Fr(1, 2) and n[4:] == [c, lam, L],
               "v26": lambda: abs(nums(a)[0]*(L+c*(100-n[3])) - n[1]*c*(n[3]-n[2])) <= Fr(1, 20)*(L+c*(100-n[3])) and n[4:] == [c, L],
               "v27": lambda: q["p"]["t1"] < n[0] < q["p"]["t2"] and q["p"]["Td"] < q["p"]["T1"],
               "v15": lambda: abs(nums(a)[0] - n[1]*Fr(L)/(c*80)) <= Fr(1, 2)}
        if id in chk:
            if not chk[id](): loi.append((id, de, a))
            dem[id] += 1
        if id == "h10":
            d = {k: v for k, v in q["p"]["ds"]}; k = min(d, key=d.get) if "nhiều" in de else max(d, key=d.get)
            if a != k+".": loi.append((id, a, k))
            dem[id] += 1
        if id == "v01":
            T = n[0]; rows = re.findall(r"<th>([^<]+)</th><td>([^<]+)</td><td>([^<]+)</td>", q["hinh"])
            lo = [k for k, x, y in rows if nums(x)[0] < T < nums(y)[0]]
            if len(rows) != 4 or [z+"." for z in lo] != [a]: loi.append((id, T, lo, a))
            dem[id] += 1
        if id == "h12":
            p = q["p"]
            if nums(a)[0] != p["t2"]-p["t1"]: loi.append((id, a))
            dem[id] += 1
    if dang == "ds":
        y = q["y"]
        if len(y) != 6 or sum(x[1] for x in y) != 3 or any(not x[2] for x in y): loi.append((id, "ý đúng/sai"))
        # kiểm từng con số trong các ý của câu đúng/sai mới, tính từ số liệu trong đề
        Y = lambda i: nums(y[i][0]); n = nums(de); ok = None
        if id == "v16": Q1, Q2, A = n[1], n[3], n[4]; ok = Y(1)[1] == Q1 and Y(2)[1] == Q2-A > 0 and Y(5)[0] != Q1+Q2-A
        if id == "v17":
            b = nums(re.search(r"<tbody>.*", q["hinh"], re.S)[0]); ok = Y(0)[1] == b[0]+273 and Y(1)[2] == b[2]-b[1] and Y(2)[0] == max(b)-min(b) and Y(3)[2] != b[2]-b[3] and b[1] > 0 > b[0]
        if id == "v18": m0, P, m1 = n[1], n[2], n[4]; ok = Y(0)[1] == P*5*60 and Y(1)[0] == m1-m0 and round(float(P*300/(m1-m0)*1000)/1e5, 1) == 3.4 and P*300/m1 < P*300/(m1-m0)
        if id == "v19":
            b = nums(re.search(r"<tbody>.*", q["hinh"], re.S)[0]); P = n[0]; ok = Y(0)[1] == b[0]-b[1] == b[1]-b[2] == b[2]-b[3] and P*120/((b[0]-b[1])/1000) == 2400000 == Y(1)[0] and Y(5)[1] != P*360
        if id == "v20": d, z, M, t1 = n[:4]; ok = Y(0)[0] == lam*d/1000 and M/1000*c*t1 > lam*d/1000
        if id == "v21": m, t2, M, t0, t = n[:5]; Q = M*c*(t-t0); ok = Y(0)[0] == Q and Y(1)[0] == Q/(m*(t2-t)) and abs(Y(1)[0]-Y(1)[1]) <= 20 and t2-t > t-t0
        if ok is not None:
            dem[id] += 1
            if not ok: loi.append((id, "số trong ý", de, [z[0] for z in y]))
    if dang == "ngan":
        if id == "v12": m = nums(de)[0]; p = q["p"]; kq = Fr(p["Q2"]-p["Q1"])/m
        else: kq = giai[id](nums(de))
        a, d = Fr(q["dap"]), q["sole"]
        if abs(kq-a) > Fr(1, 10**6): loi.append((id, "đáp số", float(kq), float(a), de))
        s = f"{float(tron(kq, d)):.{d}f}".replace(".", ",")
        if len(s) > 4: loi.append((id, "quá 4 kí tự", s))
        if re.sub(",0$", "", s) not in q["giai"].replace("−", "-"): loi.append((id, "lời giải không có đáp số", s, q["giai"]))
        if a <= 0: loi.append((id, "đáp số không dương", float(a)))
        dem[id] += 1; mien[id].append(float(a))
print("Số bản đã giải lại theo từng câu:", dict(dem))
for k, v in mien.items(): print(f"  {k}: đáp số từ {min(v):.2f} đến {max(v):.2f}, {len(set(round(x,4) for x in v))} bộ số")
print("LỖI:" if loi else "Không có lỗi.", len(loi))
for x in loi[:12]: print("  ", x)
sys.exit(bool(loi))
