# -*- coding: utf-8 -*-
"""生成 WPS 文字实操：长文档素材/参考、邮件合并素材/参考。"""
from pathlib import Path
import random
from PIL import Image, ImageDraw, ImageFont
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parents[1] / "assets" / "practice" / "wps"
ROOT.mkdir(parents=True, exist_ok=True)
INK="173B44"; TEAL="176B73"; MUTED="5C7378"

def set_font(run, east="宋体", size=12, bold=None, color=None, latin="Times New Roman"):
    run.font.name=latin; run._element.get_or_add_rPr().rFonts.set(qn("w:eastAsia"), east); run.font.size=Pt(size)
    if bold is not None: run.bold=bold
    if color: run.font.color.rgb=RGBColor.from_string(color)

def shade_cell(cell,color):
    tcPr=cell._tc.get_or_add_tcPr(); shd=OxmlElement("w:shd"); shd.set(qn("w:fill"),color); tcPr.append(shd)

def add_field(p,instruction,display="",size=10.5):
    run=p.add_run(); set_font(run,"宋体",size)
    els=[]
    for typ in ("begin",None,"separate",None,"end"):
        if typ is None:
            t=OxmlElement("w:instrText") if not els or els[-1].tag.endswith("fldChar") and els[-1].get(qn("w:fldCharType"))=="separate" else OxmlElement("w:t")
            if t.tag.endswith("instrText"): t.set(qn("xml:space"),"preserve"); t.text=instruction
            else:
                if len(els)<4 and els[-1].tag.endswith("fldChar") and els[-1].get(qn("w:fldCharType"))=="separate": t=OxmlElement("w:t"); t.text=display
                else: t=OxmlElement("w:t"); t.text=display
            els.append(t)
        elif typ=="separate":
            els.append(OxmlElement("w:fldChar")); els[-1].set(qn("w:fldCharType"),"separate"); els.append(OxmlElement("w:t")); els[-1].text=display
        else:
            el=OxmlElement("w:fldChar"); el.set(qn("w:fldCharType"),typ); els.append(el)
    # 上面分支为避免复杂状态，重新按标准字段显式构造
    for e in els: 
        try: run._r.append(e)
        except Exception: pass

def field_simple(p,instruction,display="",size=10.5):
    r=p.add_run(); set_font(r,"宋体",size)
    b=OxmlElement("w:fldChar"); b.set(qn("w:fldCharType"),"begin")
    it=OxmlElement("w:instrText"); it.set(qn("xml:space"),"preserve"); it.text=instruction
    sep=OxmlElement("w:fldChar"); sep.set(qn("w:fldCharType"),"separate")
    t=OxmlElement("w:t"); t.text=display
    end=OxmlElement("w:fldChar"); end.set(qn("w:fldCharType"),"end")
    for el in (b,it,sep,t,end): r._r.append(el)

def bottom_border(p,color="9AC7BE"):
    pPr=p._p.get_or_add_pPr(); pbdr=OxmlElement("w:pBdr"); bt=OxmlElement("w:bottom")
    for k,v in (("val","single"),("sz","8"),("space","4"),("color",color)): bt.set(qn(f"w:{k}"),v)
    pbdr.append(bt); pPr.append(pbdr)

def repeat_header(row):
    trPr=row._tr.get_or_add_trPr(); el=OxmlElement("w:tblHeader"); el.set(qn("w:val"),"true"); trPr.append(el)

def style_doc(doc):
    st=doc.styles["Normal"]; st.font.name="Times New Roman"; st.font.size=Pt(12); st.element.rPr.rFonts.set(qn("w:eastAsia"),"宋体")
    st.paragraph_format.line_spacing=1.5; st.paragraph_format.space_after=Pt(0); st.paragraph_format.first_line_indent=Pt(24); st.paragraph_format.alignment=WD_ALIGN_PARAGRAPH.JUSTIFY
    for name,size,color,before,after in (("Heading 1",18,INK,16,8),("Heading 2",14,TEAL,10,4)):
        h=doc.styles[name]; h.font.name="Times New Roman"; h.font.size=Pt(size); h.element.rPr.rFonts.set(qn("w:eastAsia"),"黑体"); h.font.bold=True; h.font.color.rgb=RGBColor.from_string(color)
        h.paragraph_format.space_before=Pt(before); h.paragraph_format.space_after=Pt(after); h.paragraph_format.first_line_indent=Pt(0); h.paragraph_format.keep_with_next=True

def margins(section,top=2.5,bottom=2.3,left=2.6,right=2.4):
    section.top_margin=Cm(top); section.bottom_margin=Cm(bottom); section.left_margin=Cm(left); section.right_margin=Cm(right); section.header_distance=Cm(1.2); section.footer_distance=Cm(1.1)

LONGFORM=[
("h1","卷首语"),("p","在节奏飞快的校园里，我们想留一盏安静的灯。星渊读书会成立于 2024 年，是一个由学生自发组织、面向全校开放的阅读社团。我们相信，阅读不是逃离生活，而是让我们带着更深的理解回到生活。"),
("p","2027 年春季，我们计划开展“春芽共读”“深蓝夜读”“一页一世界”三项长期活动。无论你来自哪个学院、读什么专业，只要愿意翻开一本书并分享一种视角，这里都有一把为你留着的椅子。"),
("h1","一、关于我们"),("p","读书会坚持“共读、共享、共创”的原则。共读意味着一起把一本书读深，而不是简单交换书单；共享意味着表达真实感受、尊重不同观点；共创意味着把阅读转化为书评、播客、展览和志愿服务。"),
("h2","（一）我们做什么"),("p","每周三晚举行线下共读，每月邀请一位老师或校友做主题分享，每学期举办一次面向全校的图书漂流。除此之外，我们还与校图书馆合作建设荐书专栏。"),
("h2","（二）我们期待怎样的你"),("p","你不需要读得很快，也不需要出口成章。我们更看重持续参与的责任心、认真倾听的耐心，以及愿意把想法写下来并与他人交流的诚意。"),
("h1","二、招募安排"),("p","本学期招募分为线上报名、简短面谈和共读体验三个阶段。各阶段的时间与地点如下表所示，如遇特殊情况将在官方群内提前通知。"),("table",None),
("p","欢迎在报名前参加任意一场开放活动，亲身感受读书会的气氛。活动现场也提供纸质报名表，但线上提交将更快收到确认。"),
("h1","三、一起读过的光"),("p","上学期，我们围绕“人与海”主题共读了四本书，组织了五次讨论，并把成员的短评整理成一本小小的册子。每一次翻页，都是一次与陌生经验的相遇。"),("image",None),("caption","图 1  星渊读书会共读现场（原创示意素材）"),
("h2","（一）你需要投入什么"),("p","1. 每周至少投入两小时完成共读内容，并在讨论前写下一段不少于一百字的阅读札记。"),("p","2. 每学期至少主持一次15分钟的片段分享，或承担一次活动记录、海报设计等志愿工作。"),("p","3. 尊重他人的阅读节奏，不剧透尚未讨论的章节，不把不同观点当作对人的否定。"),
("h1","四、你将收获"),("p","你会获得一群可以认真讨论问题的朋友，逐步建立稳定阅读与表达的习惯，也可能第一次发现：那些你以为表达不清的感受，早已有人温柔地写下来。"),("p","读书会还将为完整参与一学期的成员提供志愿服务证明；优秀书评将推荐至校园媒体或读书会年度小册发表。"),
("h1","五、报名方式"),("p","请于 2027 年 3 月 5 日 22:00 前填写线上报名表，并提交一段简短自我介绍，说明你最想读的一本书以及原因。报名结果将于 3 月 12 日前通过短信或邮件通知。"),("p","如果还有疑问，欢迎到学生活动中心 305 室找我们，或在招募群中提问。愿你在这里读到好书，也读到更辽阔的自己。"),("right","星渊读书会 · 2027 年 1 月")]
SCHEDULE=[("阶段","时间","形式 / 地点"),("线上报名","2 月 20 日—3 月 5 日","线上提交"),("简短面谈","3 月 8 日—3 月 10 日","图书馆 202"),("共读体验","3 月 14 日 19:00","学生活动中心"),("录用通知","3 月 18 日前","短信 / 邮件")]

def cover_art(path):
    W,H=1000,500; img=Image.new("RGB",(W,H)); d=ImageDraw.Draw(img)
    for y in range(H):
        t=y/H; d.line((0,y,W,y),fill=(int(220-38*t),int(240-15*t),int(233-4*t)))
    random.seed(8)
    for _ in range(28):
        x,y=random.randint(30,W-30),random.randint(22,255); r=random.choice([2,3,4]); d.ellipse((x-r,y-r,x+r,y+r),fill="#f2c77e")
    d.ellipse((235,375,765,455),fill="#bbd8d2")
    d.polygon([(500,155),(250,190),(210,390),(500,440)],fill="#fffdf6"); d.polygon([(500,155),(750,190),(790,390),(500,440)],fill="#f5ead6"); d.line((500,155,500,440),fill="#8db7ae",width=6)
    for i in range(8):
        y=210+i*24; d.line((270-i*5,y,475,y+8),fill="#9fc3bd",width=4); d.line((525,y+8,730+i*5,y),fill="#c4b89f",width=4)
    d.polygon([(505,154),(540,158),(538,250),(522,234),(507,254)],fill="#e38364")
    fp=Path(r"C:\Windows\Fonts\msyh.ttc")
    if fp.exists():
        d.text((62,50),"在书页之间，遇见海",font=ImageFont.truetype(str(fp),34),fill="#174a54"); d.text((66,103),"XINGYUAN READING CLUB · 2027",font=ImageFont.truetype(str(fp),21),fill="#4e8587")
    img.save(path)

def build_longdoc(starter,reference,art,make_reference=False):
    doc=Document(); style_doc(doc); margins(doc.sections[0])
    if not make_reference:
        p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.first_line_indent=Pt(0); r=p.add_run("星渊读书会 2027 春季招募启事"); set_font(r,"宋体",16,False,"000000")
        p=doc.add_paragraph(); p.paragraph_format.first_line_indent=Pt(0); p.add_run("把一本好书，交给下一位读者")
        for kind,text in LONGFORM:
            if kind=="table":
                t=doc.add_table(rows=len(SCHEDULE),cols=3); t.style="Table Grid"
                for i,row in enumerate(SCHEDULE):
                    for j,val in enumerate(row): t.cell(i,j).text=val
            elif kind in ("h1","h2","p","right"):
                p=doc.add_paragraph(text)
                if kind=="right": p.alignment=WD_ALIGN_PARAGRAPH.RIGHT
            elif kind=="caption": doc.add_paragraph("（此处插入配图并添加图注）")
            elif kind=="image": doc.add_paragraph("【配图位置：插入所给图片，并设为四周型环绕】")
        doc.save(starter); return
    # 封面
    for _ in range(5): doc.add_paragraph()
    for text,east,size,color,bold,space in [("星渊读书会","黑体",22,TEAL,True,0),("2027 春季招募启事","黑体",28,INK,True,16),("把一本好书，交给下一位读者","宋体",16,MUTED,False,22),("星渊读书会 主办  ·  2027 年 1 月","宋体",11,MUTED,False,100)]:
        p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.space_before=Pt(space); r=p.add_run(text); set_font(r,east,size,bold,color)
    doc.add_page_break()
    p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.first_line_indent=Pt(0); r=p.add_run("目  录"); set_font(r,"黑体",20,True,INK)
    p=doc.add_paragraph(); p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.line_spacing=1.5; field_simple(p,' TOC \\o "1-2" \\h \\z \\u ',"打开后请右键更新目录")
    sec=doc.add_section(WD_SECTION.NEW_PAGE); margins(sec); sec.header.is_linked_to_previous=False; sec.footer.is_linked_to_previous=False
    hp=sec.header.paragraphs[0]; hp.alignment=WD_ALIGN_PARAGRAPH.RIGHT; hr=hp.add_run("星渊读书会  ·  2027 春季招新"); set_font(hr,"宋体",9,False,MUTED); bottom_border(hp)
    fp=sec.footer.paragraphs[0]; fp.alignment=WD_ALIGN_PARAGRAPH.CENTER; rr=fp.add_run("第 "); set_font(rr,"宋体",9,False,MUTED); field_simple(fp," PAGE ","1",9); rr=fp.add_run(" 页"); set_font(rr,"宋体",9,False,MUTED)
    pg=OxmlElement("w:pgNumType"); pg.set(qn("w:start"),"1"); sec._sectPr.append(pg)
    for kind,text in LONGFORM:
        if kind in ("h1","h2"): doc.add_heading(text,level=int(kind[-1]))
        elif kind=="p": doc.add_paragraph(text)
        elif kind=="right":
            p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.RIGHT; p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.space_before=Pt(16); r=p.add_run(text); set_font(r,"宋体",12,color=MUTED)
        elif kind=="table":
            t=doc.add_table(rows=len(SCHEDULE),cols=3); t.style="Table Grid"; t.alignment=WD_TABLE_ALIGNMENT.CENTER; widths=[Cm(3.6),Cm(6.0),Cm(5.0)]
            for ri,row in enumerate(SCHEDULE):
                for ci,val in enumerate(row):
                    c=t.cell(ri,ci); c.width=widths[ci]; c.text=""; c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
                    p=c.paragraphs[0]; p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.line_spacing=1.15; r=p.add_run(val); set_font(r,"微软雅黑",10.5,ri==0,"FFFFFF" if ri==0 else INK)
                    if ri==0: shade_cell(c,TEAL)
                    elif ri%2==0: shade_cell(c,"F0F7F4")
            repeat_header(t.rows[0]); doc.add_paragraph()
        elif kind=="image":
            p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.first_line_indent=Pt(0); p.add_run().add_picture(str(art),width=Cm(13.2))
        elif kind=="caption":
            p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.first_line_indent=Pt(0); r=p.add_run(text); set_font(r,"宋体",10,False,MUTED)
    doc.save(reference)

RECORDS=[("林星","计算机学院","软件工程","特等奖",2000),("江鲸","文学院","汉语言文学","一等奖",1200),("许晚","商学院","会计学","二等奖",800),("沈知","计算机学院","数据科学","一等奖",1200),("周禾","外国语学院","英语","三等奖",500),("顾潮","艺术学院","视觉传达","特等奖",2000),("陆青","理学院","应用化学","二等奖",800),("叶舟","商学院","市场营销","三等奖",500)]

def merge_field(p,name,display=None,numeric=False):
    r=p.add_run(); set_font(r,"宋体",12); els=[]
    b=OxmlElement("w:fldChar"); b.set(qn("w:fldCharType"),"begin"); els.append(b)
    it=OxmlElement("w:instrText"); it.set(qn("xml:space"),"preserve"); it.text=(f' MERGEFIELD {name} \\# "#,##0.00" ' if numeric else f' MERGEFIELD {name} \\* MERGEFORMAT '); els.append(it)
    sep=OxmlElement("w:fldChar"); sep.set(qn("w:fldCharType"),"separate"); els.append(sep)
    t=OxmlElement("w:t"); t.text=display if display is not None else f"«{name}»"; els.append(t)
    end=OxmlElement("w:fldChar"); end.set(qn("w:fldCharType"),"end"); els.append(end)
    for el in els: r._r.append(el)

def invitation(path,mode):
    doc=Document(); style_doc(doc); margins(doc.sections[0],top=2.0,bottom=2.0,left=2.8,right=2.8)
    p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.first_line_indent=Pt(0); r=p.add_run("星渊书院"); set_font(r,"黑体",17,True,TEAL)
    p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.space_after=Pt(24); r=p.add_run("2027 春季录取通知书"); set_font(r,"黑体",25,True,INK)
    p=doc.add_paragraph(); p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.space_after=Pt(12); r=p.add_run("亲爱的 "); set_font(r,"宋体",12)
    if mode=="merge": merge_field(p,"姓名")
    else: p.add_run("【姓名】")
    r=p.add_run(" 同学："); set_font(r,"宋体",12)
    doc.add_paragraph("祝贺你！经星渊书院评审委员会综合评议，你已被录取为“春芽共读计划”2027 年春季学员。愿你在书页之间，遇见更辽阔的海。")
    for label,field,numeric in [("学院","学院",False),("专业","专业",False),("所获奖项","奖项",False),("奖学金金额","金额",True)]:
        p=doc.add_paragraph(); p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.left_indent=Cm(1.2); p.paragraph_format.space_after=Pt(3); r=p.add_run(f"{label}："); set_font(r,"宋体",12,True)
        if numeric: r=p.add_run("¥"); set_font(r,"宋体",12)
        if mode=="merge": merge_field(p,field,numeric=numeric)
        else: p.add_run(f"【{field}】")
    doc.add_paragraph("请于 2027 年 3 月 1 日 9:00—17:00 携带本通知书及学生证，到学生活动中心 305 室办理报到手续。如无法按时到场，请提前联系书院办公室。")
    p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.RIGHT; p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.space_before=Pt(30); r=p.add_run("星渊书院招生办公室"); set_font(r,"宋体",12)
    p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.RIGHT; p.paragraph_format.first_line_indent=Pt(0); r=p.add_run("2027 年 1 月 15 日"); set_font(r,"宋体",12)
    doc.save(path)

def build_mailmerge():
    folder=ROOT/"word-mailmerge"; folder.mkdir(parents=True,exist_ok=True)
    wb=Workbook(); ws=wb.active; ws.title="获奖名单"; ws.append(["姓名","学院","专业","奖项","金额"])
    for row in RECORDS: ws.append(list(row))
    for c in ws[1]:
        c.font=Font(name="微软雅黑",bold=True,color="FFFFFF"); c.fill=PatternFill("solid",fgColor=TEAL); c.alignment=Alignment(horizontal="center")
    for row in ws.iter_rows(min_row=2,max_row=9,min_col=5,max_col=5):
        for c in row: c.number_format='¥#,##0.00'
    for col,w in zip("ABCDE",[12,18,18,14,15]): ws.column_dimensions[col].width=w
    ws.freeze_panes="A2"; wb.save(folder/"获奖名单_数据源.xlsx")
    invitation(folder/"邀请函_主文档_素材.docx","plain"); invitation(folder/"邀请函_主文档_参考.docx","merge")
    doc=Document(); style_doc(doc); margins(doc.sections[0],top=1.9,bottom=1.9,left=2.8,right=2.8)
    for idx,(name,college,major,award,amount) in enumerate(RECORDS):
        if idx: doc.add_page_break()
        p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.RIGHT; p.paragraph_format.first_line_indent=Pt(0); r=p.add_run("星渊书院 · 录取通知书（合并结果示例）"); set_font(r,"宋体",9,False,MUTED)
        p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.space_before=Pt(40); p.paragraph_format.space_after=Pt(24); r=p.add_run("2027 春季录取通知书"); set_font(r,"黑体",25,True,INK)
        doc.add_paragraph(f"亲爱的 {name} 同学："); doc.add_paragraph("祝贺你！经星渊书院评审委员会综合评议，你已被录取为“春芽共读计划”2027 年春季学员。愿你在书页之间，遇见更辽阔的海。")
        for lab,val in [("学院",college),("专业",major),("所获奖项",award),("奖学金金额",f"¥{amount:,.2f}")]:
            p=doc.add_paragraph(); p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.left_indent=Cm(1.2); r=p.add_run(f"{lab}："); set_font(r,"宋体",12,True); r=p.add_run(val); set_font(r,"宋体",12)
        doc.add_paragraph("请于 2027 年 3 月 1 日 9:00—17:00 携带本通知书及学生证，到学生活动中心 305 室办理报到手续。")
        p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.RIGHT; p.paragraph_format.first_line_indent=Pt(0); p.paragraph_format.space_before=Pt(20); p.add_run("星渊书院招生办公室")
        p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.RIGHT; p.paragraph_format.first_line_indent=Pt(0); p.add_run("2027 年 1 月 15 日")
    doc.save(folder/"录取通知书_合并结果示例.docx")

if __name__=="__main__":
    folder=ROOT/"word-longdoc"; folder.mkdir(parents=True,exist_ok=True); art=folder/"读书会_配图.png"; cover_art(art); build_longdoc(folder/"星渊读书会_招募启事_素材.docx",folder/"星渊读书会_招募启事_参考.docx",art,False); build_longdoc(folder/"星渊读书会_招募启事_素材.docx",folder/"星渊读书会_招募启事_参考.docx",art,True); build_mailmerge(); print("Word assets ready",ROOT)
