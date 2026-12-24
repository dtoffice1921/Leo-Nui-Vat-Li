"""Ghép các tệp nguồn thành một trang duy nhất ../index.html"""
from pathlib import Path
d = Path(__file__).parent; h = (d/"khung.html").read_text()
for k, f in {"KIEU": ["kieu.css"], "CAUHOI": ["cau-hoi.js", "cau-hoi-khi.js", "cau-hoi-tu.js", "cau-hoi-hat-nhan.js"], "CANH": ["nui.js", "canh.js"], "CHOI": ["choi.js"]}.items():
    h = h.replace(f"/*{k}*/", "\n".join((d/x).read_text() for x in f).replace("</script", "<\\/script"))
(d.parent/"index.html").write_text(h); print(len(h)//1024, "KB")
