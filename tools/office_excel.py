# -*- coding: utf-8 -*-
"""生成 WPS 表格实操素材与参考工作簿。"""
from pathlib import Path
from datetime import date
import random
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.formatting.rule import CellIsRule, DataBarRule
from openpyxl.chart import BarChart, Reference
from openpyxl.worksheet.datavalidation import DataValidation

ROOT=Path(__file__).resolve().parents[1]/"assets"/"practice"/"wps"
INK="173B44"; TEAL="176B73"; CORAL="D97D5B"; MUTED="5C7378"
thin=Side(style="thin",color="C8DCD8"); box=Border(left=thin,right=thin,top=thin,bottom=thin)

def style_range(ws,ref,font_color=INK,fill=None,bold=False,center=False):
    for row in ws[ref]:
        if not isinstance(row,tuple): row=(row,)
        for c in row:
            c.font=Font(name="微软雅黑",size=10.5,bold=bold,color=font_color)
            if fill: c.fill=PatternFill("solid",fgColor=fill)
            c.border=box
            if center: c.alignment=Alignment(horizontal="center",vertical="center")

def build_scores():
    folder=ROOT/"excel-scores"; folder.mkdir(parents=True,exist_ok=True)
    names=["林星","江鲸","许晚","沈知","周禾","顾潮","陆青","叶舟","苏晴","程屿","宋岚","白榆","唐棠","闻溪","季川","向晚","乔木","温言","夏汐","安然"]
    random.seed(202701); rows=[]
    for i,name in enumerate(names,1):
        rows.append([f"202701{i:02d}",name,"软件1班" if i<=10 else "软件2班",random.randint(68,98),random.randint(52,96),random.randint(45,97)])
    for ref in (False,True):
        wb=Workbook(); ws=wb.active; ws.title="期末成绩"; ws.append(["学号","姓名","班级","平时成绩","期中成绩","期末成绩","总评","是否通过","等级","排名"])
        for idx,row in enumerate(rows,2):
            ws.append(row+[None]*4)
            if ref:
                ws[f"G{idx}"]=f"=ROUND(D{idx}*0.3+E{idx}*0.3+F{idx}*0.4,1)"
                ws[f"H{idx}"]=f'=IF(G{idx}>=60,"通过","未通过")'
                ws[f"I{idx}"]=f'=IF(G{idx}>=90,"优秀",IF(G{idx}>=80,"良好",IF(G{idx}>=70,"中等",IF(G{idx}>=60,"及格","不及格"))))'
                ws[f"J{idx}"]=f"=RANK.EQ(G{idx},$G$2:$G$21,0)"
        stats=[("参考人数","=COUNTA(B2:B21)"),("实考人数","=COUNT(G2:G21)"),("及格人数",'=COUNTIF(G2:G21,">=60")'),("优秀人数",'=COUNTIF(I2:I21,"优秀")'),("全体平均分","=ROUND(AVERAGE(G2:G21),2)"),("最高分","=MAX(G2:G21)"),("最低分","=MIN(G2:G21)"),("软件1班平均分",'=ROUND(AVERAGEIF(C2:C21,"软件1班",G2:G21),2)'),("软件2班平均分",'=ROUND(AVERAGEIF(C2:C21,"软件2班",G2:G21),2)')]
        ws["L1"]="统计项目"; ws["M1"]="结果"
        for r,(lab,formula) in enumerate(stats,2): ws[f"L{r}"]=lab; ws[f"M{r}"]=formula if ref else None
        for col,w in zip("ABCDEFGHIJKLM",[13,11,12,11,11,11,10,11,10,8,4,19,13]): ws.column_dimensions[col].width=w
        style_range(ws,"A1:J1","FFFFFF",TEAL,True,True); style_range(ws,"L1:M1","FFFFFF",TEAL,True,True); style_range(ws,"A2:J21",center=True); style_range(ws,"L2:M10")
        ws.row_dimensions[1].height=26; ws.freeze_panes="A2"; ws.page_setup.orientation="landscape"; ws.page_setup.fitToWidth=1; ws.sheet_properties.pageSetUpPr.fitToPage=True
        if ref:
            ws.auto_filter.ref="A1:J21"
            for r in range(2,22): ws[f"G{r}"].number_format="0.0"
            ws.conditional_formatting.add("G2:G21",CellIsRule(operator="lessThan",formula=["60"],fill=PatternFill("solid",fgColor="F8D7CE"),font=Font(color="9C3D2E",bold=True)))
            ws.conditional_formatting.add("G2:G21",CellIsRule(operator="greaterThanOrEqual",formula=["90"],fill=PatternFill("solid",fgColor="CDEBDD"),font=Font(color="17624F",bold=True)))
            for r in (6,8,9): ws[f"M{r}"].number_format="0.00"
            ch=BarChart(); ch.type="col"; ch.style=10; ch.title="学生总评成绩"; ch.y_axis.title="总评（分）"; ch.x_axis.title="姓名"; ch.legend=None
            data=Reference(ws,min_col=7,min_row=1,max_row=21); cats=Reference(ws,min_col=2,min_row=2,max_row=21); ch.add_data(data,titles_from_data=True); ch.set_categories(cats); ch.height=9; ch.width=18.5; ch.series[0].graphicalProperties.solidFill="2E8C91"; ch.series[0].graphicalProperties.line.solidFill="2E8C91"; ws.add_chart(ch,"L13")
        wb.save(folder/("成绩统计_参考.xlsx" if ref else "成绩统计_素材.xlsx"))

PRODUCTS=[("P001","海风笔记本","文具",18.0),("P002","鲸落书签","图书周边",6.5),("P003","晨雾钢笔","文具",68.0),("P004","拾光台历","生活好物",39.0),("P005","阅读小夜灯","生活好物",49.0),("P006","云帆帆布袋","图书周边",29.0),("P007","森语书立","生活好物",45.0),("P008","深海墨水","文具",25.0),("P009","月色便签","文具",8.5),("P010","归航明信片","图书周边",12.0),("P011","木质书签","图书周边",9.9),("P012","远山笔筒","文具",32.0),("P013","微光贴纸","图书周边",4.5),("P014","潮汐手账","文具",36.0),("P015","书页夹","图书周边",7.0)]
REGIONS=["华东","华北","华南","西南","华中"]; SALESPEOPLE=["小鲸","小星","小海","小晚","小禾"]
random.seed(202702); ORDERS=[]
for i in range(60):
    code,name,cat,price=random.choice(PRODUCTS); qty=random.randint(1,8)
    if i in (4,17,31,42): qty=random.randint(9,12)
    month=random.choice([1,1,1,2,2,2]); day=random.randint(1,26)
    ORDERS.append([f"SO2027{i+1:03d}",date(2027,month,day),random.choice(REGIONS),code,None,None,qty,None,None,random.choice(SALESPEOPLE),None])

def build_sales():
    folder=ROOT/"excel-sales"; folder.mkdir(parents=True,exist_ok=True)
    for ref in (False,True):
        wb=Workbook(); ws=wb.active; ws.title="销售明细"; ws.append(["订单号","日期","地区","产品编号","产品名称","品类","销量","单价","销售额","业务员","订单标记"])
        rows=[]
        for r in ORDERS:
            rr=list(r)
            if ref:
                prod=next(p for p in PRODUCTS if p[0]==rr[3]); rr[8]=round(rr[6]*prod[3],2); rr[10]="重点" if rr[8]>=3000 else "常规"
            rows.append(rr)
        if ref: rows.sort(key=lambda x:x[8],reverse=True)
        for idx,rr in enumerate(rows,2):
            ws.append(rr[:4]+[None,None,rr[6],None,None,rr[9],rr[10] if ref else None]); ws[f"B{idx}"].number_format="yyyy-mm-dd"
            if ref:
                ws[f"E{idx}"]=f"=VLOOKUP(D{idx},产品价目表!$A$2:$D$16,2,0)"
                ws[f"F{idx}"]=f"=INDEX(产品价目表!$C$2:$C$16,MATCH(D{idx},产品价目表!$A$2:$A$16,0))"
                ws[f"H{idx}"]=f"=VLOOKUP(D{idx},产品价目表!$A$2:$D$16,4,0)"
                ws[f"I{idx}"]=f"=ROUND(G{idx}*H{idx},2)"
                ws[f"K{idx}"]=f'=IF(I{idx}>=3000,"重点","常规")'
        pw=wb.create_sheet("产品价目表"); pw.append(["产品编号","产品名称","品类","单价"])
        for p in PRODUCTS: pw.append(list(p))
        for col,w in zip("ABCD",[14,20,16,12]): pw.column_dimensions[col].width=w
        style_range(pw,"A1:D1","FFFFFF",TEAL,True,True); style_range(pw,"A2:D16")
        for r in range(2,17): pw[f"D{r}"].number_format="0.00"
        qw=wb.create_sheet("查询面板"); qw["A1"]="销售分析查询面板"; qw.merge_cells("A1:D1"); qw["A1"].font=Font(name="微软雅黑",size=18,bold=True,color=INK); qw["A1"].alignment=Alignment(horizontal="center"); qw["A3"]="输入产品编号"; qw["B3"]="P001"
        for i,lab in enumerate(["产品名称","品类","单价","总销量","总销售额","订单数","华东地区销售额","达标目标","达标判断"],5): qw[f"A{i}"]=lab
        qw["B12"]=2500
        formulas={"B5":"=VLOOKUP(B3,产品价目表!$A$2:$D$16,2,0)","B6":"=INDEX(产品价目表!$C$2:$C$16,MATCH(B3,产品价目表!$A$2:$A$16,0))","B7":"=VLOOKUP(B3,产品价目表!$A$2:$D$16,4,0)","B8":"=SUMIF(销售明细!$D$2:$D$61,B3,销售明细!$G$2:$G$61)","B9":"=SUMIF(销售明细!$D$2:$D$61,B3,销售明细!$I$2:$I$61)","B10":"=COUNTIF(销售明细!$D$2:$D$61,B3)","B11":'=SUMIFS(销售明细!$I$2:$I$61,销售明细!$C$2:$C$61,"华东",销售明细!$D$2:$D$61,B3)',"B13":'=IF(B9>=B12,"达标","未达标")'}
        if ref:
            for k,v in formulas.items(): qw[k]=v
        dv=DataValidation(type="list",formula1="产品价目表!$A$2:$A$16",allow_blank=False); qw.add_data_validation(dv); dv.add("B3")
        qw["A15"]="分地区汇总"; qw.merge_cells("A15:C15"); qw["A15"].font=Font(name="微软雅黑",size=13,bold=True,color=INK); qw["A16"]="地区"; qw["B16"]="销售额"; qw["C16"]="订单数"
        for i,reg in enumerate(REGIONS,17):
            qw[f"A{i}"]=reg
            if ref: qw[f"B{i}"]=f"=SUMIF(销售明细!$C$2:$C$61,A{i},销售明细!$I$2:$I$61)"; qw[f"C{i}"]=f"=COUNTIF(销售明细!$C$2:$C$61,A{i})"
        qw["A24"]="提示：修改 B3 产品编号后，查询结果与达标判断会自动更新。"; qw.merge_cells("A24:G24"); qw["A24"].font=Font(name="微软雅黑",size=10,italic=True,color=MUTED)
        for col,w in zip("ABCDEFG",[21,20,13,12,12,12,12]): qw.column_dimensions[col].width=w
        style_range(qw,"A3:A13"); style_range(qw,"B3:B13"); style_range(qw,"A16:C16","FFFFFF",TEAL,True,True); style_range(qw,"A17:C21")
        for r in (7,9,11): qw[f"B{r}"].number_format="¥#,##0.00" if r in (9,11) else "0.00"
        for r in range(17,22): qw[f"B{r}"].number_format="¥#,##0.00"
        qw["B3"].fill=PatternFill("solid",fgColor="FFF2D6"); qw["B3"].font=Font(name="微软雅黑",size=11,bold=True,color=CORAL); qw["B12"].fill=PatternFill("solid",fgColor="FFF2D6")
        for col,w in zip("ABCDEFGHIJK",[15,13,9,12,20,13,8,10,13,11,11]): ws.column_dimensions[col].width=w
        style_range(ws,"A1:K1","FFFFFF",TEAL,True,True); style_range(ws,"A2:K61",center=True)
        for r in range(2,62): ws[f"I{r}"].number_format="¥#,##0.00"; ws[f"H{r}"].number_format="0.00"
        ws.row_dimensions[1].height=26; ws.freeze_panes="A2"; ws.print_title_rows="1:1"; ws.page_setup.orientation="landscape"; ws.page_setup.fitToWidth=1; ws.sheet_properties.pageSetUpPr.fitToPage=True
        if ref:
            ws.auto_filter.ref="A1:K61"; ws.auto_filter.add_filter_column(10,["重点"]); ws.conditional_formatting.add("I2:I61",DataBarRule(start_type="num",start_value=0,end_type="max",color="5CC4B1",showValue=True))
        # 透视结果参照（静态数值）
        tw=wb.create_sheet("透视汇总_结果参照"); tw["A1"]="透视分析结果参照：数值仅作核对；真实数据透视表请在 WPS 中插入并刷新。"; tw.merge_cells("A1:G1"); tw["A1"].font=Font(name="微软雅黑",size=11,bold=True,color=CORAL); tw["A2"]="产品名称"
        for j,reg in enumerate(REGIONS,2): tw.cell(row=2,column=j,value=reg)
        tw.cell(row=2,column=7,value="总计")
        for i,(code,name,cat,price) in enumerate(PRODUCTS,3):
            tw.cell(row=i,column=1,value=name)
            for j,reg in enumerate(REGIONS,2):
                # 与参考销售明细使用的单价一致
                tw.cell(row=i,column=j,value=round(sum(r[6]*price for r in ORDERS if r[3]==code and r[2]==reg),2))
            tw.cell(row=i,column=7,value=f"=SUM(B{i}:F{i})")
        tw.cell(row=18,column=1,value="总计")
        for j in range(2,8):
            col="ABCDEFG"[j-1]; tw.cell(row=18,column=j,value=f"=SUM({col}3:{col}17)")
        for col,w in zip("ABCDEFG",[20,13,13,13,13,13,14]): tw.column_dimensions[col].width=w
        style_range(tw,"A2:G2","FFFFFF",TEAL,True,True); style_range(tw,"A3:G18")
        for r in range(3,19):
            for c in range(2,8): tw.cell(row=r,column=c).number_format="¥#,##0.00"
        tw["A18"].font=Font(name="微软雅黑",bold=True,color=INK); tw["A18"].fill=PatternFill("solid",fgColor="E0F0EB")
        ch=BarChart(); ch.type="col"; ch.grouping="stacked"; ch.overlap=100; ch.title="各产品分地区销售额"; ch.y_axis.title="销售额（元）"; ch.height=9.2; ch.width=18
        data=Reference(tw,min_col=2,max_col=6,min_row=2,max_row=17); cats=Reference(tw,min_col=1,min_row=3,max_row=17); ch.add_data(data,titles_from_data=True); ch.set_categories(cats); ch.legend.position="b"; tw.add_chart(ch,"I2")
        if not ref: del wb["透视汇总_结果参照"]
        wb.save(folder/("销售明细分析_参考.xlsx" if ref else "销售明细分析_素材.xlsx"))

if __name__=="__main__":
    build_scores(); build_sales(); print("Excel assets ready",ROOT)
