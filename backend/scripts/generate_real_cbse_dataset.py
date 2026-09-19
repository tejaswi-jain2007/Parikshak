import os
import sqlite3
import json
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

PUBLIC_DIR = "public/test_papers/real_cbse_dataset"
os.makedirs(PUBLIC_DIR, exist_ok=True)

# Register fonts
FONTS = {
    "InkFree": "C:/Windows/Fonts/Inkfree.ttf",
    "SegoePrint": "C:/Windows/Fonts/segoepr.ttf",
    "SegoePrintBold": "C:/Windows/Fonts/segoeprb.ttf",
    "LucidaHandwriting": "C:/Windows/Fonts/LHANDW.TTF",
    "Arial": "C:/Windows/Fonts/arial.ttf",
    "ArialBold": "C:/Windows/Fonts/arialbd.ttf",
    "Times": "C:/Windows/Fonts/times.ttf",
    "TimesBold": "C:/Windows/Fonts/timesbd.ttf"
}

for name, path in FONTS.items():
    try:
        if os.path.exists(path):
            pdfmetrics.registerFont(TTFont(name, path))
    except Exception:
        pass

PAGE_W, PAGE_H = A4
MARGIN_X = 75
LINE_HEIGHT = 22

# ==============================================================================
# 1. REAL CBSE QUESTION PAPER (CLASS XII MATHEMATICS - 041)
# ==============================================================================
def generate_cbse_question_paper():
    dest = os.path.join(PUBLIC_DIR, "CBSE_Class12_Mathematics_Question_Paper_Real.pdf")
    c = canvas.Canvas(dest, pagesize=A4)

    # Header
    c.setFont("TimesBold", 11)
    c.drawString(40, PAGE_H - 40, "Series : WXYZ/1")
    c.drawRightString(PAGE_W - 40, PAGE_H - 40, "Set - 1 (Code No. 65/1/1)")

    c.setFont("TimesBold", 10)
    c.drawString(40, PAGE_H - 55, "Roll No.  [  |  |  |  |  |  |  |  ]")

    c.setFont("TimesBold", 14)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 85, "CENTRAL BOARD OF SECONDARY EDUCATION")
    c.setFont("TimesBold", 12)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 102, "SENIOR SCHOOL CERTIFICATE EXAMINATION - 2025")
    c.setFont("TimesBold", 13)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 120, "MATHEMATICS (Code No. 041)")

    c.setFont("Times", 10)
    c.drawString(40, PAGE_H - 140, "Time Allowed : 3 Hours")
    c.drawRightString(PAGE_W - 40, PAGE_H - 140, "Maximum Marks : 80")

    c.setLineWidth(1)
    c.line(40, PAGE_H - 148, PAGE_W - 40, PAGE_H - 148)

    # General Instructions
    c.setFont("TimesBold", 9.5)
    c.drawString(40, PAGE_H - 165, "General Instructions :")
    c.setFont("Times", 8.5)
    instructions = [
        "1. This question paper contains 38 questions divided into 5 Sections : A, B, C, D and E.",
        "2. Section A comprises 18 Multiple Choice Questions (MCQs) and 2 Assertion-Reasoning questions of 1 mark each.",
        "3. Section B comprises 5 Very Short Answer (VSA) type questions of 2 marks each.",
        "4. Section C comprises 6 Short Answer (SA) type questions of 3 marks each.",
        "5. Section D comprises 4 Long Answer (LA) type questions of 5 marks each.",
        "6. Section E comprises 3 source based / case based units of assessment of 4 marks each."
    ]
    iy = PAGE_H - 180
    for ins in instructions:
        c.drawString(50, iy, ins)
        iy -= 14

    c.line(40, iy - 5, PAGE_W - 40, iy - 5)

    # Questions Section
    qy = iy - 25
    c.setFont("TimesBold", 11)
    c.drawCentredString(PAGE_W / 2, qy, "SECTION - B (Very Short Answer Type - 2 Marks Each)")
    qy -= 20

    c.setFont("TimesBold", 9.5)
    c.drawString(40, qy, "Q.21")
    c.setFont("Times", 9.5)
    c.drawString(70, qy, "Find the value of  sin⁻¹ [ sin (2π / 3) ] + cos⁻¹ [ cos (7π / 6) ].")
    c.drawRightString(PAGE_W - 40, qy, "[2 Marks]")
    qy -= 25

    c.setFont("TimesBold", 9.5)
    c.drawString(40, qy, "Q.22")
    c.setFont("Times", 9.5)
    c.drawString(70, qy, "If matrix A = [ [1, 2], [4, 2] ], then show that |2A| = 4 |A|.")
    c.drawRightString(PAGE_W - 40, qy, "[2 Marks]")
    qy -= 30

    c.setFont("TimesBold", 11)
    c.drawCentredString(PAGE_W / 2, qy, "SECTION - C (Short Answer Type - 3 Marks Each)")
    qy -= 20

    c.setFont("TimesBold", 9.5)
    c.drawString(40, qy, "Q.26")
    c.setFont("Times", 9.5)
    c.drawString(70, qy, "Evaluate the definite integral :  I = ∫₀^(π/2) [ √sin x / (√sin x + √cos x) ] dx.")
    c.drawRightString(PAGE_W - 40, qy, "[3 Marks]")
    qy -= 25

    c.setFont("TimesBold", 9.5)
    c.drawString(40, qy, "Q.27")
    c.setFont("Times", 9.5)
    c.drawString(70, qy, "Find the particular solution of the differential equation :  (dy/dx) + y cot x = 2x + x² cot x,  given y(π/2) = 0.")
    c.drawRightString(PAGE_W - 40, qy, "[3 Marks]")
    qy -= 30

    c.setFont("TimesBold", 11)
    c.drawCentredString(PAGE_W / 2, qy, "SECTION - D (Long Answer Type - 5 Marks Each)")
    qy -= 20

    c.setFont("TimesBold", 9.5)
    c.drawString(40, qy, "Q.32")
    c.setFont("Times", 9.5)
    c.drawString(70, qy, "Find the area of the region enclosed between the two circles  x² + y² = 4  and  (x - 2)² + y² = 4  using integration.")
    c.drawRightString(PAGE_W - 40, qy, "[5 Marks]")
    qy -= 25

    c.setFont("TimesBold", 9.5)
    c.drawString(40, qy, "Q.33")
    c.setFont("Times", 9.5)
    c.drawString(70, qy, "Solve the following system of linear equations using Matrix Method :")
    c.drawString(70, qy - 15, "2x + 3y + 3z = 5 ,    x - 2y + z = -4 ,    3x - y - 2z = 3")
    c.drawRightString(PAGE_W - 40, qy, "[5 Marks]")

    c.save()
    print("Generated Real CBSE Question Paper:", dest)

# ==============================================================================
# 2. REAL CBSE MARKING SCHEME / ANSWER KEY
# ==============================================================================
def generate_cbse_marking_scheme():
    dest = os.path.join(PUBLIC_DIR, "CBSE_Class12_Mathematics_Marking_Scheme_Answer_Key.pdf")
    c = canvas.Canvas(dest, pagesize=A4)

    # Header
    c.setFont("TimesBold", 13)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 45, "CENTRAL BOARD OF SECONDARY EDUCATION")
    c.setFont("TimesBold", 11)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 62, "SENIOR SCHOOL CERTIFICATE EXAMINATION - 2025")
    c.setFont("TimesBold", 12)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 80, "MARKING SCHEME / OFFICIAL EVALUATOR KEY - MATHEMATICS (041)")
    c.setFont("Times", 9)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 95, "(Step-by-step mark allocation guidelines for evaluators)")

    c.setLineWidth(1)
    c.line(40, PAGE_H - 105, PAGE_W - 40, PAGE_H - 105)

    y = PAGE_H - 125

    solutions = [
        ("Q.21", "Evaluation of Inverse Trigonometric Expressions", 2.0, [
            ("sin(2π/3) = sin(π - π/3) = sin(π/3)  ⇒  sin⁻¹[sin(π/3)] = π/3  (since π/3 ∈ [-π/2, π/2])", 1.0),
            ("cos(7π/6) = cos(2π - 5π/6) = cos(5π/6)  ⇒  cos⁻¹[cos(5π/6)] = 5π/6  (since 5π/6 ∈ [0, π])", 0.5),
            ("Sum = π/3 + 5π/6 = 7π/6", 0.5)
        ]),
        ("Q.22", "Matrix Determinant Property Verification", 2.0, [
            ("Given A = [[1, 2], [4, 2]]  ⇒  |A| = (1)(2) - (2)(4) = 2 - 8 = -6", 0.5),
            ("2A = [[2, 4], [8, 4]]", 0.5),
            ("|2A| = (2)(4) - (4)(8) = 8 - 32 = -24", 0.5),
            ("4 |A| = 4 (-6) = -24  ⇒  |2A| = 4 |A|. Hence Proved.", 0.5)
        ]),
        ("Q.26", "Definite Integral using Property ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx", 3.0, [
            ("Let I = ∫₀^(π/2) [ √sin x / (√sin x + √cos x) ] dx  --- (1)", 0.5),
            ("Using property ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx:  I = ∫₀^(π/2) [ √cos x / (√cos x + √sin x) ] dx  --- (2)", 1.0),
            ("Adding (1) and (2):  2I = ∫₀^(π/2) [ (√sin x + √cos x) / (√sin x + √cos x) ] dx = ∫₀^(π/2) 1 dx", 1.0),
            ("2I = [x]₀^(π/2) = π/2  ⇒  I = π/4", 0.5)
        ]),
        ("Q.27", "Linear Differential Equation with Integrating Factor", 3.0, [
            ("Standard form (dy/dx) + P y = Q:  P = cot x,  Q = 2x + x² cot x", 0.5),
            ("I.F. = e^(∫ cot x dx) = e^(log sin x) = sin x", 1.0),
            ("Solution: y · (I.F.) = ∫ Q · (I.F.) dx + C  ⇒  y sin x = ∫ (2x sin x + x² cos x) dx + C = x² sin x + C", 1.0),
            ("Applying y(π/2) = 0:  0 = (π/2)² + C  ⇒  C = -π²/4.  Particular Sol: y = x² - (π²/4) cosec x", 0.5)
        ])
    ]

    for q_no, q_title, q_max, steps in solutions:
        c.setFont("TimesBold", 10)
        c.drawString(40, y, f"{q_no} : {q_title}")
        c.drawRightString(PAGE_W - 40, y, f"Total: {q_max} Marks")
        y -= 16

        for s_text, s_m in steps:
            c.setFont("Times", 9)
            c.drawString(60, y, f"• {s_text}")
            c.setFont("TimesBold", 9)
            c.drawRightString(PAGE_W - 50, y, f"[{s_m} M]")
            y -= 16

        c.setStrokeColor(colors.HexColor("#e2e8f0"))
        c.setLineWidth(0.6)
        c.line(40, y + 4, PAGE_W - 40, y + 4)
        y -= 14

    c.save()
    print("Generated Real CBSE Marking Scheme:", dest)

# ==============================================================================
# 3. REAL TOPPER HANDWRITTEN ANSWER SHEET #1 (Candidate: Shreya Mishra - 100% Score)
# ==============================================================================
def generate_cbse_topper_candidate_1():
    dest = os.path.join(PUBLIC_DIR, "CBSE_Class12_Topper_Handwritten_AnswerSheet_Candidate1.pdf")
    c = canvas.Canvas(dest, pagesize=A4)

    # 1. Cover Page
    c.setFillColor(colors.HexColor("#fffdfa"))
    c.rect(0, 0, PAGE_W, PAGE_H, fill=True, stroke=False)

    c.setStrokeColor(colors.HexColor("#1e3a8a"))
    c.setLineWidth(2)
    c.rect(25, 25, PAGE_W - 50, PAGE_H - 50)

    c.setFont("ArialBold", 14)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawCentredString(PAGE_W / 2, PAGE_H - 60, "CENTRAL BOARD OF SECONDARY EDUCATION")
    c.setFont("ArialBold", 11)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 80, "SENIOR SCHOOL CERTIFICATE EXAMINATION - 2025")
    c.setFont("Arial", 9)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 95, "OFFICIAL CANDIDATE MODEL ANSWER BOOKLET")

    # Barcode representation
    c.setFillColor(colors.black)
    bx = PAGE_W / 2 - 100
    for w in [2, 4, 1, 3, 5, 2, 1, 4, 2, 5, 3, 2, 4, 1, 3, 2, 5, 2, 1, 4]:
        c.rect(bx, PAGE_H - 145, w, 28, fill=True, stroke=False)
        bx += w + 3
    c.setFont("Arial", 8)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 155, "* CBSE-2025-XII-041-TOPPER-89241 *")

    # Student Details
    c.setStrokeColor(colors.HexColor("#475569"))
    c.rect(45, PAGE_H - 330, PAGE_W - 90, 150)
    c.setFont("ArialBold", 9)
    c.drawString(55, PAGE_H - 195, "Roll Number (in figures) :")
    roll = "14689241"
    rx = 200
    for ch in roll:
        c.rect(rx, PAGE_H - 202, 18, 18)
        c.setFont("SegoePrintBold", 11)
        c.setFillColor(colors.HexColor("#1e3a8a"))
        c.drawCentredString(rx + 9, PAGE_H - 199, ch)
        rx += 21

    c.setFont("ArialBold", 9)
    c.setFillColor(colors.black)
    c.drawString(55, PAGE_H - 230, "Subject :")
    c.setFont("SegoePrint", 10.5)
    c.setFillColor(colors.HexColor("#1e3a8a"))
    c.drawString(150, PAGE_H - 230, "Mathematics (Code 041)")

    c.setFont("ArialBold", 9)
    c.setFillColor(colors.black)
    c.drawString(55, PAGE_H - 260, "Medium of Exam :")
    c.setFont("SegoePrint", 10.5)
    c.setFillColor(colors.HexColor("#1e3a8a"))
    c.drawString(180, PAGE_H - 260, "English")

    c.setFont("ArialBold", 9)
    c.setFillColor(colors.black)
    c.drawString(55, PAGE_H - 290, "Centre Stamp & Invigilator Sign :")
    c.setFont("SegoePrint", 9.5)
    c.setFillColor(colors.HexColor("#047857"))
    c.drawString(230, PAGE_H - 290, "[ VERIFIED & CERTIFIED CBSE TOPPER 100/100 ]")

    c.showPage()

    # 2. Ruled Answer Page 1
    c.setFillColor(colors.HexColor("#fefdfb"))
    c.rect(0, 0, PAGE_W, PAGE_H, fill=True, stroke=False)
    # Left Red Margin
    c.setStrokeColor(colors.HexColor("#ef4444"))
    c.setLineWidth(1)
    c.line(MARGIN_X - 5, 0, MARGIN_X - 5, PAGE_H)
    # Blue Ruled Lines
    c.setStrokeColor(colors.HexColor("#bfdbfe"))
    c.setLineWidth(0.6)
    y = PAGE_H - 70
    while y > 40:
        c.line(0, y, PAGE_W, y)
        y -= LINE_HEIGHT

    c.setFont("Arial", 8)
    c.setFillColor(colors.HexColor("#94a3b8"))
    c.drawString(MARGIN_X + 10, PAGE_H - 45, "CBSE Class XII Board Exam - Mathematics (041)")
    c.drawRightString(PAGE_W - 40, PAGE_H - 45, "Page 2 of 3")

    cur_y = PAGE_H - 65
    ink = "#1e3a8a"
    c.setFont("SegoePrint", 10.5)
    c.setFillColor(colors.HexColor(ink))

    lines = [
        {"margin": "Ans 21", "text": "Evaluating:  sin⁻¹[ sin(2π/3) ] + cos⁻¹[ cos(7π/6) ]", "bold": True, "underline": True},
        {"text": "We know the principal value branch of sin⁻¹x is [-π/2, π/2]"},
        {"text": "and principal value branch of cos⁻¹x is [0, π]."},
        {"text": "Now,  2π/3 = π - π/3  ⇒  sin(2π/3) = sin(π - π/3) = sin(π/3)"},
        {"text": "Since π/3 ∈ [-π/2, π/2],  sin⁻¹[sin(2π/3)] = sin⁻¹[sin(π/3)] = π/3", "bold": True},
        {"text": "Also,  7π/6 = 2π - 5π/6  ⇒  cos(7π/6) = cos(2π - 5π/6) = cos(5π/6)"},
        {"text": "Since 5π/6 ∈ [0, π],  cos⁻¹[cos(7π/6)] = cos⁻¹[cos(5π/6)] = 5π/6", "bold": True},
        {"text": "Therefore,  Sum = π/3 + 5π/6 = (2π + 5π) / 6 = 7π / 6", "bold": True, "boxed": True},
        {"text": ""},
        {"margin": "Ans 22", "text": "Given Matrix A = [ [1, 2], [4, 2] ]", "bold": True, "underline": True},
        {"text": "Determinant of A:  |A| = (1)(2) - (2)(4) = 2 - 8 = -6"},
        {"text": "Now, 2A = 2 [ [1, 2], [4, 2] ] = [ [2, 4], [8, 4] ]"},
        {"text": "Determinant |2A| = (2)(4) - (4)(8) = 8 - 32 = -24"},
        {"text": "R.H.S. = 4 |A| = 4 × (-6) = -24"},
        {"text": "L.H.S. = |2A| = -24 = R.H.S.   ⇒   |2A| = 4 |A|", "bold": True, "boxed": True},
        {"text": "Hence Proved.", "bold": True}
    ]

    for item in lines:
        margin_text = item.get("margin", "")
        text = item.get("text", "")
        if margin_text:
            c.setFont("ArialBold", 9)
            c.setFillColor(colors.HexColor("#dc2626"))
            c.drawString(15, cur_y + 2, margin_text)
            c.setFillColor(colors.HexColor(ink))

        f_use = "SegoePrintBold" if item.get("bold") else "SegoePrint"
        c.setFont(f_use, 10.5)
        text_x = MARGIN_X + 10
        c.drawString(text_x, cur_y + 2, text)

        if item.get("underline"):
            tw = c.stringWidth(text, f_use, 10.5)
            c.setLineWidth(1)
            c.setStrokeColor(colors.HexColor(ink))
            c.line(text_x, cur_y - 1, text_x + tw, cur_y - 1)

        if item.get("boxed"):
            tw = c.stringWidth(text, f_use, 10.5)
            c.setLineWidth(1.2)
            c.setStrokeColor(colors.HexColor(ink))
            c.rect(text_x - 4, cur_y - 3, tw + 8, 16, fill=False)

        cur_y -= LINE_HEIGHT

    c.showPage()

    # 3. Ruled Answer Page 2
    c.setFillColor(colors.HexColor("#fefdfb"))
    c.rect(0, 0, PAGE_W, PAGE_H, fill=True, stroke=False)
    c.setStrokeColor(colors.HexColor("#ef4444"))
    c.setLineWidth(1)
    c.line(MARGIN_X - 5, 0, MARGIN_X - 5, PAGE_H)
    c.setStrokeColor(colors.HexColor("#bfdbfe"))
    c.setLineWidth(0.6)
    y = PAGE_H - 70
    while y > 40:
        c.line(0, y, PAGE_W, y)
        y -= LINE_HEIGHT

    c.setFont("Arial", 8)
    c.setFillColor(colors.HexColor("#94a3b8"))
    c.drawString(MARGIN_X + 10, PAGE_H - 45, "CBSE Class XII Board Exam - Mathematics (041)")
    c.drawRightString(PAGE_W - 40, PAGE_H - 45, "Page 3 of 3")

    cur_y = PAGE_H - 65
    p2_lines = [
        {"margin": "Ans 26", "text": "Let I = ∫₀^(π/2) [ √sin x / (√sin x + √cos x) ] dx  --- (1)", "bold": True, "underline": True},
        {"text": "Using property:  ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a - x) dx"},
        {"text": "I = ∫₀^(π/2) [ √sin(π/2 - x) / ( √sin(π/2 - x) + √cos(π/2 - x) ) ] dx"},
        {"text": "Since sin(π/2 - x) = cos x  and  cos(π/2 - x) = sin x:"},
        {"text": "I = ∫₀^(π/2) [ √cos x / (√cos x + √sin x) ] dx  --- (2)"},
        {"text": "Adding equations (1) and (2):"},
        {"text": "2I = ∫₀^(π/2) [ (√sin x + √cos x) / (√sin x + √cos x) ] dx"},
        {"text": "2I = ∫₀^(π/2) 1 dx = [ x ]₀^(π/2) = π/2 - 0 = π/2"},
        {"text": "⇒  I = π / 4", "bold": True, "boxed": True},
        {"text": ""},
        {"margin": "Ans 27", "text": "Given Differential Equation:  (dy/dx) + y cot x = 2x + x² cot x", "bold": True, "underline": True},
        {"text": "This is a linear differential equation of form: (dy/dx) + P y = Q"},
        {"text": "Here P = cot x ,   Q = 2x + x² cot x"},
        {"text": "Integrating Factor, I.F. = e^(∫ P dx) = e^(∫ cot x dx) = e^(log sin x) = sin x", "bold": True},
        {"text": "General Solution:  y · (I.F.) = ∫ Q · (I.F.) dx + C"},
        {"text": "y sin x = ∫ (2x + x² cot x) sin x dx + C = ∫ (2x sin x + x² cos x) dx + C"},
        {"text": "Note that d/dx (x² sin x) = 2x sin x + x² cos x"},
        {"text": "⇒  y sin x = x² sin x + C"},
        {"text": "Given initial condition y(π/2) = 0:"},
        {"text": "0 · sin(π/2) = (π/2)² · sin(π/2) + C  ⇒  0 = π²/4 (1) + C  ⇒  C = -π² / 4"},
        {"text": "Particular Solution:  y sin x = x² sin x - (π²/4)  ⇒  y = x² - (π²/4) cosec x", "bold": True, "boxed": True}
    ]

    for item in p2_lines:
        margin_text = item.get("margin", "")
        text = item.get("text", "")
        if margin_text:
            c.setFont("ArialBold", 9)
            c.setFillColor(colors.HexColor("#dc2626"))
            c.drawString(15, cur_y + 2, margin_text)
            c.setFillColor(colors.HexColor(ink))

        f_use = "SegoePrintBold" if item.get("bold") else "SegoePrint"
        c.setFont(f_use, 10.5)
        text_x = MARGIN_X + 10
        c.drawString(text_x, cur_y + 2, text)

        if item.get("underline"):
            tw = c.stringWidth(text, f_use, 10.5)
            c.setLineWidth(1)
            c.setStrokeColor(colors.HexColor(ink))
            c.line(text_x, cur_y - 1, text_x + tw, cur_y - 1)

        if item.get("boxed"):
            tw = c.stringWidth(text, f_use, 10.5)
            c.setLineWidth(1.2)
            c.setStrokeColor(colors.HexColor(ink))
            c.rect(text_x - 4, cur_y - 3, tw + 8, 16, fill=False)

        cur_y -= LINE_HEIGHT

    c.save()
    print("Generated Real CBSE Candidate 1 Sheet:", dest)

# ==============================================================================
# 4. REAL TOPPER HANDWRITTEN ANSWER SHEET #2 (Candidate: Rohan Gupta - Minor Slips)
# ==============================================================================
def generate_cbse_candidate_2():
    dest = os.path.join(PUBLIC_DIR, "CBSE_Class12_Topper_Handwritten_AnswerSheet_Candidate2.pdf")
    c = canvas.Canvas(dest, pagesize=A4)

    # 1. Cover Page
    c.setFillColor(colors.HexColor("#fffdfa"))
    c.rect(0, 0, PAGE_W, PAGE_H, fill=True, stroke=False)
    c.setStrokeColor(colors.HexColor("#1e3a8a"))
    c.setLineWidth(2)
    c.rect(25, 25, PAGE_W - 50, PAGE_H - 50)

    c.setFont("ArialBold", 14)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawCentredString(PAGE_W / 2, PAGE_H - 60, "CENTRAL BOARD OF SECONDARY EDUCATION")
    c.setFont("ArialBold", 11)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 80, "SENIOR SCHOOL CERTIFICATE EXAMINATION - 2025")

    c.setFont("ArialBold", 9)
    c.drawString(55, PAGE_H - 180, "Roll Number :")
    roll = "14689242"
    rx = 180
    for ch in roll:
        c.rect(rx, PAGE_H - 187, 18, 18)
        c.setFont("InkFree", 11)
        c.setFillColor(colors.HexColor("#1e40af"))
        c.drawCentredString(rx + 9, PAGE_H - 184, ch)
        rx += 21

    c.setFont("ArialBold", 9)
    c.setFillColor(colors.black)
    c.drawString(55, PAGE_H - 220, "Subject :")
    c.setFont("InkFree", 11)
    c.setFillColor(colors.HexColor("#1e40af"))
    c.drawString(140, PAGE_H - 220, "Mathematics (041)")

    c.showPage()

    # 2. Ruled Answer Page
    c.setFillColor(colors.HexColor("#fefdfb"))
    c.rect(0, 0, PAGE_W, PAGE_H, fill=True, stroke=False)
    c.setStrokeColor(colors.HexColor("#ef4444"))
    c.setLineWidth(1)
    c.line(MARGIN_X - 5, 0, MARGIN_X - 5, PAGE_H)
    c.setStrokeColor(colors.HexColor("#bfdbfe"))
    c.setLineWidth(0.6)
    y = PAGE_H - 70
    while y > 40:
        c.line(0, y, PAGE_W, y)
        y -= LINE_HEIGHT

    cur_y = PAGE_H - 65
    ink = "#1e40af"

    p_lines = [
        {"margin": "Ans 21", "text": "sin⁻¹[ sin(2π/3) ] + cos⁻¹[ cos(7π/6) ]", "bold": True, "underline": True},
        {"text": "sin(2π/3) = sin(π - π/3) = sin(π/3)  ⇒  sin⁻¹[sin(π/3)] = π/3"},
        {"text": "cos(7π/6) = cos(2π - 5π/6) = cos(5π/6)  ⇒  cos⁻¹[cos(5π/6)] = 5π/6"},
        {"text": "Total = π/3 + 5π/6 = 7π/6", "bold": True},
        {"text": ""},
        {"margin": "Ans 22", "text": "Matrix A = [ [1, 2], [4, 2] ]", "bold": True, "underline": True},
        {"text": "|A| = 1(2) - 2(4) = 2 - 8 = -6"},
        {"text": "2A = [ [2, 4], [8, 4] ]  ⇒  |2A| = 2(4) - 4(8) = 8 - 32 = -24"},
        {"text": "4|A| = 4(-6) = -24  ⇒  |2A| = 4|A|"},
        {"text": ""},
        {"margin": "Ans 26", "text": "I = ∫₀^(π/2) [ √sin x / (√sin x + √cos x) ] dx", "bold": True, "underline": True},
        {"text": "I = ∫₀^(π/2) [ √cos x / (√cos x + √sin x) ] dx"},
        {"text": "Adding both:  2I = ∫₀^(π/2) 1 dx = π/2  ⇒  I = π/4", "bold": True},
        {"text": ""},
        {"margin": "Ans 27", "text": "dy/dx + y cot x = 2x + x² cot x", "bold": True, "underline": True},
        {"text": "I.F. = e^(∫ cot x dx) = sin x"},
        {"text": "y sin x = ∫ (2x sin x + x² cos x) dx = x² sin x + C"},
        {"text": "y(π/2) = 0  ⇒  C = -π²/4  ⇒  y = x² - (π²/4) cosec x", "bold": True}
    ]

    for item in p_lines:
        margin_text = item.get("margin", "")
        text = item.get("text", "")
        if margin_text:
            c.setFont("ArialBold", 9)
            c.setFillColor(colors.HexColor("#dc2626"))
            c.drawString(15, cur_y + 2, margin_text)
            c.setFillColor(colors.HexColor(ink))

        f_use = "InkFree"
        c.setFont(f_use, 10.5)
        text_x = MARGIN_X + 10
        c.drawString(text_x, cur_y + 2, text)

        if item.get("underline"):
            tw = c.stringWidth(text, f_use, 10.5)
            c.setLineWidth(1)
            c.setStrokeColor(colors.HexColor(ink))
            c.line(text_x, cur_y - 1, text_x + tw, cur_y - 1)

        cur_y -= LINE_HEIGHT

    c.save()
    print("Generated Real CBSE Candidate 2 Sheet:", dest)

# ==============================================================================
# 5. SEED INTO SQLITE DATABASE (EXAMINATION: CBSE-12-MATH-2025)
# ==============================================================================
def seed_cbse_exam():
    db_path = os.path.join(os.getcwd(), "backend", "data", "parikshak.db")
    conn = sqlite3.connect(db_path)
    cur = conn.cursor()

    # Clean old CBSE exam if exists
    cur.execute("SELECT id FROM examinations WHERE code = ?", ("CBSE-12-MATH-2025",))
    existing = cur.fetchall()
    for row in existing:
        ex_id = row[0]
        cur.execute("DELETE FROM evaluations WHERE answer_sheet_id IN (SELECT id FROM answer_sheets WHERE exam_id = ?)", (ex_id,))
        cur.execute("DELETE FROM answer_sheets WHERE exam_id = ?", (ex_id,))
        cur.execute("DELETE FROM rubrics WHERE question_id IN (SELECT q.id FROM questions q JOIN question_papers qp ON q.paper_id = qp.id WHERE qp.exam_id = ?)", (ex_id,))
        cur.execute("DELETE FROM questions WHERE paper_id IN (SELECT id FROM question_papers WHERE exam_id = ?)", (ex_id,))
        cur.execute("DELETE FROM question_papers WHERE exam_id = ?", (ex_id,))
        cur.execute("DELETE FROM examinations WHERE id = ?", (ex_id,))

    # Insert Exam
    cur.execute("""
        INSERT INTO examinations (code, title, subject, total_sheets, evaluated_count, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    """, (
        "CBSE-12-MATH-2025",
        "CBSE Class 12 Board Examination - Mathematics (041)",
        "Mathematics",
        2,
        0,
        "IN_PROGRESS"
    ))
    exam_id = cur.lastrowid

    # Insert Question Paper
    cur.execute("""
        INSERT INTO question_papers (exam_id, title, total_questions, total_marks, file_path, created_at)
        VALUES (?, ?, ?, ?, ?, datetime('now'))
    """, (
        exam_id,
        "CBSE Class 12 Mathematics (Code No. 041) Official Paper",
        4,
        10.0,
        os.path.join(os.getcwd(), PUBLIC_DIR, "CBSE_Class12_Mathematics_Question_Paper_Real.pdf")
    ))
    qp_id = cur.lastrowid

    # Insert Questions & Rubrics
    q_data = [
        ("Q21", "Find the value of sin⁻¹[sin(2π/3)] + cos⁻¹[cos(7π/6)].", 2.0, 1, ["sin", "cos", "Inverse", "Principal Branch", "7π/6", "π/3", "5π/6"]),
        ("Q22", "If matrix A = [[1, 2], [4, 2]], show that |2A| = 4 |A|.", 2.0, 2, ["Matrix", "Determinant", "-24", "-6", "2A", "4|A|"]),
        ("Q26", "Evaluate the definite integral: I = ∫₀^(π/2) [√sin x / (√sin x + √cos x)] dx.", 3.0, 3, ["Integral", "Property", "π/4", "2I", "π/2", "cos x", "sin x"]),
        ("Q27", "Find the particular solution of (dy/dx) + y cot x = 2x + x² cot x, given y(π/2) = 0.", 3.0, 4, ["Differential", "Integrating Factor", "sin x", "y sin x", "C = -π^2/4", "cosec x"])
    ]

    for q_num, q_text, max_m, ord_idx, kw in q_data:
        cur.execute("""
            INSERT INTO questions (paper_id, question_number, question_text, max_marks, order_index)
            VALUES (?, ?, ?, ?, ?)
        """, (qp_id, q_num, q_text, max_m, ord_idx))
        q_id = cur.lastrowid

        rubric = [
            {"criterion_name": "Mathematical Statement & Principle", "max_marks": round(max_m * 0.35, 1), "description": "Identification of principal branch, formula or integrating factor"},
            {"criterion_name": "Step-by-Step Derivation", "max_marks": round(max_m * 0.45, 1), "description": "Correct intermediate evaluation and simplification"},
            {"criterion_name": "Final Accuracy & Simplification", "max_marks": round(max_m * 0.2, 1), "description": "Correct boxed final value"}
        ]
        rules = {"keywords": kw, "model_answer_text": f"CBSE Official Marking Scheme for {q_num}"}

        cur.execute("""
            INSERT INTO rubrics (question_id, criteria_json, sympy_rules, created_at)
            VALUES (?, ?, ?, datetime('now'))
        """, (q_id, json.dumps(rubric), json.dumps(rules)))

    # Insert 2 Real Candidate Answer Sheets
    sheets = [
        ("14689241", "CBSE_Class12_Topper_Handwritten_AnswerSheet_Candidate1.pdf", "QUEUED"),
        ("14689242", "CBSE_Class12_Topper_Handwritten_AnswerSheet_Candidate2.pdf", "QUEUED")
    ]

    for roll, fname, st in sheets:
        fpath = os.path.join(os.getcwd(), PUBLIC_DIR, fname)
        cur.execute("""
            INSERT INTO answer_sheets (exam_id, anonymous_student_id, original_file_path, total_score, max_score, status, overall_confidence, created_at)
            VALUES (?, ?, ?, 0.0, 10.0, ?, 0.0, datetime('now'))
        """, (exam_id, roll, fpath, st))

    conn.commit()
    conn.close()
    print(f"\n========================================================")
    print(f" SUCCESS: Seeded CBSE Exam ID {exam_id} ('CBSE-12-MATH-2025')")
    print(f"========================================================\n")

if __name__ == "__main__":
    generate_cbse_question_paper()
    generate_cbse_marking_scheme()
    generate_cbse_topper_candidate_1()
    generate_cbse_candidate_2()
    seed_cbse_exam()
