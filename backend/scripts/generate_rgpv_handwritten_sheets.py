import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

PUBLIC_DIR = "public/test_papers"
BACKEND_DIR = "backend/data/rgpv_m1"
os.makedirs(PUBLIC_DIR, exist_ok=True)
os.makedirs(BACKEND_DIR, exist_ok=True)

# Register TrueType Handwriting Fonts
FONTS = {
    "InkFree": "C:/Windows/Fonts/Inkfree.ttf",
    "SegoePrint": "C:/Windows/Fonts/segoepr.ttf",
    "SegoePrintBold": "C:/Windows/Fonts/segoeprb.ttf",
    "LucidaHandwriting": "C:/Windows/Fonts/LHANDW.TTF",
    "Comic": "C:/Windows/Fonts/comic.ttf",
    "ComicBold": "C:/Windows/Fonts/comicbd.ttf",
    "Arial": "C:/Windows/Fonts/arial.ttf",
    "ArialBold": "C:/Windows/Fonts/arialbd.ttf"
}

for name, path in FONTS.items():
    try:
        if os.path.exists(path):
            pdfmetrics.registerFont(TTFont(name, path))
    except Exception as e:
        print(f"Notice: Could not load font {name} from {path}: {e}")

PAGE_W, PAGE_H = A4 # 595.27 x 841.89 points
MARGIN_X = 75
LINE_HEIGHT = 22

def draw_cover_page(c, student_info, font_name="SegoePrint"):
    # Background
    c.setFillColor(colors.HexColor("#fefdf9"))
    c.rect(0, 0, PAGE_W, PAGE_H, fill=True, stroke=False)

    # Double border
    c.setStrokeColor(colors.HexColor("#1e3a8a"))
    c.setLineWidth(2.5)
    c.rect(20, 20, PAGE_W - 40, PAGE_H - 40)
    c.setLineWidth(0.8)
    c.setStrokeColor(colors.HexColor("#93c5fd"))
    c.rect(24, 24, PAGE_W - 48, PAGE_H - 48)

    # University Header
    c.setFont("ArialBold", 14)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawCentredString(PAGE_W / 2, PAGE_H - 55, "RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL")
    
    c.setFont("Arial", 9)
    c.setFillColor(colors.HexColor("#475569"))
    c.drawCentredString(PAGE_W / 2, PAGE_H - 72, "(State Technological University of Madhya Pradesh)")
    c.drawCentredString(PAGE_W / 2, PAGE_H - 86, "Airport Road, Gandhi Nagar, Bhopal - 462033")

    c.setStrokeColor(colors.HexColor("#cbd5e1"))
    c.setLineWidth(1)
    c.line(40, PAGE_H - 96, PAGE_W - 40, PAGE_H - 96)

    # Exam Title
    c.setFont("ArialBold", 11)
    c.setFillColor(colors.HexColor("#b91c1c"))
    c.drawCentredString(PAGE_W / 2, PAGE_H - 114, "B.Tech. I SEMESTER MAIN EXAMINATION - JAN 2026")

    c.setFont("ArialBold", 10)
    c.setFillColor(colors.HexColor("#0f172a"))
    c.drawCentredString(PAGE_W / 2, PAGE_H - 130, "MAIN ANSWER BOOKLET (PART - A & B)")

    # Student Details Box
    c.setStrokeColor(colors.HexColor("#475569"))
    c.setLineWidth(1.2)
    c.setFillColor(colors.HexColor("#f1f5f9"))
    c.rect(40, PAGE_H - 325, PAGE_W - 80, 180, fill=False)
    c.rect(40, PAGE_H - 165, PAGE_W - 80, 20, fill=True)

    c.setFont("ArialBold", 8.5)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawString(50, PAGE_H - 158, "CANDIDATE IDENTIFICATION DETAILS (FILLED IN BALL POINT PEN)")

    # Roll Number Grid
    c.drawString(50, PAGE_H - 190, "Enrollment / Roll No:")
    ink = colors.HexColor("#172554")
    roll = student_info["roll_no"]
    bx = 180
    for ch in roll:
        c.setStrokeColor(colors.HexColor("#64748b"))
        c.setLineWidth(1)
        c.rect(bx, PAGE_H - 198, 20, 18)
        c.setFont(f"{font_name}Bold" if f"{font_name}Bold" in pdfmetrics.getRegisteredFontNames() else font_name, 11)
        c.setFillColor(ink)
        c.drawCentredString(bx + 10, PAGE_H - 194, ch)
        bx += 23

    # Candidate Name
    c.setFont("ArialBold", 9)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawString(50, PAGE_H - 225, "Candidate's Name:")
    c.setStrokeColor(colors.HexColor("#cbd5e1"))
    c.line(180, PAGE_H - 227, PAGE_W - 60, PAGE_H - 227)
    c.setFont(font_name, 11)
    c.setFillColor(ink)
    c.drawString(185, PAGE_H - 223, student_info["name"])

    # Branch & Semester
    c.setFont("ArialBold", 9)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawString(50, PAGE_H - 255, "Branch / Stream:")
    c.line(180, PAGE_H - 257, 340, PAGE_H - 257)
    c.setFont(font_name, 10.5)
    c.setFillColor(ink)
    c.drawString(185, PAGE_H - 253, student_info["branch"])

    c.setFont("ArialBold", 9)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawString(360, PAGE_H - 255, "Semester:")
    c.line(420, PAGE_H - 257, PAGE_W - 60, PAGE_H - 257)
    c.setFont(font_name, 10.5)
    c.setFillColor(ink)
    c.drawString(425, PAGE_H - 253, "I (First) - B.Tech.")

    # Subject Code & Subject Name
    c.setFont("ArialBold", 9)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawString(50, PAGE_H - 285, "Subject Code:")
    c.line(180, PAGE_H - 287, 280, PAGE_H - 287)
    c.setFont(font_name, 10.5)
    c.setFillColor(ink)
    c.drawString(185, PAGE_H - 283, "BT-102")

    c.setFont("ArialBold", 9)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawString(300, PAGE_H - 285, "Subject:")
    c.line(350, PAGE_H - 287, PAGE_W - 60, PAGE_H - 287)
    c.setFont(font_name, 10.5)
    c.setFillColor(ink)
    c.drawString(355, PAGE_H - 283, "Engineering Mathematics - I")

    # Date & Sign
    c.setFont("ArialBold", 9)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawString(50, PAGE_H - 315, "Date of Exam:")
    c.line(180, PAGE_H - 317, 280, PAGE_H - 317)
    c.setFont(font_name, 10.5)
    c.setFillColor(ink)
    c.drawString(185, PAGE_H - 313, "15/01/2026")

    c.setFont("ArialBold", 9)
    c.setFillColor(colors.HexColor("#1e293b"))
    c.drawString(300, PAGE_H - 315, "Candidate Sign:")
    c.line(400, PAGE_H - 317, PAGE_W - 60, PAGE_H - 317)
    c.setFont(font_name, 11)
    c.setFillColor(ink)
    c.drawString(410, PAGE_H - 313, student_info["name"].split()[0])

    # Instructions
    c.setStrokeColor(colors.HexColor("#cbd5e1"))
    c.rect(40, PAGE_H - 460, PAGE_W - 80, 120)
    c.setFont("ArialBold", 8.5)
    c.setFillColor(colors.HexColor("#b91c1c"))
    c.drawString(50, PAGE_H - 355, "IMPORTANT INSTRUCTIONS:")
    
    ins_list = [
        "1. Check that the answer booklet contains all serialized pages intact.",
        "2. Write question numbers clearly in the left margin before starting each answer.",
        "3. Rough work must be done on the designated pages and clearly struck off.",
        "4. Both blue and black ballpoint / gel pens are permitted."
    ]
    iy = PAGE_H - 375
    c.setFont("Arial", 8)
    c.setFillColor(colors.HexColor("#334155"))
    for ins in ins_list:
        c.drawString(55, iy, ins)
        iy -= 18

    # Official Examiner Marks Table
    c.setStrokeColor(colors.HexColor("#1e293b"))
    c.setLineWidth(1.2)
    c.rect(40, 50, PAGE_W - 80, PAGE_H - 530)
    c.setFillColor(colors.HexColor("#f8fafc"))
    c.rect(40, PAGE_H - 500, PAGE_W - 80, 20, fill=True)

    c.setFont("ArialBold", 9)
    c.setFillColor(colors.HexColor("#0f172a"))
    c.drawCentredString(PAGE_W / 2, PAGE_H - 493, "FOR EXAMINER / AI EVALUATOR USE ONLY")

    # Table Grid
    c.line(40, PAGE_H - 520, PAGE_W - 40, PAGE_H - 520)
    c.setFont("ArialBold", 8)
    c.drawString(50, PAGE_H - 514, "Q. No.")
    c.drawString(130, PAGE_H - 514, "Max Marks")
    c.drawString(230, PAGE_H - 514, "AI Marks Awarded")
    c.drawString(380, PAGE_H - 514, "Rubric & Step Match")
    c.drawString(485, PAGE_H - 514, "Examiner Sign")

    c.line(115, 50, 115, PAGE_H - 500)
    c.line(210, 50, 210, PAGE_H - 500)
    c.line(360, 50, 360, PAGE_H - 500)
    c.line(475, 50, 475, PAGE_H - 500)

    rows = ["Q.1 (a)", "Q.1 (b)", "Q.2 (a)", "Q.2 (b)", "TOTAL"]
    ry = PAGE_H - 540
    for r in rows:
        c.setFont("ArialBold" if r == "TOTAL" else "Arial", 8.5)
        c.drawString(55, ry, r)
        c.drawString(145, ry, "28" if r == "TOTAL" else "7")
        c.line(40, ry - 7, PAGE_W - 40, ry - 7)
        ry -= 24

    c.showPage()

def draw_ruled_page(c, page_lines, page_num, total_pages, font_name="SegoePrint", ink_hex="#172554"):
    # Ruled notebook paper background
    c.setFillColor(colors.HexColor("#fdfdfb"))
    c.rect(0, 0, PAGE_W, PAGE_H, fill=True, stroke=False)

    # Top line
    c.setStrokeColor(colors.HexColor("#fca5a5"))
    c.setLineWidth(1.2)
    c.line(0, PAGE_H - 55, PAGE_W, PAGE_H - 55)

    # Double red margin on left
    c.setStrokeColor(colors.HexColor("#ef4444"))
    c.setLineWidth(1)
    c.line(MARGIN_X - 5, 0, MARGIN_X - 5, PAGE_H)
    c.setStrokeColor(colors.HexColor("#fca5a5"))
    c.setLineWidth(0.6)
    c.line(MARGIN_X - 2, 0, MARGIN_X - 2, PAGE_H)

    # Ruled blue lines
    c.setStrokeColor(colors.HexColor("#bfdbfe"))
    c.setLineWidth(0.6)
    y = PAGE_H - 80
    while y > 40:
        c.line(0, y, PAGE_W, y)
        y -= LINE_HEIGHT

    # Page Header & Footer
    c.setFont("Arial", 8)
    c.setFillColor(colors.HexColor("#94a3b8"))
    c.drawString(MARGIN_X + 10, PAGE_H - 45, "RGPV - BHOPAL | B.Tech. I Sem (BT-102 Engineering Mathematics - I)")
    c.drawRightString(PAGE_W - 40, PAGE_H - 45, f"Booklet Page {page_num} of {total_pages}")
    c.drawCentredString(PAGE_W / 2, 25, f"- Page {page_num} -")

    # Content
    c.setFillColor(colors.HexColor(ink_hex))
    cur_y = PAGE_H - 75

    for item in page_lines:
        margin_text = item.get("margin", "")
        text = item.get("text", "")
        is_bold = item.get("bold", False)
        is_underline = item.get("underline", False)
        is_boxed = item.get("boxed", False)
        is_struck = item.get("struck", False)
        indent = item.get("indent", 0)

        # Margin Question label
        if margin_text:
            c.setFont("ArialBold", 9)
            c.setFillColor(colors.HexColor("#dc2626"))
            c.drawString(15, cur_y + 2, margin_text)
            c.setFillColor(colors.HexColor(ink_hex))

        # Main text
        f_use = f"{font_name}Bold" if (is_bold and f"{font_name}Bold" in pdfmetrics.getRegisteredFontNames()) else font_name
        c.setFont(f_use, 10.5)
        text_x = MARGIN_X + 10 + indent
        c.drawString(text_x, cur_y + 2, text)

        # Underline
        if is_underline:
            tw = c.stringWidth(text, f_use, 10.5)
            c.setLineWidth(1)
            c.setStrokeColor(colors.HexColor(ink_hex))
            c.line(text_x, cur_y - 1, text_x + tw, cur_y - 1)

        # Struck through (pen strike)
        if is_struck:
            tw = c.stringWidth(text, f_use, 10.5)
            c.setLineWidth(1.2)
            c.setStrokeColor(colors.HexColor(ink_hex))
            c.line(text_x - 2, cur_y + 6, text_x + tw + 2, cur_y + 6)

        # Boxed final result
        if is_boxed:
            tw = c.stringWidth(text, f_use, 10.5)
            c.setLineWidth(1.2)
            c.setStrokeColor(colors.HexColor(ink_hex))
            c.rect(text_x - 5, cur_y - 3, tw + 10, 16, fill=False)

        cur_y -= LINE_HEIGHT

    c.showPage()

def generate_student_1_topper():
    info = {"name": "Aarav Sharma", "roll_no": "0103CS241014", "branch": "Computer Science & Engineering"}
    
    p1 = [
        {"margin": "Ans 1(a)", "text": "Euler's Theorem on Homogeneous Functions", "bold": True, "underline": True},
        {"text": "Statement: If u = f(x, y) is a homogeneous function of x and y of degree 'n', then:"},
        {"text": "x (∂u/∂x) + y (∂u/∂y) = n u", "bold": True, "indent": 30, "boxed": True},
        {"text": "Given function:  u = sin⁻¹ [ (x² + y²) / (x + y) ]"},
        {"text": "Let  z = sin u = (x² + y²) / (x + y) = f(x, y)"},
        {"text": "Replacing x by kx, y by ky:"},
        {"text": "f(kx, ky) = [ k² (x² + y²) ] / [ k (x + y) ] = k¹ · f(x, y)"},
        {"text": "⇒  z is a homogeneous function of degree n = 1 in x and y.", "bold": True},
        {"text": "Applying Euler's Theorem to z = sin u:"},
        {"text": "x (∂z/∂x) + y (∂z/∂y) = 1 · z = sin u"},
        {"text": "Since z = sin u  ⇒  ∂z/∂x = cos u (∂u/∂x)  and  ∂z/∂y = cos u (∂u/∂y)"},
        {"text": "Substituting in above equation:"},
        {"text": "x cos u (∂u/∂x) + y cos u (∂u/∂y) = sin u"},
        {"text": "Dividing both sides by cos u (cos u ≠ 0):"},
        {"text": "x (∂u/∂x) + y (∂u/∂y) = sin u / cos u = tan u", "bold": True},
        {"text": "Hence Proved.", "bold": True, "indent": 100, "boxed": True},
        {"text": ""},
        {"margin": "Ans 1(b)", "text": "Maclaurin's Series Expansion of f(x) = eˣ cos x", "bold": True, "underline": True},
        {"text": "Maclaurin's formula: f(x) = f(0) + x f'(0) + (x²/2!) f''(0) + (x³/3!) f'''(0) + (x⁴/4!) f⁴(0) + ..."},
        {"text": "Given: y = f(x) = eˣ cos x   ⇒   y(0) = e⁰ cos 0 = 1"},
        {"text": "y₁ = f'(x) = eˣ (cos x - sin x)   ⇒   y₁(0) = 1(1 - 0) = 1"},
        {"text": "y₂ = f''(x) = eˣ(cos x - sin x - sin x - cos x) = -2eˣ sin x   ⇒   y₂(0) = 0"},
        {"text": "y₃ = f'''(x) = -2eˣ(sin x + cos x)   ⇒   y₃(0) = -2(0 + 1) = -2"},
        {"text": "y₄ = f⁴(x) = -2eˣ(cos x + sin x + cos x - sin x) = -4eˣ cos x   ⇒   y₄(0) = -4"},
        {"text": "Substituting values into Maclaurin's Expansion:"},
        {"text": "eˣ cos x = 1 + x(1) + (x²/2)(0) + (x³/6)(-2) + (x⁴/24)(-4) + ..."},
        {"text": "eˣ cos x = 1 + x - (x³/3) - (x⁴/6) + ...", "bold": True, "boxed": True}
    ]

    p2 = [
        {"margin": "Ans 2(a)", "text": "Beta and Gamma Function Relationship", "bold": True, "underline": True},
        {"text": "Standard relation:  B(m, n) = [ Γ(m) Γ(n) ] / Γ(m + n)   (m, n > 0)", "bold": True},
        {"text": "Trigonometric Form:  B(m, n) = 2 ∫₀^(π/2) sin^(2m-1)θ cos^(2n-1)θ dθ"},
        {"text": "⇒  ∫₀^(π/2) sin^(p)θ cos^(q)θ dθ = [ Γ((p+1)/2) Γ((q+1)/2) ] / [ 2 Γ((p+q+2)/2) ]", "boxed": True},
        {"text": "Given integral to evaluate:  I = ∫₀^(π/2) sin⁶θ cos⁴θ dθ"},
        {"text": "Here p = 6, q = 4"},
        {"text": "(p+1)/2 = 7/2 ,   (q+1)/2 = 5/2 ,   (p+q+2)/2 = 12/2 = 6"},
        {"text": "⇒  I = [ Γ(7/2) · Γ(5/2) ] / [ 2 · Γ(6) ]"},
        {"text": "Using property Γ(n+1) = n Γ(n):"},
        {"text": "Γ(7/2) = (5/2)(3/2)(1/2)√π = (15/8)√π"},
        {"text": "Γ(5/2) = (3/2)(1/2)√π = (3/4)√π"},
        {"text": "Γ(6) = 5! = 120"},
        {"text": "Numerator = (15/8 √π) × (3/4 √π) = (45/32) π"},
        {"text": "Denominator = 2 × 120 = 240"},
        {"text": "⇒  I = (45 π) / (32 × 240) = (3 π) / (32 × 16) = 3π / 512", "bold": True, "boxed": True},
        {"text": ""},
        {"margin": "Ans 2(b)", "text": "Cayley-Hamilton Theorem & Matrix Inverse", "bold": True, "underline": True},
        {"text": "Statement: Every square matrix satisfies its own characteristic equation.", "bold": True},
        {"text": "Given matrix:  A = [ [2, -1], [1, 3] ]"},
        {"text": "Characteristic equation: |A - λI| = (2 - λ)(3 - λ) - (-1)(1) = 0"},
        {"text": "⇒  6 - 5λ + λ² + 1 = 0   ⇒   λ² - 5λ + 7 = 0"},
        {"text": "By Cayley-Hamilton Theorem:  A² - 5A + 7I = 0"},
        {"text": "Multiplying both sides by A⁻¹:"},
        {"text": "A - 5I + 7A⁻¹ = 0   ⇒   7A⁻¹ = 5I - A"},
        {"text": "A⁻¹ = (1/7) [ 5 [ [1,0],[0,1] ] - [ [2,-1],[1,3] ] ] = (1/7) [ [3, 1], [-1, 2] ]", "bold": True, "boxed": True}
    ]

    for dest in [os.path.join(PUBLIC_DIR, "RGPV_M1_AnswerSheet_Student1_Aarav_Sharma_Topper.pdf"),
                 os.path.join(BACKEND_DIR, "RGPV_M1_AnswerSheet_Student1_Aarav_Sharma_Topper.pdf")]:
        c = canvas.Canvas(dest, pagesize=A4)
        draw_cover_page(c, info, font_name="SegoePrint")
        draw_ruled_page(c, p1, 1, 2, font_name="SegoePrint", ink_hex="#1e3a8a")
        draw_ruled_page(c, p2, 2, 2, font_name="SegoePrint", ink_hex="#1e3a8a")
        c.save()
    print("Generated Topper Sheet (Aarav Sharma)")

def generate_student_2_average():
    info = {"name": "Rohan Verma", "roll_no": "0103EX241088", "branch": "Electrical & Electronics Engg"}
    
    p1 = [
        {"margin": "Ans 1(a)", "text": "Eulers Theorm on Homogenious Function", "bold": True, "underline": True},
        {"text": "Statment: If u is homogenious function of degree n"},
        {"text": "then  x(∂u/∂x) + y(∂u/∂y) = n u"},
        {"text": "Given u = sin⁻¹( (x²+y²)/(x+y) )"},
        {"text": "Let z = sin u = (x²+y²)/(x+y)"},
        {"text": "z is homogenious function of degree n=1 becoz power diff is 2-1=1"},
        {"text": "Applying Euler theorm on z:"},
        {"text": "x (∂z/∂x) + y (∂z/∂y) = 1 · z"},
        {"text": "∂z/∂x = cos u (∂u/∂x)   and  ∂z/∂y = cos u (∂u/∂y)"},
        {"text": "x cos u (∂u/∂x) + y cos u (∂u/∂y) = sin u"},
        {"text": "Divide by cos u on both side:"},
        {"text": "x(∂u/∂x) + y(∂u/∂y) = sin u / cos u = tan u"},
        {"text": "Hence proff proved."},
        {"text": ""},
        {"margin": "Ans 1(b)", "text": "Maclaurin Series Expansion", "bold": True, "underline": True},
        {"text": "Formula: f(x) = f(0) + x f'(0) + (x²/2) f''(0) + (x³/6) f'''(0) + (x⁴/24) f⁴(0) + ..."},
        {"text": "f(x) = eˣ cos x   ⇒  f(0) = e⁰ cos 0 = 1"},
        {"text": "f'(x) = eˣ cos x - eˣ sin x   ⇒  f'(0) = 1 - 0 = 1"},
        {"text": "f''(x) = eˣ cos x - eˣ sin x - eˣ sin x - eˣ cos x = -2eˣ sin x   ⇒  f''(0) = 0"},
        {"text": "f'''(x) = -2eˣ sin x + 2eˣ cos x", "struck": True},
        {"text": "f'''(x) = -2eˣ(sin x + cos x)   ⇒  f'''(0) = -2"},
        {"text": "f⁴(x) = -4eˣ cos x   ⇒  f⁴(0) = -4"},
        {"text": "So expansion is:"},
        {"text": "eˣ cos x = 1 + x - (2/6)x³ - (4/24)x⁴ = 1 + x - (x³/3) - (x⁴/6)", "bold": True}
    ]

    p2 = [
        {"margin": "Ans 2(a)", "text": "Beta Gamma Function", "bold": True, "underline": True},
        {"text": "B(m,n) = Γ(m)Γ(n) / Γ(m+n)"},
        {"text": "∫₀^(π/2) sin⁶θ cos⁴θ dθ = [ Γ(7/2) Γ(5/2) ] / [ 2 Γ(6) ]"},
        {"text": "Γ(7/2) = (5/2)(3/2)(1/2)√π = 15/8 √π"},
        {"text": "Γ(5/2) = (3/2)(1/2)√π = 3/4 √π"},
        {"text": "Γ(6) = 120"},
        {"text": "I = (15/8 √π × 3/4 √π) / (2 × 120)"},
        {"text": "I = (45 π / 32) / 240 = 45 π / 7680 = 3π / 512", "bold": True},
        {"text": "Calulation is completed."},
        {"text": ""},
        {"margin": "Ans 2(b)", "text": "Cayley Hamilton Theorm", "bold": True, "underline": True},
        {"text": "Every square matrix satisfy its own char equation."},
        {"text": "A = [ [2, -1], [1, 3] ]"},
        {"text": "|A - λI| = (2-λ)(3-λ) - (-1) = λ² - 5λ + 7 = 0"},
        {"text": "A² - 5A + 7I = 0"},
        {"text": "Multiply by A⁻¹ :  A - 5I + 7A⁻¹ = 0"},
        {"text": "7A⁻¹ = 5I - A"},
        {"text": "A⁻¹ = (1/7) [ [3, 1], [-1, 2] ]", "bold": True}
    ]

    for dest in [os.path.join(PUBLIC_DIR, "RGPV_M1_AnswerSheet_Student2_Rohan_Verma_Average.pdf"),
                 os.path.join(BACKEND_DIR, "RGPV_M1_AnswerSheet_Student2_Rohan_Verma_Average.pdf")]:
        c = canvas.Canvas(dest, pagesize=A4)
        draw_cover_page(c, info, font_name="InkFree")
        draw_ruled_page(c, p1, 1, 2, font_name="InkFree", ink_hex="#1e40af")
        draw_ruled_page(c, p2, 2, 2, font_name="InkFree", ink_hex="#1e40af")
        c.save()
    print("Generated Average Sheet (Rohan Verma)")

def generate_student_3_errors():
    info = {"name": "Priya Singh", "roll_no": "0103IT241055", "branch": "Information Technology"}
    
    p1 = [
        {"margin": "Ans 1(a)", "text": "Eulers theorm", "bold": True, "underline": True},
        {"text": "x ∂u/∂x + y ∂u/∂y = n u"},
        {"text": "u = sin⁻¹((x²+y²)/(x+y))"},
        {"text": "Degree n = 2 becoz of x² and y² in numerator", "bold": True},
        {"text": "z = sin u"},
        {"text": "x ∂z/∂x + y ∂z/∂y = 2 z"},
        {"text": "x cos u ∂u/∂x + y cos u ∂u/∂y = 2 sin u"},
        {"text": "x ∂u/∂x + y ∂u/∂y = 2 tan u", "bold": True},
        {"text": "Differntiate was done."},
        {"text": ""},
        {"margin": "Ans 1(b)", "text": "Maclaurin Series Expansion", "bold": True, "underline": True},
        {"text": "f(x) = f(0) + x f'(0) + x² f''(0) + x³ f'''(0) + ..."},
        {"text": "f(x) = eˣ cos x"},
        {"text": "f(0) = 1"},
        {"text": "f'(x) = eˣ cos x + eˣ sin x", "struck": True},
        {"text": "f'(x) = eˣ(cos x - sin x)  ⇒ f'(0) = 1"},
        {"text": "f''(x) = -2eˣ sin x  ⇒ f''(0) = 0"},
        {"text": "f'''(0) = -2"},
        {"text": "eˣ cos x = 1 + x - 2x³", "bold": True}
    ]

    p2 = [
        {"margin": "Ans 2(a)", "text": "Beta & Gamma Integral", "bold": True, "underline": True},
        {"text": "I = ∫₀^(π/2) sin⁶θ cos⁴θ dθ"},
        {"text": "Formula = Γ(p) Γ(q) / Γ(p+q)", "bold": True},
        {"text": "= Γ(6) Γ(4) / Γ(10)"},
        {"text": "= (120 × 24) / 362880 = 2880 / 362880 = 1 / 126"},
        {"text": "Calclation done."},
        {"text": ""},
        {"margin": "Ans 2(b)", "text": "Cayley Hamilton Theorem", "bold": True, "underline": True},
        {"text": "|A - λI| = 0"},
        {"text": "Matrix A = [ [2, -1], [1, 3] ]"},
        {"text": "λ² - 5λ + 7 = 0"},
        {"text": "A² - 5A + 7I = 0"},
        {"text": "Could not find inverse."}
    ]

    for dest in [os.path.join(PUBLIC_DIR, "RGPV_M1_AnswerSheet_Student3_Priya_Singh_With_Errors.pdf"),
                 os.path.join(BACKEND_DIR, "RGPV_M1_AnswerSheet_Student3_Priya_Singh_With_Errors.pdf")]:
        c = canvas.Canvas(dest, pagesize=A4)
        draw_cover_page(c, info, font_name="SegoePrint")
        draw_ruled_page(c, p1, 1, 2, font_name="SegoePrint", ink_hex="#312e81")
        draw_ruled_page(c, p2, 2, 2, font_name="SegoePrint", ink_hex="#312e81")
        c.save()
    print("Generated Errors Sheet (Priya Singh)")

def generate_student_4_borderline():
    info = {"name": "Amit Patel", "roll_no": "0103ME241021", "branch": "Mechanical Engineering"}
    
    p1 = [
        {"margin": "Ans 1(a)", "text": "Euler Theorem", "bold": True, "underline": True},
        {"text": "u = sin⁻¹( (x²+y²)/(x+y) )"},
        {"text": "sin u = (x²+y²)/(x+y)"},
        {"text": "Degree = 2 - 1 = 1"},
        {"text": "x ∂u/∂x + y ∂u/∂y = tan u", "bold": True},
        {"text": ""},
        {"margin": "Ans 1(b)", "text": "Maclaurin Series", "bold": True, "underline": True},
        {"text": "eˣ cos x = (1 + x + x²/2) (1 - x²/2)"},
        {"text": "= 1 - x²/2 + x - x³/2 + x²/2 - x⁴/4"},
        {"text": "= 1 + x - x³/2 - x⁴/4  (Approx)", "bold": True},
        {"text": ""},
        {"margin": "Ans 2(a)", "text": "Beta Gamma", "bold": True, "underline": True},
        {"text": "∫₀^(π/2) sin⁶θ cos⁴θ dθ = 3π / 512", "bold": True},
        {"text": ""},
        {"margin": "Ans 2(b)", "text": "Cayley Hamilton", "bold": True, "underline": True},
        {"text": "A = [ [2, -1], [1, 3] ]"},
        {"text": "λ² - 5λ + 7 = 0"},
        {"text": "A⁻¹ = (1/7) [ [3, 1], [-1, 2] ]", "bold": True}
    ]

    for dest in [os.path.join(PUBLIC_DIR, "RGPV_M1_AnswerSheet_Student4_Amit_Patel_Borderline.pdf"),
                 os.path.join(BACKEND_DIR, "RGPV_M1_AnswerSheet_Student4_Amit_Patel_Borderline.pdf")]:
        c = canvas.Canvas(dest, pagesize=A4)
        draw_cover_page(c, info, font_name="Comic")
        draw_ruled_page(c, p1, 1, 1, font_name="Comic", ink_hex="#1e293b")
        c.save()
    print("Generated Borderline Sheet (Amit Patel)")

if __name__ == "__main__":
    generate_student_1_topper()
    generate_student_2_average()
    generate_student_3_errors()
    generate_student_4_borderline()
    print("All 4 Authentic Handwritten Student Answer Booklets Generated Successfully!")
