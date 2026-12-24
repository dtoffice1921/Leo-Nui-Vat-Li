"""Xuất bộ câu hỏi kèm đáp án, lời giải ra Word để thầy soát. Đồ thị lấy từ thư mục ảnh truyền vào (tham số 1)."""
import json, re, subprocess, sys
from html import unescape
from pathlib import Path
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
anh = Path(sys.argv[1]); d = Path(__file__).parent
bo = json.loads(subprocess.run(["node", "-e", 'const b=require("./gom.js");console.log(JSON.stringify({bai:b.BAI,muc:b.MUC,chuong:b.CHUONG,ds:b.CAU_HOI.map(q=>({...q,ch:b.chuongCua(q.bai),...q.tao(b.xucXac(11)),doi:JSON.stringify([1,2,3,4,5,6,7,8,9].map(i=>q.tao(b.xucXac(i*31))).filter((x,i,a)=>JSON.stringify(x)!==JSON.stringify(a[0])).length)!=="0",ds:b.so(q.tao(b.xucXac(11)).dap||0,q.tao(b.xucXac(11)).sole)}))}))'], cwd=d, capture_output=True, text=True, check=True).stdout)
D = Document(); st = D.styles["Normal"]; st.font.name = "Times New Roman"; st.font.size = Pt(12); st.element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman"); st.paragraph_format.space_after = Pt(3)
for s in D.sections: s.page_width, s.page_height = Cm(21), Cm(29.7); s.left_margin = Cm(2.5); s.right_margin = s.top_margin = s.bottom_margin = Cm(2)
def doan(html, dau="", lui=0, mau=None, ngam=False):
    p = D.add_paragraph(); p.paragraph_format.left_indent = Cm(lui); p.paragraph_format.keep_with_next = ngam
    if dau: r = p.add_run(dau); r.bold = True
    b = sup = sub = False
    for m in re.split(r"(</?\w+[^>]*>)", html):
        if m.startswith("<") and re.match(r"</?(b|sup|sub|br)\b", m):
            on = not m.startswith("</")
            if m.startswith("<br"): p.add_run().add_break()
            elif "sup" in m: sup = on
            elif "sub" in m: sub = on
            else: b = on
        elif m and not m.startswith("<"):
            r = p.add_run(unescape(m)); r.bold = b; r.font.superscript = sup; r.font.subscript = sub
            if mau: r.font.color.rgb = RGBColor.from_string(mau)
    return p
def tua(t, cap):
    h = D.add_heading(t, cap)
    for r in h.runs: r.font.name = "Times New Roman"; r._element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman"); r.font.size = Pt(15 if cap == 1 else 13); r.font.color.rgb = RGBColor(0, 0, 0)
t = doan("<b>BỘ CÂU HỎI TRÒ CHƠI LEO NÚI VẬT LÍ</b>"); t.alignment = WD_ALIGN_PARAGRAPH.CENTER
t = doan("Vật lí 12, đủ 4 chương (SGK Kết nối tri thức)"); t.alignment = WD_ALIGN_PARAGRAPH.CENTER
dm = lambda k, v: sum(str(q[k]) == v for q in bo["ds"])
doan(f"{len(bo['ds'])} câu: {dm('muc', '1')} nhận biết, {dm('muc', '2')} thông hiểu, {dm('muc', '3')} vận dụng. Theo dạng: {dm('dang', 'chon')} câu nhiều lựa chọn, {dm('dang', 'ds')} câu đúng/sai, {dm('dang', 'ngan')} câu trả lời ngắn. Bốn núi của bốn chương lấy câu theo chương; Núi Đôi Quản Bạ lấy câu chương 1 và 2, Lang Biang lấy câu chương 3 và 4, Phan Xi Păng lấy câu cả 4 chương. Phương án đúng được gạch chân và để ở vị trí A; trong trò chơi các phương án tự xáo trộn. Câu đúng/sai có 6 ý, mỗi lần chơi bốc 4 ý. Câu ghi “đổi số” sẽ có số liệu khác mỗi lần gặp, ở đây là một ví dụ.")
n = 0
LA = {"1": "I", "2": "II", "3": "III", "4": "IV"}; NUI = {"1": "Chư Đăng Ya", "2": "Núi Cấm", "3": "Núi Bà Đen", "4": "Ngọc Linh"}
for ch, muc in ((c, m) for c in "1234" for m in "123"):
    ds = [q for q in bo["ds"] if str(q["ch"]) == ch and str(q["muc"]) == muc]
    if muc == "1":
        if ch != "1": D.add_page_break()
        tua(f"Chương {LA[ch]}. {bo['chuong'][ch]}, {NUI[ch]} ({sum(str(q['ch']) == ch for q in bo['ds'])} câu)", 1)
    tua(f"{bo['muc'][muc]} ({len(ds)} câu)", 2)
    for q in ds:
        n += 1; duoi = f" [Bài {q['bai']}" + (", đổi số" if q["doi"] else "") + "] "
        doan(q["de"], f"Câu {n}{duoi}", ngam=True)
        h = q.get("hinh", "")
        if h.startswith("<svg"): D.add_picture(str(anh / f"{q['id']}.png"), width=Cm(8.5)); D.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER; D.paragraphs[-1].paragraph_format.keep_with_next = True
        elif h:
            hang = [re.findall(r"<t[hd]>(.*?)</t[hd]>", x) for x in re.findall(r"<tr>(.*?)</tr>", h)]; T = D.add_table(len(hang), len(hang[0])); T.style = "Table Grid"; T.alignment = 1
            for i, x in enumerate(hang):
                for j, c in enumerate(x):
                    o = T.cell(i, j).paragraphs[0]; o.alignment = WD_ALIGN_PARAGRAPH.CENTER; o.paragraph_format.keep_with_next = True
                    for k, z in enumerate(re.split(r"<sup>(.*?)</sup>", c)): r = o.add_run(z); r.font.superscript = bool(k % 2); r.bold = i == 0
            D.add_paragraph().paragraph_format.space_after = Pt(0)
        if q["dang"] == "chon":
            for i, c in enumerate(q["chon"]):
                p = doan("", lui=.6); r = p.add_run("ABCD"[i]); r.bold = True; r.underline = i == 0; p.add_run(". ").bold = True
                e = doan(c[0]); [p._p.append(x._r) for x in e.runs]; e._p.getparent().remove(e._p)
                if i:
                    e = doan(f"  ({c[1]})")
                    for r in e.runs: r.italic = True; r.font.size = Pt(10.5); r.font.color.rgb = RGBColor(0x55, 0x55, 0x55); p._p.append(r._r)
                    e._p.getparent().remove(e._p)
        elif q["dang"] == "ds":
            for i, y in enumerate(q["y"]): doan(f"{y[0]} <b>{'Đúng' if y[1] else 'Sai'}.</b> {y[2]}", f"{i+1}) ", .6)
        else: doan(f"{q['ds']} {q['dv']} (làm tròn {['đến hàng đơn vị', 'đến hàng phần mười', 'đến hàng phần trăm'][q['sole']]})", "Đáp số: ", .6)
        if q.get("giai"): doan(q["giai"], "Lời giải: ", .6)
        D.paragraphs[-1].paragraph_format.space_after = Pt(9)
D.save(d.parent / "Bo cau hoi Leo nui Vat li - co dap an.docx"); print(n, "câu")
