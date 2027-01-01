# -*- coding: utf-8 -*-
"""校验 Office 素材结构并生成可下载的 WPS 实操素材包。"""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from docx import Document
from openpyxl import load_workbook
from pptx import Presentation

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "assets" / "practice" / "wps"
checks = []
for p in sorted(BASE.rglob("*.docx")):
    d = Document(p)
    fields = [x.text.strip() for x in d.element.xpath('//*[local-name()="instrText"]')]
    checks.append((str(p.relative_to(ROOT)), f"paragraphs={len(d.paragraphs)} tables={len(d.tables)} fields={len(fields)}"))
    assert p.stat().st_size > 4000
mail = Document(BASE / "word-mailmerge" / "邀请函_主文档_参考.docx")
fields = " ".join(x.text for x in mail.element.xpath('//*[local-name()="instrText"]'))
for name in ("姓名", "学院", "专业", "奖项", "金额"):
    assert f"MERGEFIELD {name}" in fields, f"缺少合并域 {name}"
ref = Document(BASE / "word-longdoc" / "星渊读书会_招募启事_参考.docx")
assert any(p.style.name == "Heading 1" for p in ref.paragraphs)
assert any(p.style.name == "Heading 2" for p in ref.paragraphs)
assert len(ref.inline_shapes) >= 1
assert len(ref.tables) >= 1

for p in sorted(BASE.rglob("*.xlsx")):
    wb = load_workbook(p, data_only=False)
    formula_count = sum(1 for ws in wb for row in ws.iter_rows() for c in row if isinstance(c.value, str) and c.value.startswith("="))
    checks.append((str(p.relative_to(ROOT)), f"sheets={wb.sheetnames} formulas={formula_count}"))
    assert p.stat().st_size > 5000
    if "参考" in p.name:
        assert formula_count >= 5
        if "成绩统计" in p.name:
            ws = wb["期末成绩"]
            assert ws["G2"].value.startswith("=ROUND(") and ws["J2"].value.startswith("=RANK")
            assert ws.conditional_formatting
            assert ws.freeze_panes == "A2" and len(ws._charts) == 1
        elif "销售明细" in p.name:
            ws = wb["销售明细"]
            assert ws.auto_filter.ref == "A1:K61"
            assert wb["查询面板"]["B9"].value.startswith("=SUMIF(")
            tw = wb["透视汇总_结果参照"]
            assert tw["G18"].value.startswith("=SUM(") and len(tw._charts) == 1
    elif "成绩统计" in p.name:
        assert wb["期末成绩"]["G2"].value is None

for p in sorted(BASE.rglob("*.pptx")):
    prs = Presentation(p)
    hidden = sum(1 for s in prs.slides if s._element.get("show") == "0")
    notes = sum(1 for s in prs.slides if s.has_notes_slide and s.notes_slide.notes_text_frame.text.strip())
    charts = sum(1 for s in prs.slides for sh in s.shapes if sh.has_chart)
    checks.append((str(p.relative_to(ROOT)), f"slides={len(prs.slides)} charts={charts} notes={notes} hidden={hidden}"))
    assert len(prs.slides) >= 7
    if "参考" in p.name:
        assert charts >= 1 and notes >= 5 and hidden == 1
        assert any(sh.has_chart for s in prs.slides for sh in s.shapes)

for item, stat in checks:
    print(f"OK {item} | {stat}")

zip_path = BASE / "WPS实操素材包.zip"
with ZipFile(zip_path, "w", ZIP_DEFLATED, compresslevel=9) as z:
    for p in sorted(BASE.rglob("*")):
        if p.is_file() and p != zip_path and "_参考" not in p.name and "参考" not in p.name and "合并结果示例" not in p.name:
            z.write(p, p.relative_to(BASE))
with ZipFile(zip_path) as z:
    assert z.testzip() is None
    names = z.namelist()
    assert not any("参考" in n or "合并结果示例" in n for n in names)
print("ZIP", zip_path.name, zip_path.stat().st_size, "entries", len(names))
