# -*- coding: utf-8 -*-
"""生成 WPS 演示实操：两套原创素材（朴素骨架）与视觉参考（静态版式）。"""
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION, XL_LABEL_POSITION
from pptx.oxml.ns import qn
from pptx.oxml.xmlchemy import OxmlElement

ROOT=Path(__file__).resolve().parents[1]/"assets"/"practice"/"wps"
INK="173B44"; TEAL="176B73"; CORAL="D97D5B"; CREAM="F8F1E6"; GOLD="E5B86A"; MUTED="5C7378"; PAPER="FFFDF8"
SW,SH=Inches(13.333),Inches(7.5)

def rgb(h): return RGBColor.from_string(h)
def rect(slide,x,y,w,h,fill,radius=False):
    shp=slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE,Inches(x),Inches(y),Inches(w),Inches(h)); shp.fill.solid(); shp.fill.fore_color.rgb=rgb(fill); shp.line.fill.background()
    if radius:
        try: shp.adjustments[0]=0.08
        except Exception: pass
    return shp

def text(slide,x,y,w,h,value,size=20,color=INK,bold=False,align=PP_ALIGN.LEFT,valign=MSO_ANCHOR.TOP,spacing=1.12):
    tb=slide.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h)); tf=tb.text_frame; tf.clear(); tf.word_wrap=True; tf.margin_left=0; tf.margin_right=0; tf.margin_top=0; tf.margin_bottom=0; tf.vertical_anchor=valign
    for i,line in enumerate(str(value).split("\n")):
        p=tf.paragraphs[0] if i==0 else tf.add_paragraph(); p.text=line; p.alignment=align; p.line_spacing=spacing
        for r in p.runs:
            r.font.name="Microsoft YaHei"; r.font.size=Pt(size); r.font.bold=bold; r.font.color.rgb=rgb(color)
            rPr=r._r.get_or_add_rPr(); ea=OxmlElement("a:ea"); ea.set("typeface","Microsoft YaHei"); rPr.append(ea)
    return tb

def blank(prs,bg=CREAM):
    s=prs.slides.add_slide(prs.slide_layouts[6]); f=s.background.fill; f.solid(); f.fore_color.rgb=rgb(bg); return s

def header(s,kicker,title,num):
    text(s,0.72,0.45,10.8,0.32,kicker,11,TEAL,True,spacing=1.0); text(s,0.70,0.86,11.9,0.72,title,29,INK,True); rect(s,0.72,1.66,0.62,0.055,CORAL); text(s,11.95,6.94,0.66,0.3,f"{num:02d}",11,MUTED,True,align=PP_ALIGN.RIGHT)

def footer(s): text(s,0.72,6.94,7.0,0.28,"星渊读书会 · 2027 春季",9,MUTED)
def notes(s,body): s.notes_slide.notes_text_frame.text=body

def raw_deck(slides,path):
    prs=Presentation(); prs.slide_width=Inches(10); prs.slide_height=Inches(7.5)
    for title,body in slides:
        s=prs.slides.add_slide(prs.slide_layouts[1]); s.shapes.title.text=title; s.placeholders[1].text=body
    prs.save(path)

def color_points(chart,colors):
    for idx,col in enumerate(colors):
        pt=chart.series[0].points[idx]; pt.format.fill.solid(); pt.format.fill.fore_color.rgb=rgb(col)

LAUNCH=[("2027 校园读书节","在书页之间，遇见更辽阔的海\n星渊读书会 · 春季系列活动方案"),("目录","01  活动概览\n02  日程安排\n03  参与数据\n04  好书推荐\n05  如何报名"),("活动概览","图书漂流｜让好书遇见下一位读者\n主题讲座｜与作者、老师面对面\n共读打卡｜二十一天阅读陪伴\n书评征集｜把感受写成光"),("活动日程","3月5日 报名截止\n3月中旬 共读体验\n4月上旬 图书漂流\n4月23日 世界读书日分享"),("参与数据（人次）","图书漂流  120\n主题讲座  180\n共读打卡  150\n书评征集  90"),("好书推荐","《海风与岛屿》｜在远方辨认自己\n《微光手记》｜记录平凡日子里的亮\n《万物的尺度》｜用好奇心重新看世界"),("报名方式","招募对象：全校在读学生\n报名截止：2027 年 3 月 5 日 22:00\n活动地点：学生活动中心 / 图书馆\n主办：星渊读书会")]
REPORT=[("阅读数据故事","2027 春季校园阅读观察\n星渊读书会 · 数据汇报"),("一句结论，先看全局","学期总借阅量 3260 册\n参与读者 860 人\n人均借阅 3.8 本\n较上学年同期增长 12%"),("哪个年级读得最多？","大一：920 册\n大二：860 册\n大三：640 册\n大四：480 册\n研究生：360 册\n洞察：低年级是借阅主力"),("学期中有两个借阅高峰","9月：480 册\n10月：560 册\n11月：610 册\n12月：880 册\n1月：730 册\n洞察：12 月与 1 月借阅量明显上升"),("什么书最受欢迎？","文学：1260 册\n社会科学：860 册\n科技：620 册\n艺术：300 册\n其他：220 册\n洞察：文学与社科合计约占总借阅量 65%"),("从数据到行动","行动一：在 12 月前增加热门书复本与专题书展\n行动二：面向大三、大四开展小型深度共读\n行动三：把文学热度转化为书评与分享活动"),("数据说明与行动原则","数据口径：2026 年 9 月至 2027 年 1 月\n总借阅 3260 册，参与读者 860 人\n数据为本站原创教学情境，仅用于演示")]
DATA=[("2027 校园读书节","在书页之间，遇见更辽阔的海\n星渊读书会 · 春季系列活动方案")]

def build_launch():
    folder=ROOT/"ppt-launch"; folder.mkdir(parents=True,exist_ok=True); raw_deck(LAUNCH,folder/"校园读书节_素材.pptx")
    p=Presentation(); p.slide_width=SW; p.slide_height=SH
    # 01 cover
    s=blank(p,INK)
    for d,col in [(4.7,"215865"),(3.65,"2C727C"),(2.6,"3C9298")]:
        c=s.shapes.add_shape(MSO_SHAPE.OVAL,Inches(11.05-d/2),Inches(3.65-d/2),Inches(d),Inches(d)); c.fill.background(); c.line.color.rgb=rgb(col); c.line.width=Pt(2)
    rect(s,0.78,0.78,0.55,0.07,CORAL); text(s,0.78,0.98,8.8,0.35,"XINGYUAN READING CLUB   /   2027",13,"9AD4C8",True,spacing=1.0)
    text(s,0.74,2.14,10.6,1.0,"2027 校园读书节",48,PAPER,True); text(s,0.78,3.35,8.5,0.6,"在书页之间，遇见更辽阔的海",25,GOLD); text(s,0.8,5.17,8.3,0.9,"春季系列活动方案\n星渊读书会  ·  学生活动中心",15,"B7D3D1",spacing=1.6); text(s,10.6,5.8,1.95,0.9,"READ\nTOGETHER",11,"6CB2AC",True,align=PP_ALIGN.RIGHT,spacing=1.2); notes(s,"大家好，欢迎来到星渊读书会 2027 校园读书节。今天用大约五分钟，和大家分享我们为这个春天准备的四件事。开场可以稍作停顿，让观众先看到主题。")
    # 02 TOC
    s=blank(p); header(s,"CONTENTS  /  目录","这个春天，我们一起做四件事",2)
    for i,(num,t,sub) in enumerate([("01","活动概览","四场关于书与人的相遇"),("02","日程安排","从三月到世界读书日"),("03","参与数据","用数字看见阅读的温度"),("04","好书推荐","三本值得交换的书"),("05","如何报名","把名字写进下一页")]):
        y=2.03+i*0.86; text(s,0.78,y,0.65,0.42,num,19,CORAL if i%2==0 else TEAL,True); text(s,1.55,y-0.025,2.6,0.46,t,23,INK,True); text(s,4.1,y+0.03,6.5,0.4,sub,15,MUTED); rect(s,0.78,y+0.64,10.5,0.012,"D8E5DF")
    text(s,10.85,3.0,1.8,1.4,"05",78,"E4D8C4",True,align=PP_ALIGN.RIGHT); footer(s); notes(s,"先交代结构：我们会先看活动有哪些，再看什么时候发生、过去的数据给了我们什么启发，最后推荐三本书并说明报名方式。")
    # 03 cards
    s=blank(p); header(s,"01  /  WHAT WE DO","四种方式，让阅读发生",3)
    for i,(num,t,d,tag) in enumerate([("01","图书漂流","带一本读过的书来，\n换一本想读的书走。","让好书流动"),("02","主题讲座","每月一次，与老师、\n校友面对面交流。","让问题被听见"),("03","共读打卡","二十一天陪伴计划，\n每天读一点、记一点。","让习惯慢慢长"),("04","书评征集","把一句感受写完整，\n让思想被看见。","让感受留下")]):
        x=0.72+i*3.08; rect(s,x,2.05,2.82,3.86,"FFFDF8" if i!=1 else "DCEFEB",True); text(s,x+0.24,2.27,1.2,0.5,num,27,CORAL if i%2==0 else TEAL,True); text(s,x+0.24,2.96,2.4,0.48,t,23,INK,True); text(s,x+0.24,3.62,2.38,1.05,d,15,INK,spacing=1.45); text(s,x+0.24,5.22,2.4,0.32,tag,12,MUTED,True)
    footer(s); notes(s,"这四件事分别对应资源的流动、人与人的连接、持续的行动和输出的表达。每项可以独立参加，也可以串成完整路径。")
    # 04 timeline
    s=blank(p); header(s,"02  /  WHEN","把相遇写进日历",4); rect(s,0.74,2.12,0.08,4.05,"DDEAE5")
    for i,(date_,title,desc) in enumerate([("MARCH 05","报名截止","线上提交报名表，简单写下你想读的一本书。"),("MARCH 14","共读体验日","学生活动中心，一起完成一次十五分钟片段共读。"),("APRIL 08","图书漂流市集","带一本旧书交换一颗新的好奇心，设置共读摊位。"),("APRIL 23","世界读书日分享","优秀书评与共读小组做春季成果展示。")]):
        y=2.06+i*1.02; dot=s.shapes.add_shape(MSO_SHAPE.OVAL,Inches(0.61),Inches(y+0.11),Inches(0.34),Inches(0.34)); dot.fill.solid(); dot.fill.fore_color.rgb=rgb(CORAL if i==3 else TEAL); dot.line.fill.background(); text(s,1.12,y,1.85,0.35,date_,11,CORAL if i==3 else TEAL,True); text(s,3.05,y-0.03,3.0,0.4,title,20,INK,True); text(s,6.15,y+0.025,6.05,0.5,desc,14,MUTED)
    footer(s); notes(s,"四个时间点节奏很清楚：先报名、再体验、到四月做漂流和成果分享。如果时间有限，可以重点提醒三月五日截止。")
    # 05 chart
    s=blank(p); header(s,"03  /  DATA","四种参与方式，主题讲座最受欢迎",5)
    cd=CategoryChartData(); cd.categories=["图书漂流","主题讲座","共读打卡","书评征集"]; cd.add_series("预计参与人次",(120,180,150,90))
    ch=s.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED,Inches(0.82),Inches(2.02),Inches(8.15),Inches(4.55),cd).chart; ch.has_legend=False; ch.has_title=False; ch.value_axis.visible=False; ch.value_axis.has_major_gridlines=False; ch.category_axis.tick_labels.font.size=Pt(14)
    plot=ch.plots[0]; plot.gap_width=78; plot.has_data_labels=True; plot.data_labels.font.size=Pt(16); plot.data_labels.font.bold=True; plot.data_labels.font.color.rgb=rgb(INK); plot.data_labels.position=XL_LABEL_POSITION.OUTSIDE_END
    try: color_points(ch,[ "7FC5BA",CORAL,"7FC5BA","7FC5BA"])
    except Exception as e: print("point color skipped",e)
    rect(s,9.4,2.3,3.12,3.68,"DCEFEB",True); text(s,9.72,2.64,2.5,0.35,"预计总参与",12,TEAL,True); text(s,9.66,3.12,2.6,0.9,"540",53,INK,True); text(s,9.72,4.16,2.5,0.35,"人次",15,MUTED); text(s,9.72,4.86,2.45,0.82,"主题讲座占比最高\n可作为重点场次预留座位",13,INK,spacing=1.4)
    footer(s); notes(s,"这页只讲一个结论：四项活动里主题讲座预计参与人次最高，达到180人次，因此我们建议把学生活动中心的主场留给讲座。数据是本方案预测，不是实际统计。")
    # 06 books
    s=blank(p); header(s,"04  /  BOOKS","三本值得交换的书",6)
    for i,(n,t,sub,cat) in enumerate([("01","海风与岛屿","在远方辨认自己","文学 · 旅行"),("02","微光手记","记录平凡日子里的亮","散文 · 生活"),("03","万物的尺度","用好奇心重新看世界","科普 · 通识")]):
        x=0.76+i*4.08; rect(s,x,2.06,3.73,3.96,["D5EBE5","F7E4D9","E4E8F3"][i],True); rect(s,x+0.27,2.3,0.15,1.26,["176B73","C46D50","5C6FA3"][i]); text(s,x+0.62,2.28,1.7,0.32,f"BOOK {n}",10,["176B73","A4573D","4D5C86"][i],True); text(s,x+0.62,2.72,2.85,0.55,t,25,INK,True); text(s,x+0.28,4.02,3.2,0.72,sub,18,INK); text(s,x+0.28,5.48,2.9,0.3,cat,12,MUTED,True)
    footer(s); notes(s,"三本书覆盖文学、生活散文与科普，适合不同阅读偏好。推荐时不必逐页介绍，可以请现场成员举手选择最想读的一本，为后续共读分组。")
    # 07 CTA
    s=blank(p,TEAL); text(s,0.85,0.73,8.2,0.35,"JOIN US  /  报名方式",13,"BFE6DD",True); text(s,0.8,1.7,11.4,1.45,"把名字，写进下一页。",43,PAPER,True); rect(s,0.85,3.54,9.6,0.03,"72B8B0"); text(s,0.85,3.95,6.8,1.45,"报名截止  2027 年 3 月 5 日 22:00\n招募对象  全校在读学生\n活动地点  学生活动中心 / 图书馆",18,"E2F2EE",spacing=1.75); rect(s,10.05,3.78,2.37,2.37,PAPER,True); text(s,10.22,4.05,2.04,1.8,"星渊\n读书会",31,TEAL,True,align=PP_ALIGN.CENTER,spacing=1.1); text(s,0.85,6.55,9.0,0.35,"主办：星渊读书会  ·  期待与你翻开同一本书",12,"BFE6DD"); notes(s,"最后用一句话收束：如果你也想在春天读一本好书、认识一群认真讨论的人，请在三月五日前报名。留一点时间回答现场问题。")
    # hidden backup
    s=blank(p); header(s,"BACKUP  /  备用页","备用：场地与物资清单",9); text(s,0.82,2.0,11.9,3.2,"• 主会场：学生活动中心多功能厅，预计座位 180 个。\n• 图书漂流：长桌 6 张、分类牌 4 个、借阅登记二维码。\n• 共读体验：圆桌 8 组，每组桌牌、纸笔与讨论卡。\n• 宣传物料：主题海报、易拉宝、活动打卡贴纸。\n• 应急：准备离线报名表，音视频提前一天在场地测试。",20,INK,spacing=1.55); s._element.set("show","0"); notes(s,"备用页正常放映时隐藏，答问环节如需说明物资安排可取消隐藏或跳转到本页。")
    p.save(folder/"校园读书节_参考.pptx")

def build_report():
    folder=ROOT/"ppt-report"; folder.mkdir(parents=True,exist_ok=True); raw_deck(REPORT,folder/"阅读数据故事_素材.pptx")
    p=Presentation(); p.slide_width=SW; p.slide_height=SH
    # cover
    s=blank(p,INK); rect(s,8.78,0,4.55,7.5,"18515C")
    for i,h in enumerate([1.4,2.0,2.8,3.6,4.7]): rect(s,9.22+i*0.7,6.1-h,0.4,h,["2A747E","328791","42A19F",GOLD,"E28B66"][i],True)
    text(s,9.15,1.12,3.7,0.5,"READING OBSERVATORY",11,"9AD4C8",True); text(s,0.8,1.45,8.2,0.45,"星渊读书会  /  2027 春季",15,"9AD4C8",True); text(s,0.76,2.25,8.1,1.5,"阅读数据\n故事",53,PAPER,True,spacing=1.08); rect(s,0.82,4.35,0.72,0.07,CORAL); text(s,0.82,4.75,7.7,0.9,"从借阅数字里，看见一群人的阅读日常",22,GOLD); text(s,0.82,6.3,7.5,0.4,"数据区间：2026.09 — 2027.01",12,"B7D3D1"); notes(s,"今天分享的是 2026 年秋季到 2027 年 1 月的校园阅读观察。我们不堆数字，而是借数据回答三个问题：谁在读、什么时候读、读什么。")
    # overview
    s=blank(p); header(s,"01  /  OVERVIEW","阅读，正在成为日常习惯",2)
    for i,(num,unit,lab) in enumerate([("3,260","册","学期总借阅量"),("860","人","参与读者"),("3.8","本","人均借阅"),("+12%","","较上学年同期")]):
        x=0.72+i*3.08; rect(s,x,2.11,2.83,2.52,PAPER if i%2==0 else "E0EFEB",True); text(s,x+0.24,2.44,2.4,0.8,num,40,CORAL if i==3 else TEAL,True)
        if unit: text(s,x+2.16,2.82,0.5,0.35,unit,15,MUTED,True)
        text(s,x+0.24,3.64,2.5,0.36,lab,15,INK)
    text(s,0.8,5.15,11.7,0.85,"洞察：参与面在扩大，但人均 3.8 本意味着我们仍有空间把“偶尔读”变成“持续读”。",18,INK); rect(s,0.8,6.08,1.5,0.38,"DCEFEB",True); text(s,0.91,6.13,1.4,0.24,"KEY TAKEAWAY",8,TEAL,True); footer(s); notes(s,"先看四个总体数字：借阅量3260册、860位读者参与、人均3.8本、同比增长12%。请强调增长的积极面，同时指出人均频次还有提升空间，为最后一页行动埋下伏笔。")
    # grade chart
    s=blank(p); header(s,"02  /  BY GRADE","低年级是借阅主力，深度阅读可向高年级延伸",3); cd=CategoryChartData(); cd.categories=["大一","大二","大三","大四","研究生"]; cd.add_series("借阅量（册）",(920,860,640,480,360))
    ch=s.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED,Inches(0.78),Inches(2.02),Inches(8.0),Inches(4.55),cd).chart; ch.has_legend=False; ch.has_title=False; ch.value_axis.visible=False; ch.value_axis.has_major_gridlines=False; ch.category_axis.tick_labels.font.size=Pt(15); plot=ch.plots[0]; plot.gap_width=68; plot.has_data_labels=True; plot.data_labels.font.size=Pt(15); plot.data_labels.font.bold=True; plot.data_labels.position=XL_LABEL_POSITION.OUTSIDE_END
    try: color_points(ch,[CORAL,"73BEB4","A7D7CE","A7D7CE","A7D7CE"])
    except Exception as e: print("grade colors skipped",e)
    rect(s,9.28,2.3,3.24,3.68,PAPER,True); text(s,9.55,2.63,2.7,0.35,"大一 · 最高",12,CORAL,True); text(s,9.5,3.1,2.7,0.85,"920",44,INK,True); text(s,9.55,4.07,2.7,0.35,"册，占总量约 28%",14,MUTED); text(s,9.55,4.92,2.55,0.9,"高年级借阅随课业压力\n下降，可用小型深度共读\n重新建立连接。",14,INK,spacing=1.4); footer(s); notes(s,"看各年级：大一借阅量最高，大二接近，大三之后下降。这里不做因果断言，只提出一种可验证的行动假设：高年级可能更需要灵活的小组活动，而不是大型讲座。")
    # monthly line
    s=blank(p); header(s,"03  /  BY MONTH","学期末迎来借阅高峰，12 月最亮眼",4); cd=CategoryChartData(); cd.categories=["9月","10月","11月","12月","1月"]; cd.add_series("借阅量（册）",(480,560,610,880,730))
    ch=s.shapes.add_chart(XL_CHART_TYPE.LINE_MARKERS,Inches(0.8),Inches(2.02),Inches(8.25),Inches(4.55),cd).chart; ch.has_legend=False; ch.has_title=False; ch.value_axis.visible=False; ch.value_axis.has_major_gridlines=False; ch.category_axis.tick_labels.font.size=Pt(15); ser=ch.series[0]; ser.format.line.color.rgb=rgb(TEAL); ser.format.line.width=Pt(3.5); plot=ch.plots[0]; plot.has_data_labels=True; plot.data_labels.font.size=Pt(15); plot.data_labels.font.bold=True; plot.data_labels.position=XL_LABEL_POSITION.ABOVE; plot.data_labels.font.color.rgb=rgb(INK)
    rect(s,9.38,2.34,3.14,3.62,"DCEFEB",True); text(s,9.66,2.68,2.5,0.35,"12 月峰值",12,TEAL,True); text(s,9.61,3.16,2.5,0.9,"880",47,CORAL,True); text(s,9.66,4.23,2.5,0.35,"册，环比 +44%",14,MUTED); text(s,9.66,5.0,2.45,0.9,"可在 11 月底前置热门书\n展与讲座，承接期末需求。",14,INK,spacing=1.4); footer(s); notes(s,"折线展示五个月的变化：从九月480册上升到十二月880册，一月略有回落但仍处高位。洞察是需求在学期末集中释放，因此活动可以在11月底提前预热。")
    # categories doughnut
    s=blank(p); header(s,"04  /  BY SUBJECT","文学与社科，撑起借阅的大半边天",5); cd=CategoryChartData(); cd.categories=["文学","社会科学","科技","艺术","其他"]; cd.add_series("借阅量",(1260,860,620,300,220))
    ch=s.shapes.add_chart(XL_CHART_TYPE.DOUGHNUT,Inches(0.83),Inches(2.12),Inches(5.55),Inches(4.38),cd).chart; ch.has_title=False; ch.has_legend=True; ch.legend.position=XL_LEGEND_POSITION.RIGHT; ch.legend.include_in_layout=False; ch.legend.font.size=Pt(13); plot=ch.plots[0]; plot.has_data_labels=True; plot.data_labels.number_format='0%'; plot.data_labels.font.size=Pt(12); plot.data_labels.font.bold=True
    try: color_points(ch,["176B73","E28B66",GOLD,"7FA5BA","CDBBB0"])
    except Exception as e: print("doughnut colors skipped",e)
    for i,(num,lab) in enumerate([("65%","文学 + 社科占比"),("1,260","文学借阅量（册）"),("620","科技类借阅量（册）")]):
        y=2.22+i*1.34; rect(s,7.05,y,5.27,1.08,PAPER,True); text(s,7.29,y+0.18,1.8,0.65,num,29,TEAL if i!=2 else CORAL,True); text(s,9.03,y+0.32,3.1,0.45,lab,16,INK)
    footer(s); notes(s,"文学1260册、社科860册，两者合计约占总量65%。圆环图用来说明构成，不用于精确比较相近的两类；科技类620册仍然可观，可作为下一阶段专题推荐方向。")
    # actions
    s=blank(p); header(s,"05  /  ACTIONS","把数据变成三个具体行动",6)
    for i,(num,t,d,tag) in enumerate([("01","把书放到需要的时候","在 11 月底前置热门书展与复本采购，承接 12 月阅读高峰。","对应：月度趋势"),("02","让深度共读靠近高年级","面向大三、大四与研究生开设小型主题共读，尊重他们的时间碎片。","对应：年级分布"),("03","让阅读被表达出来","围绕文学与社科热门主题征集书评，打通从输入到输出的路径。","对应：类别偏好")]):
        y=2.05+i*1.40; rect(s,0.78,y,11.58,1.15,PAPER if i!=1 else "DFF0EB",True); text(s,1.0,y+0.25,0.8,0.5,num,25,CORAL if i==0 else TEAL,True); text(s,1.88,y+0.22,3.6,0.48,t,21,INK,True); text(s,5.52,y+0.25,5.15,0.8,d,14,INK,spacing=1.25); text(s,10.7,y+0.45,1.45,0.3,tag,10,MUTED,True,align=PP_ALIGN.RIGHT)
    footer(s); notes(s,"最后一页把三条洞察转成三个行动：采购与书展贴着时间峰值，深度共读针对高年级需求，书评活动承接文学社科的内容优势。每个行动都能对应前面一页的证据。")
    # backup
    s=blank(p); header(s,"BACKUP  /  数据说明","口径、来源与说明",7); text(s,0.82,2.05,11.8,3.3,"• 统计区间：2026 年 9 月—2027 年 1 月。\n• 总借阅量 3,260 册；参与读者 860 人；人均约 3.8 本。\n• 各年级：大一 920、大二 860、大三 640、大四 480、研究生 360。\n• 各月：9 月 480、10 月 560、11 月 610、12 月 880、1 月 730。\n• 类别：文学 1260、社会科学 860、科技 620、艺术 300、其他 220。\n• 本演示中的数据为本站原创教学情境，仅用于练习数据叙事与演示设计。",20,INK,spacing=1.5); s._element.set("show","0"); notes(s,"如有人问数据从哪里来，说明这是原创教学情境而非真实调研。展示时可说明百分比经过四舍五入。")
    p.save(folder/"阅读数据故事_参考.pptx")

if __name__=="__main__":
    build_launch(); build_report(); print("PPT assets ready",ROOT)
