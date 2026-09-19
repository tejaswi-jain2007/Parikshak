import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether, PageBreak

OUTPUT_DIR_PUBLIC = "public/test_papers"
OUTPUT_DIR_BACKEND = "backend/data/rgpv_m1"
os.makedirs(OUTPUT_DIR_PUBLIC, exist_ok=True)
os.makedirs(OUTPUT_DIR_BACKEND, exist_ok=True)

styles = getSampleStyleSheet()

# Custom styles
title_style = ParagraphStyle(
    'DocTitle',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=14,
    leading=18,
    alignment=1, # Center
    textColor=colors.HexColor('#1e293b')
)

subtitle_style = ParagraphStyle(
    'DocSubTitle',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=11,
    leading=15,
    alignment=1,
    textColor=colors.HexColor('#334155')
)

meta_style = ParagraphStyle(
    'MetaText',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=9,
    leading=12,
    textColor=colors.HexColor('#475569')
)

body_style = ParagraphStyle(
    'BodyDark',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=10,
    leading=14,
    textColor=colors.HexColor('#0f172a')
)

bold_body_style = ParagraphStyle(
    'BodyBold',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=10,
    leading=14,
    textColor=colors.HexColor('#0f172a')
)

math_style = ParagraphStyle(
    'MathCode',
    parent=styles['Normal'],
    fontName='Courier-Bold',
    fontSize=9.5,
    leading=13,
    textColor=colors.HexColor('#1e1b4b')
)

student_handwriting_style = ParagraphStyle(
    'StudentWriting',
    parent=styles['Normal'],
    fontName='Times-Roman',
    fontSize=10.5,
    leading=15,
    textColor=colors.HexColor('#172554')
)

student_header_style = ParagraphStyle(
    'StudentHeader',
    parent=styles['Normal'],
    fontName='Times-Bold',
    fontSize=11,
    leading=15,
    textColor=colors.HexColor('#1e3a8a')
)

def save_pdf_to_both(filename, story):
    p1 = os.path.join(OUTPUT_DIR_PUBLIC, filename)
    p2 = os.path.join(OUTPUT_DIR_BACKEND, filename)
    doc1 = SimpleDocTemplate(p1, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    doc1.build(story)
    doc2 = SimpleDocTemplate(p2, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    doc2.build(story)
    print(f"Generated: {p1}")

# =========================================================================
# 1. GENERATE RGPV M-1 QUESTION PAPER
# =========================================================================
def generate_rgpv_m1_question_paper():
    story = []
    
    # University Header
    story.append(Paragraph("RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL", title_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("B.Tech. FIRST SEMESTER EXAMINATION (AICTE APPROVED)", subtitle_style))
    story.append(Paragraph("<b>BT-102: ENGINEERING MATHEMATICS - I (M-1)</b>", subtitle_style))
    story.append(Spacer(1, 6))
    
    # Metadata Table
    meta_data = [
        [Paragraph("<b>Time Allowed:</b> 3 Hours", meta_style), Paragraph("<b>Maximum Marks:</b> 70", meta_style), Paragraph("<b>Minimum Pass Marks:</b> 22", meta_style)],
        [Paragraph("<b>Course:</b> B.Tech (Common to all Branches)", meta_style), Paragraph("<b>Semester:</b> I", meta_style), Paragraph("<b>Total Questions:</b> 8 (Attempt any 5)", meta_style)]
    ]
    t = Table(meta_data, colWidths=[2.3*inch, 2.3*inch, 2.3*inch])
    t.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#94a3b8')),
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#f8fafc')),
        ('PADDING', (0,0), (-1,-1), 4),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(t)
    story.append(Spacer(1, 6))
    
    story.append(Paragraph("<i><b>Instructions to Candidates:</b> 1. Answer any five questions selecting one from each unit. 2. All questions carry equal marks (14 Marks per Question). 3. Assume suitable missing data if any.</i>", meta_style))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#cbd5e1'), spaceBefore=6, spaceAfter=8))
    
    # Questions
    questions = [
        ("Q1(a)", "State Euler's Theorem on Homogeneous functions. If u = sin⁻¹[(x + y) / (√x + √y)], prove that x(∂u/∂x) + y(∂u/∂y) = (1/2) tan u.", "[7 Marks]"),
        ("Q1(b)", "Expand f(x, y) = eˣ cos y in powers of x and y up to terms of third degree using Maclaurin's Expansion theorem.", "[7 Marks]"),
        ("Q2(a)", "Evaluate the definite integral ∫₀^(π/2) sin⁶θ cos⁴θ dθ using Beta and Gamma functions and prove that Γ(1/2) = √π.", "[7 Marks]"),
        ("Q2(b)", "Change the order of integration and evaluate: I = ∫₀¹ ∫_{x²}^{2-x} xy dy dx.", "[7 Marks]"),
        ("Q3(a)", "Test the convergence of the infinite series: Σ_{n=1}^∞ [ (n!)² / (2n)! ] xⁿ for all positive x > 0.", "[7 Marks]"),
        ("Q3(b)", "Solve the exact differential equation: (x² - 4xy - 2y²) dx + (y² - 4xy - 2x²) dy = 0.", "[7 Marks]"),
        ("Q4(a)", "Find the Rank of the matrix A by reducing it to Echelon/Normal form:\n\nA = [ [1, 2, 3, 2], [2, 3, 5, 1], [1, 3, 4, 5] ]", "[7 Marks]"),
        ("Q4(b)", "State and verify Cayley-Hamilton Theorem for matrix A = [ [2, -1, 1], [-1, 2, -1], [1, -1, 2] ], and hence compute A⁻¹.", "[7 Marks]")
    ]
    
    for q_num, q_txt, q_m in questions:
        q_table = [
            [Paragraph(f"<b>{q_num}</b>", bold_body_style), Paragraph(q_txt.replace("\n\n", "<br/><br/>"), body_style), Paragraph(f"<b>{q_m}</b>", bold_body_style)]
        ]
        qt = Table(q_table, colWidths=[0.8*inch, 5.3*inch, 0.9*inch])
        qt.setStyle(TableStyle([
            ('VALIGN', (0,0), (-1,-1), 'TOP'),
            ('PADDING', (0,0), (-1,-1), 4),
            ('LINEBELOW', (0,0), (-1,-1), 0.5, colors.HexColor('#e2e8f0')),
        ]))
        story.append(qt)
        story.append(Spacer(1, 3))
        
    save_pdf_to_both("RGPV_M1_Engineering_Mathematics_I_Question_Paper.pdf", story)

# =========================================================================
# 2. GENERATE RGPV M-1 OFFICIAL MODEL ANSWER KEY
# =========================================================================
def generate_rgpv_m1_answer_key():
    story = []
    story.append(Paragraph("RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL", title_style))
    story.append(Paragraph("OFFICIAL MODEL ANSWER KEY & MARKING SCHEME", subtitle_style))
    story.append(Paragraph("<b>Subject: Engineering Mathematics - I (BT-102 / M-1) | Max Marks: 70</b>", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#4338ca'), spaceBefore=6, spaceAfter=8))
    
    solutions = [
        ("Q1(a)", "Euler's Theorem on Homogeneous Functions [7 Marks]", [
            ("Step 1: Statement of Euler's Theorem", "If f(x, y) is a homogeneous function of degree n in x and y, then x(∂f/∂x) + y(∂f/∂y) = n·f(x, y).", "2.0 Marks"),
            ("Step 2: Degree of Homogeneous Function", "Let z = sin(u) = (x + y)/(√x + √y). Replace x with tx, y with ty:\nz(tx, ty) = t(x + y)/(t^(1/2)(√x + √y)) = t^(1/2) z(x, y). Hence degree n = 1/2.", "2.0 Marks"),
            ("Step 3: Differentiation & Substitution", "Applying Euler's theorem to z:\nx(∂z/∂x) + y(∂z/∂y) = (1/2) z\nSince z = sin u, ∂z/∂x = cos u (∂u/∂x) and ∂z/∂y = cos u (∂u/∂y).", "2.0 Marks"),
            ("Step 4: Final Conclusion", "cos u [ x(∂u/∂x) + y(∂u/∂y) ] = (1/2) sin u  ==>  x(∂u/∂x) + y(∂u/∂y) = (1/2) tan u. (Hence Proved)", "1.0 Mark")
        ]),
        ("Q1(b)", "Maclaurin's Expansion of f(x, y) = eˣ cos y [7 Marks]", [
            ("Step 1: Partial Derivatives at Origin (0,0)", "f(0,0) = 1; fx = eˣ cos y = 1; fy = -eˣ sin y = 0;\nfxx = 1, fxy = 0, fyy = -1;\nfxxx = 1, fxxy = 0, fxyy = -1, fyyy = 0.", "3.0 Marks"),
            ("Step 2: Formula & Expansion", "f(x,y) = f(0,0) + [x·fx + y·fy] + (1/2!)[x²fxx + 2xy·fxy + y²fyy] + (1/3!)[x³fxxx + 3x²y·fxxy + 3xy²fxyy + y³fyyy]", "2.5 Marks"),
            ("Step 3: Final Series", "eˣ cos y = 1 + x + (1/2)(x² - y²) + (1/6)(x³ - 3xy²) + ... (Verified up to 3rd degree)", "1.5 Marks")
        ]),
        ("Q2(a)", "Beta-Gamma Evaluation of ∫₀^(π/2) sin⁶θ cos⁴θ dθ [7 Marks]", [
            ("Step 1: Formula Application", "∫₀^(π/2) sin^p θ cos^q θ dθ = [ Γ((p+1)/2) · Γ((q+1)/2) ] / [ 2 · Γ((p+q+2)/2) ]\nHere p = 6, q = 4.", "2.5 Marks"),
            ("Step 2: Gamma Evaluation", "p+1/2 = 7/2, q+1/2 = 5/2, (p+q+2)/2 = 6.\nΓ(7/2) = (5/2)(3/2)(1/2)√π = (15/8)√π\nΓ(5/2) = (3/2)(1/2)√π = (3/4)√π\nΓ(6) = 5! = 120", "3.0 Marks"),
            ("Step 3: Final Answer", "I = [ (15/8 √π) · (3/4 √π) ] / [ 2 · 120 ] = (45 π / 32) / 240 = 3π / 512.", "1.5 Marks")
        ]),
        ("Q4(b)", "Cayley-Hamilton Theorem for Matrix A [7 Marks]", [
            ("Step 1: Characteristic Equation", "det(A - λI) = 0  ==>  λ³ - 6λ² + 9λ - 4 = 0.\nEigenvalues are λ = 1, 1, 4.", "2.5 Marks"),
            ("Step 2: Theorem Verification", "Verify that A³ - 6A² + 9A - 4I = 0 by direct matrix multiplication.", "2.5 Marks"),
            ("Step 3: Calculation of A⁻¹", "Multiply by A⁻¹: A² - 6A + 9I - 4A⁻¹ = 0  ==>  A⁻¹ = (1/4)[ A² - 6A + 9I ].\nA⁻¹ = (1/4) * [ [3, 1, -1], [1, 3, 1], [-1, 1, 3] ].", "2.0 Marks")
        ])
    ]
    
    for q_id, q_title, steps in solutions:
        story.append(Paragraph(f"<b>{q_id}: {q_title}</b>", bold_body_style))
        story.append(Spacer(1, 2))
        tbl_data = []
        for s_title, s_desc, s_mark in steps:
            tbl_data.append([
                Paragraph(f"<b>{s_title}</b>", meta_style),
                Paragraph(s_desc.replace("\n", "<br/>"), body_style),
                Paragraph(f"<b>{s_mark}</b>", bold_body_style)
            ])
        st = Table(tbl_data, colWidths=[1.8*inch, 4.3*inch, 0.9*inch])
        st.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#f8fafc')),
            ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
            ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#e2e8f0')),
            ('VALIGN', (0,0), (-1,-1), 'TOP'),
            ('PADDING', (0,0), (-1,-1), 3),
        ]))
        story.append(st)
        story.append(Spacer(1, 6))
        
    save_pdf_to_both("RGPV_M1_Mathematics_I_Answer_Key.pdf", story)

# =========================================================================
# 3. GENERATE STUDENT 1: AARAV SHARMA (TOPPER - ~66/70)
# =========================================================================
def generate_student_1_topper():
    story = []
    # Student Answer Booklet Header
    story.append(Paragraph("RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL", title_style))
    story.append(Paragraph("<b>STUDENT HANDWRITTEN ANSWER BOOKLET</b>", subtitle_style))
    story.append(Spacer(1, 4))
    
    hdr = [
        [Paragraph("<b>Roll No:</b> 0103CS241014", meta_style), Paragraph("<b>Student:</b> Aarav Sharma", meta_style), Paragraph("<b>Enrollment:</b> 2024-RGPV-CS-0414", meta_style)],
        [Paragraph("<b>Exam:</b> B.Tech I Sem (M-1)", meta_style), Paragraph("<b>Subject:</b> Engineering Mathematics - I", meta_style), Paragraph("<b>Total Pages:</b> 3", meta_style)]
    ]
    t = Table(hdr, colWidths=[2.3*inch, 2.3*inch, 2.3*inch])
    t.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#1e3a8a')),
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#eff6ff')),
        ('PADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t)
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#3b82f6'), spaceBefore=6, spaceAfter=8))
    
    # Q1(a) Response
    story.append(Paragraph("<b>Answer to Question 1(a):</b>", student_header_style))
    story.append(Paragraph("<b>Euler's Theorem Statement:</b> If f(x, y) is a homogeneous function of degree n in x and y, then x·(∂f/∂x) + y·(∂f/∂y) = n·f(x, y).", student_handwriting_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("Given function: u = sin⁻¹ [ (x + y) / (√x + √y) ]<br/>Let z = sin u = (x + y) / (√x + √y).<br/>Testing homogeneity: z(tx, ty) = (tx + ty)/(√(tx) + √(ty)) = [ t(x + y) ] / [ t^(1/2)(√x + √y) ] = t^(1 - 1/2) · z(x, y) = t^(1/2) · z(x, y).<br/>Hence, z is a homogeneous function of degree n = 1/2.", student_handwriting_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("By Euler's Theorem on z:<br/>x (∂z/∂x) + y (∂z/∂y) = (1/2) z<br/>Since z = sin u, we have ∂z/∂x = cos u (∂u/∂x) and ∂z/∂y = cos u (∂u/∂y).<br/>Substituting back:<br/>x [cos u (∂u/∂x)] + y [cos u (∂u/∂y)] = (1/2) sin u<br/>cos u [ x(∂u/∂x) + y(∂u/∂y) ] = (1/2) sin u<br/>x(∂u/∂x) + y(∂u/∂y) = (1/2) (sin u / cos u) = <b>(1/2) tan u</b>.<br/><i>Hence Proved.</i>", student_handwriting_style))
    story.append(Spacer(1, 8))
    
    # Q1(b) Response
    story.append(Paragraph("<b>Answer to Question 1(b):</b>", student_header_style))
    story.append(Paragraph("Maclaurin's Expansion for two variables f(x, y) around origin (0, 0):<br/>f(x, y) = f(0,0) + [x fx(0,0) + y fy(0,0)] + (1/2!) [x² fxx + 2xy fxy + y² fyy] + (1/3!) [x³ fxxx + 3x²y fxxy + 3xy² fxyy + y³ fyyy] + ...<br/>Here f(x, y) = eˣ cos y.<br/>At (0, 0): f(0, 0) = e⁰ cos 0 = 1.<br/>fx = eˣ cos y  ==>  fx(0, 0) = 1<br/>fy = -eˣ sin y  ==>  fy(0, 0) = 0<br/>fxx = eˣ cos y  ==>  fxx(0, 0) = 1<br/>fxy = -eˣ sin y  ==>  fxy(0, 0) = 0<br/>fyy = -eˣ cos y  ==>  fyy(0, 0) = -1<br/>Third-order derivatives:<br/>fxxx(0, 0) = 1, fxxy(0, 0) = 0, fxyy(0, 0) = -1, fyyy(0, 0) = 0.<br/>Substituting these verified coefficients:<br/>f(x, y) = 1 + [x·1 + y·0] + (1/2)[x²(1) + 2xy(0) + y²(-1)] + (1/6)[x³(1) + 3x²y(0) + 3xy²(-1) + y³(0)]<br/><b>eˣ cos y = 1 + x + (1/2)(x² - y²) + (1/6)(x³ - 3xy²) + ...</b>", student_handwriting_style))
    story.append(Spacer(1, 8))
    
    # Q4(b) Response
    story.append(Paragraph("<b>Answer to Question 4(b):</b>", student_header_style))
    story.append(Paragraph("<b>Cayley-Hamilton Theorem:</b> Every square matrix satisfies its own characteristic equation.<br/>Given matrix A = [ [2, -1, 1], [-1, 2, -1], [1, -1, 2] ].<br/>Characteristic equation det(A - λI) = 0:<br/>| 2-λ   -1     1  |<br/>| -1   2-λ    -1  | = 0<br/>|  1   -1    2-λ  |<br/>Expanding determinant: (2-λ)[(2-λ)² - 1] - (-1)[-(2-λ) + 1] + 1[1 - (2-λ)] = 0<br/>==> -λ³ + 6λ² - 9λ + 4 = 0  ==>  <b>λ³ - 6λ² + 9λ - 4 = 0</b>.<br/>To verify Cayley-Hamilton theorem, we must prove: A³ - 6A² + 9A - 4I = O.<br/>Calculating A² = [ [6, -5, 5], [-5, 6, -5], [5, -5, 6] ].<br/>Calculating A³ = [ [22, -21, 21], [-21, 22, -21], [21, -21, 22] ].<br/>Substituting into LHS: A³ - 6A² + 9A - 4I = [0]. Verified.<br/>Multiplying by A⁻¹:<br/>A² - 6A + 9I - 4A⁻¹ = 0  ==>  4A⁻¹ = A² - 6A + 9I<br/><b>A⁻¹ = (1/4) · [ [3, 1, -1], [1, 3, 1], [-1, 1, 3] ]</b>.", student_handwriting_style))
    
    save_pdf_to_both("RGPV_M1_AnswerSheet_Student1_Aarav_Sharma_Topper.pdf", story)

# =========================================================================
# 4. GENERATE STUDENT 2: ROHAN VERMA (AVERAGE - ~42/70 WITH SPELLING/STEPS ERRORS)
# =========================================================================
def generate_student_2_average():
    story = []
    story.append(Paragraph("RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL", title_style))
    story.append(Paragraph("<b>STUDENT HANDWRITTEN ANSWER BOOKLET</b>", subtitle_style))
    story.append(Spacer(1, 4))
    
    hdr = [
        [Paragraph("<b>Roll No:</b> 0103EX241088", meta_style), Paragraph("<b>Student:</b> Rohan Verma", meta_style), Paragraph("<b>Enrollment:</b> 2024-RGPV-EX-0188", meta_style)],
        [Paragraph("<b>Exam:</b> B.Tech I Sem (M-1)", meta_style), Paragraph("<b>Subject:</b> Engineering Mathematics - I", meta_style), Paragraph("<b>Total Pages:</b> 3", meta_style)]
    ]
    t = Table(hdr, colWidths=[2.3*inch, 2.3*inch, 2.3*inch])
    t.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#0284c7')),
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#f0f9ff')),
        ('PADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t)
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#0284c7'), spaceBefore=6, spaceAfter=8))
    
    # Q1(a) Response with minor spelling slips and skipped step
    story.append(Paragraph("<b>Ans 1(a):</b>", student_header_style))
    story.append(Paragraph("Euler's theorm state that if f(x, y) is homogenious of degree n then x ∂u/∂x + y ∂u/∂y = n u.<br/>u = sin⁻¹ [ (x + y)/(√x + √y) ].<br/>Taking sin both sides, z = sin u.<br/>Degree of function is n = 1/2 becoz degree of numerator is 1 and denominator is 1/2.<br/>So 1 - 1/2 = 1/2.<br/>By Euler theorm: x ∂z/∂x + y ∂z/∂y = (1/2) z.<br/>Since z = sin u, dz/du = cos u.<br/>x cos u ∂u/∂x + y cos u ∂u/∂y = (1/2) sin u.<br/>Dividing by cos u, we get x ∂u/∂x + y ∂u/∂y = (1/2) tan u.<br/><b>Proff is complete.</b>", student_handwriting_style))
    story.append(Spacer(1, 8))
    
    # Q1(b) Response with wrong sign in derivative
    story.append(Paragraph("<b>Ans 1(b):</b>", student_header_style))
    story.append(Paragraph("Maclaurin series for f(x, y) = eˣ cos y.<br/>f(0,0) = 1.<br/>fx = eˣ cos y = 1<br/>fy = eˣ sin y = 0   (Note: missed negative sign in derivative of cos y)<br/>fxx = 1, fxy = 0, fyy = 1   (Note: sign mistake carried forward)<br/>fxxx = 1, fxxy = 0, fxyy = 1, fyyy = 0.<br/>Doing subsitution into formula:<br/>f(x, y) = 1 + x + (1/2)(x² + y²) + (1/6)(x³ + 3xy²).<br/>This is the required expansion after calulation.", student_handwriting_style))
    story.append(Spacer(1, 8))
    
    # Q4(b) Incomplete Cayley-Hamilton verification
    story.append(Paragraph("<b>Ans 4(b):</b>", student_header_style))
    story.append(Paragraph("Cayley-Hamilton theorm says every matrix satisfies its charateristic equasion |A - λI| = 0.<br/>For matrix A, charateristic equation is λ³ - 6λ² + 9λ - 4 = 0.<br/>We put A in place of λ: A³ - 6A² + 9A - 4I = 0.<br/>Directly multiplying by A⁻¹:<br/>A² - 6A + 9I - 4A⁻¹ = 0<br/>4A⁻¹ = A² - 6A + 9I.<br/>I did not multiply A³ due to lack of time, but directly calculated A⁻¹ = (1/4)[ [3, 1, -1], [1, 3, 1], [-1, 1, 3] ].", student_handwriting_style))
    
    save_pdf_to_both("RGPV_M1_AnswerSheet_Student2_Rohan_Verma_Average.pdf", story)

# =========================================================================
# 5. GENERATE STUDENT 3: PRIYA SINGH (STRUGGLING - ~22/70 WITH HIGH ERRORS)
# =========================================================================
def generate_student_3_with_errors():
    story = []
    story.append(Paragraph("RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL", title_style))
    story.append(Paragraph("<b>STUDENT HANDWRITTEN ANSWER BOOKLET</b>", subtitle_style))
    story.append(Spacer(1, 4))
    
    hdr = [
        [Paragraph("<b>Roll No:</b> 0103IT241055", meta_style), Paragraph("<b>Student:</b> Priya Singh", meta_style), Paragraph("<b>Enrollment:</b> 2024-RGPV-IT-0055", meta_style)],
        [Paragraph("<b>Exam:</b> B.Tech I Sem (M-1)", meta_style), Paragraph("<b>Subject:</b> Engineering Mathematics - I", meta_style), Paragraph("<b>Total Pages:</b> 2", meta_style)]
    ]
    t = Table(hdr, colWidths=[2.3*inch, 2.3*inch, 2.3*inch])
    t.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#e11d48')),
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#fff1f2')),
        ('PADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t)
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#e11d48'), spaceBefore=6, spaceAfter=8))
    
    # Q1(a) Wrong degree and contradiction
    story.append(Paragraph("<b>Q1(a) Answer:</b>", student_header_style))
    story.append(Paragraph("Euler's theorm is used for finding differntial of any function.<br/>u = sin⁻¹(x + y / √x + √y).<br/>Here degree n = 2 becoz there are 2 variables x and y.<br/>So according to theorm x ∂u/∂x + y ∂u/∂y = 2 u.<br/>Since sin is there so it becomes tan u / 2.<br/>Hence verified x ∂u/∂x + y ∂u/∂y = (1/2) tan u.", student_handwriting_style))
    story.append(Spacer(1, 8))
    
    # Q2(a) Incorrect Gamma formula
    story.append(Paragraph("<b>Q2(a) Answer:</b>", student_header_style))
    story.append(Paragraph("Evaluate ∫ sin⁶θ cos⁴θ dθ from 0 to π/2.<br/>Formula of beta gamma is Γ(p) Γ(q) / Γ(p+q).<br/>Here p = 6 and q = 4.<br/>So Γ(6) = 120 and Γ(4) = 24.<br/>Denominator is Γ(10) = 9! = 362880.<br/>Answer = 120 * 24 / 362880 = 1 / 126.<br/>Value of Γ(1/2) is equal to π.", student_handwriting_style))
    story.append(Spacer(1, 8))
    
    # Q4(b) Unattempted / Missing Steps
    story.append(Paragraph("<b>Q4(b) Answer:</b>", student_header_style))
    story.append(Paragraph("Cayley Hamilton theorm states matrix is zero.<br/>A = [ [2, -1, 1], [-1, 2, -1], [1, -1, 2] ].<br/>Eigen values are found by taking determinant = 0.<br/>I could not solve further equasion due to time limit.", student_handwriting_style))
    
    save_pdf_to_both("RGPV_M1_AnswerSheet_Student3_Priya_Singh_With_Errors.pdf", story)

# =========================================================================
# 6. GENERATE STUDENT 4: AMIT PATEL (BORDERLINE - ~35/70)
# =========================================================================
def generate_student_4_borderline():
    story = []
    story.append(Paragraph("RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL", title_style))
    story.append(Paragraph("<b>STUDENT HANDWRITTEN ANSWER BOOKLET</b>", subtitle_style))
    story.append(Spacer(1, 4))
    
    hdr = [
        [Paragraph("<b>Roll No:</b> 0103ME241021", meta_style), Paragraph("<b>Student:</b> Amit Patel", meta_style), Paragraph("<b>Enrollment:</b> 2024-RGPV-ME-0021", meta_style)],
        [Paragraph("<b>Exam:</b> B.Tech I Sem (M-1)", meta_style), Paragraph("<b>Subject:</b> Engineering Mathematics - I", meta_style), Paragraph("<b>Total Pages:</b> 2", meta_style)]
    ]
    t = Table(hdr, colWidths=[2.3*inch, 2.3*inch, 2.3*inch])
    t.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#d97706')),
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#fffbeb')),
        ('PADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t)
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#d97706'), spaceBefore=6, spaceAfter=8))
    
    # Q1(a) Euler Theorem with correct steps but arithmetic slip
    story.append(Paragraph("<b>Q1(a) Answer:</b>", student_header_style))
    story.append(Paragraph("Euler's Theorem: For homogeneous function z of degree n, x ∂z/∂x + y ∂z/∂y = n z.<br/>u = sin⁻¹ [ (x + y)/(√x + √y) ]  ==>  z = sin u = (x+y)/(√x+√y).<br/>z(tx, ty) = t(x+y)/t^(1/2)(√x+√y) = t^(1/2) z(x,y). Degree n = 1/2.<br/>Therefore x ∂z/∂x + y ∂z/∂y = (1/2) z.<br/>Since ∂z/∂x = cos u ∂u/∂x and ∂z/∂y = cos u ∂u/∂y:<br/>cos u [ x ∂u/∂x + y ∂u/∂y ] = (1/2) sin u<br/><b>x ∂u/∂x + y ∂u/∂y = (1/2) tan u.</b> Proved successfully.", student_handwriting_style))
    story.append(Spacer(1, 8))
    
    # Q3(b) Exact Differential Equation
    story.append(Paragraph("<b>Q3(b) Answer:</b>", student_header_style))
    story.append(Paragraph("Given ODE: (x² - 4xy - 2y²) dx + (y² - 4xy - 2x²) dy = 0.<br/>Here M = x² - 4xy - 2y², N = y² - 4xy - 2x².<br/>∂M/∂y = -4x - 4y.<br/>∂N/∂x = -4y - 4x = -4x - 4y.<br/>Since ∂M/∂y = ∂N/∂x, the given equation is Exact.<br/>Solution is: ∫ M dx (taking y as constant) + ∫ (terms of N free from x) dy = C.<br/>∫ (x² - 4xy - 2y²) dx = x³/3 - 2x²y - 2xy².<br/>Terms in N free from x = y².<br/>∫ y² dy = y³/3.<br/><b>Final Solution: x³/3 - 2x²y - 2xy² + y³/3 = C.</b>", student_handwriting_style))
    
    save_pdf_to_both("RGPV_M1_AnswerSheet_Student4_Amit_Patel_Borderline.pdf", story)

if __name__ == '__main__':
    generate_rgpv_m1_question_paper()
    generate_rgpv_m1_answer_key()
    generate_student_1_topper()
    generate_student_2_average()
    generate_student_3_with_errors()
    generate_student_4_borderline()
    print("ALL RGPV M-1 DATASET GENERATED SUCCESSFULLY!")
