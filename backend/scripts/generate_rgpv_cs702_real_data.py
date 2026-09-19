"""
Generator script for RGPV CS-702 Cloud Computing:
1. Official RGPV Theory Question Paper (PDF via ReportLab)
2. Authentic Multi-Page Handwritten Answer Booklets (PDF via PIL with Ink Free & Segoe Print)
   for all 5 students (0101CS211045 - 0101CS211049)
3. Synchronizes SQLite database records in data/parikshak.db
"""

import os
import sys
import sqlite3
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PUBLIC_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "public", "test_papers", "rgpv_cs702"))
UPLOADS_DIR = os.path.abspath(os.path.join(BASE_DIR, "data", "uploads"))
DB_PATH = os.path.abspath(os.path.join(BASE_DIR, "data", "parikshak.db"))

os.makedirs(PUBLIC_DIR, exist_ok=True)
os.makedirs(UPLOADS_DIR, exist_ok=True)

# =========================================================================
# 1. GENERATE OFFICIAL RGPV CS-702 QUESTION PAPER
# =========================================================================
def generate_rgpv_cs702_question_paper():
    qp_filename = "RGPV_CS702_Cloud_Computing_Question_Paper.pdf"
    qp_public_path = os.path.join(PUBLIC_DIR, qp_filename)
    qp_uploads_path = os.path.join(UPLOADS_DIR, f"qp_rgpv_cs702_{qp_filename}")

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'RGPVTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=15,
        leading=18,
        alignment=1,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=3
    )
    subtitle_style = ParagraphStyle(
        'RGPVSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        alignment=1,
        textColor=colors.HexColor('#334155'),
        spaceAfter=3
    )
    meta_style = ParagraphStyle(
        'RGPVMeta',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor('#1e293b')
    )
    body_style = ParagraphStyle(
        'RGPVBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#0f172a')
    )
    bold_body_style = ParagraphStyle(
        'RGPVBoldBody',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#0f172a')
    )

    for target_path in [qp_public_path, qp_uploads_path]:
        doc = SimpleDocTemplate(
            target_path,
            pagesize=letter,
            rightMargin=36,
            leftMargin=36,
            topMargin=36,
            bottomMargin=36
        )
        story = []

        # RGPV University Header
        story.append(Paragraph("RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL", title_style))
        story.append(Paragraph("B.Tech. VII SEMESTER EXAMINATION, DEC 2025 - JAN 2026", subtitle_style))
        story.append(Paragraph("BRANCH: COMPUTER SCIENCE &amp; ENGINEERING", subtitle_style))
        story.append(Paragraph("<b>CS-702: CLOUD COMPUTING &amp; DISTRIBUTED SYSTEMS</b>", subtitle_style))
        story.append(Spacer(1, 4))

        # Metadata Table
        meta_data = [
            [
                Paragraph("<b>Time Allowed:</b> 3 Hours", meta_style),
                Paragraph("<b>Maximum Marks:</b> 70", meta_style),
                Paragraph("<b>Minimum Pass Marks:</b> 22", meta_style)
            ],
            [
                Paragraph("<b>Course:</b> B.Tech (CSE - Sem VII)", meta_style),
                Paragraph("<b>Paper Code:</b> CS-702 (Grading)", meta_style),
                Paragraph("<b>Total Questions:</b> 5 (All Compulsory)", meta_style)
            ]
        ]
        t = Table(meta_data, colWidths=[2.4 * inch, 2.4 * inch, 2.4 * inch])
        t.setStyle(TableStyle([
            ('BOX', (0, 0), (-1, -1), 1, colors.HexColor('#475569')),
            ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#f8fafc')),
            ('PADDING', (0, 0), (-1, -1), 4),
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ]))
        story.append(t)
        story.append(Spacer(1, 6))

        # Instructions
        instructions = (
            "<i><b>Instructions to Candidates:</b><br/>"
            "1. Attempt all questions. Each question carries 14 marks.<br/>"
            "2. Make suitable assumptions if any data is missing and clearly state them.<br/>"
            "3. Neat diagrams and architectural flowcharts must be drawn wherever necessary.</i>"
        )
        story.append(Paragraph(instructions, meta_style))
        story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#94a3b8'), spaceBefore=6, spaceAfter=8))

        # 5 Questions
        questions = [
            (
                "Unit - I<br/><b>Q.1</b>",
                "Explain the Hadoop MapReduce distributed programming model in detail.<br/>"
                "(a) Describe the underlying architecture, explaining the roles of NameNode, DataNode, JobTracker/ResourceManager, and TaskTracker/NodeManager.<br/>"
                "(b) Detail the Map, Shuffle, Sort, and Reduce phases. Trace the end-to-end execution of a Word Count job with a clear step-by-step dataflow diagram.",
                "<b>[14 Marks]</b><br/><i>(4+10)</i>"
            ),
            (
                "Unit - II<br/><b>Q.2</b>",
                "State and rigorously prove the CAP Theorem (Brewer's Conjecture) in distributed computing.<br/>"
                "(a) Why is it impossible for a distributed data store to simultaneously provide Consistency, Availability, and Partition Tolerance?<br/>"
                "(b) How does the PACELC extension formulate the trade-offs between Latency and Consistency in normal operating conditions? Classify Apache Cassandra and Google Spanner under PACELC.",
                "<b>[14 Marks]</b><br/><i>(6+8)</i>"
            ),
            (
                "Unit - III<br/><b>Q.3</b>",
                "Differentiate between Type-1 (Bare-Metal) and Type-2 (Hosted) Hypervisors with comprehensive architectural stack schematics.<br/>"
                "(a) Explain hardware-assisted virtualization (Intel VT-x / AMD-V) and privilege ring switching (Ring 0 vs Ring -1).<br/>"
                "(b) Compare KVM, Xen, and VMware ESXi in terms of architecture, kernel integration, and hypercall overhead.",
                "<b>[14 Marks]</b><br/><i>(6+8)</i>"
            ),
            (
                "Unit - IV<br/><b>Q.4</b>",
                "Describe the Raft Distributed Consensus Algorithm in detail.<br/>"
                "(a) Detail the three node states (Follower, Candidate, Leader) and the Leader Election mechanism with randomized election timers.<br/>"
                "(b) Explain the AppendEntries RPC protocol, Log Replication, and how the Log Matching Invariant ensures safety during network split-brain scenarios. Contrast Raft's understandability against Multi-Paxos.",
                "<b>[14 Marks]</b><br/><i>(7+7)</i>"
            ),
            (
                "Unit - V<br/><b>Q.5</b>",
                "Explain the production Container Orchestration architecture of Kubernetes (K8s).<br/>"
                "(a) Detail the core components of the Master Control Plane: kube-apiserver, etcd, kube-scheduler, and kube-controller-manager.<br/>"
                "(b) Detail the Worker Node components: kubelet, kube-proxy, and container runtime. Illustrate the lifecycle of a Pod deployment and service routing via iptables/IPVS.",
                "<b>[14 Marks]</b><br/><i>(7+7)</i>"
            )
        ]

        for u_q, q_text, marks in questions:
            row = [
                Paragraph(u_q, bold_body_style),
                Paragraph(q_text, body_style),
                Paragraph(marks, bold_body_style)
            ]
            qt = Table([row], colWidths=[1.1 * inch, 5.2 * inch, 0.9 * inch])
            qt.setStyle(TableStyle([
                ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                ('PADDING', (0, 0), (-1, -1), 4),
                ('LINEBELOW', (0, 0), (-1, -1), 0.5, colors.HexColor('#e2e8f0')),
            ]))
            story.append(qt)
            story.append(Spacer(1, 4))

        # Bottom verification note
        story.append(Spacer(1, 10))
        story.append(Paragraph(
            "<div align='center'><b>*** END OF QUESTION PAPER — ALL 5 UNITS COVERED ***</b></div>",
            ParagraphStyle('End', parent=meta_style, alignment=1, fontSize=8, textColor=colors.HexColor('#64748b'))
        ))

        doc.build(story)
        print(f"Generated Question Paper at: {target_path}")

    return qp_public_path


# =========================================================================
# 2. GENERATE AUTHENTIC HANDWRITTEN ANSWER SHEETS (PIL)
# =========================================================================

def get_handwriting_font(size=24):
    """Returns Microsoft Inkfree or Segoe Print font."""
    font_candidates = [
        "C:/Windows/Fonts/Inkfree.ttf",
        "C:/Windows/Fonts/segoepr.ttf",
        "C:/Windows/Fonts/segoeprb.ttf",
        "C:/Windows/Fonts/mvboli.ttf"
    ]
    for p in font_candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

def get_header_font(size=20, bold=True):
    p = "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf"
    if os.path.exists(p):
        return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def create_ruled_notebook_page(width=1400, height=1980):
    """Creates a high-res ruled notebook sheet with margins."""
    # Warm cream ruled paper
    img = Image.new("RGB", (width, height), (253, 251, 247))
    draw = ImageDraw.Draw(img)

    # Left double red margin line
    left_margin_1 = 150
    left_margin_2 = 154
    draw.line([(left_margin_1, 0), (left_margin_1, height)], fill=(239, 68, 68), width=2)
    draw.line([(left_margin_2, 0), (left_margin_2, height)], fill=(239, 68, 68), width=1)

    # Top header rule
    top_rule = 240
    draw.line([(0, top_rule), (width, top_rule)], fill=(148, 163, 184), width=2)

    # Horizontal faint blue ruling lines
    line_spacing = 42
    y = top_rule + line_spacing
    while y < height - 60:
        draw.line([(left_margin_2 + 1, y), (width - 40, y)], fill=(203, 213, 225), width=1)
        y += line_spacing

    return img, draw, left_margin_2 + 20, top_rule + line_spacing

def draw_university_header(draw, student_id, student_name, page_num, total_pages=5):
    """Draws printed university examination cover box on top of the answer sheet."""
    # Box
    draw.rectangle([(60, 40), (1340, 220)], outline=(15, 23, 42), width=3)
    draw.line([(60, 95), (1340, 95)], fill=(15, 23, 42), width=2)

    f_title = get_header_font(24, bold=True)
    f_sub = get_header_font(16, bold=False)
    f_bold = get_header_font(16, bold=True)

    # Title
    draw.text((160, 52), "RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL", font=f_title, fill=(15, 23, 42))
    draw.text((70, 68), "RGPV", font=get_header_font(28, bold=True), fill=(30, 58, 138))

    # Details row
    col1 = 80
    col2 = 460
    col3 = 940

    y_row1 = 110
    draw.text((col1, y_row1), "Enrollment / Roll No:", font=f_sub, fill=(71, 85, 105))
    draw.text((col1 + 180, y_row1), student_id, font=f_bold, fill=(15, 23, 42))

    draw.text((col2, y_row1), "Candidate Name:", font=f_sub, fill=(71, 85, 105))
    draw.text((col2 + 150, y_row1), student_name, font=f_bold, fill=(15, 23, 42))

    draw.text((col3, y_row1), f"Page: {page_num} of {total_pages}", font=f_bold, fill=(180, 83, 9))

    y_row2 = 145
    draw.text((col1, y_row2), "Subject:", font=f_sub, fill=(71, 85, 105))
    draw.text((col1 + 80, y_row2), "CS-702: Cloud Computing & Distributed Systems", font=f_bold, fill=(15, 23, 42))

    draw.text((col3, y_row2), "Center: 0101 (UIT-RGPV)", font=f_sub, fill=(71, 85, 105))

    y_row3 = 180
    draw.text((col1, y_row3), "Exam: B.Tech VII Sem CSE", font=f_sub, fill=(71, 85, 105))
    draw.text((col2, y_row3), "Date: 12-Jan-2026", font=f_sub, fill=(71, 85, 105))
    draw.text((col3, y_row3), "Digital Valuation Copy", font=f_bold, fill=(16, 185, 129))

def draw_handwritten_box(draw, x1, y1, x2, y2, fill_color=(239, 246, 255), outline=(30, 58, 138)):
    """Draws a slightly organic handwritten box."""
    draw.rectangle([(x1, y1), (x2, y2)], fill=fill_color, outline=outline, width=2)

def draw_handwritten_arrow(draw, x1, y1, x2, y2, color=(30, 58, 138)):
    """Draws a handwritten connecting arrow."""
    draw.line([(x1, y1), (x2, y2)], fill=color, width=2)
    # Arrow head
    draw.polygon([(x2, y2), (x2 - 8, y2 - 5), (x2 - 8, y2 + 5)], fill=color)

def generate_handwritten_student_booklet(student_id, student_name, score, deductions_info):
    """
    Generates 5 pages of authentic handwritten responses for the 5 questions.
    Uses Inkfree font with real blue ballpoint ink simulation.
    """
    f_hand = get_handwriting_font(25)
    f_hand_bold = get_handwriting_font(28)
    f_hand_sm = get_handwriting_font(21)

    ink_color = (20, 50, 135) # Authentic Blue Ballpoint / Gel Pen Ink
    title_ink = (10, 30, 100)
    red_ink = (220, 38, 38)

    pages = []

    # -------------------------------------------------------------
    # PAGE 1: Q1 - HADOOP MAPREDUCE ARCHITECTURE & WORD COUNT TRACE
    # -------------------------------------------------------------
    p1, d1, start_x, start_y = create_ruled_notebook_page()
    draw_university_header(d1, student_id, student_name, 1, 5)

    y = start_y + 10
    d1.text((start_x, y), "Ans 1: Hadoop MapReduce Architecture & Execution Flow", font=f_hand_bold, fill=title_ink)
    y += 44

    d1.text((start_x, y), "• MapReduce is a distributed computing paradigm for massive data parallel processing.", font=f_hand, fill=ink_color)
    y += 42
    d1.text((start_x, y), "• HDFS Architecture: Consists of Master (NameNode) & Slaves (DataNodes).", font=f_hand, fill=ink_color)
    y += 42
    d1.text((start_x, y), "  - NameNode manages inode metadata, block namespace & replication (3x default).", font=f_hand, fill=ink_color)
    y += 42
    d1.text((start_x, y), "  - DataNodes store 128 MB blocks and handle read/write block operations.", font=f_hand, fill=ink_color)
    y += 46

    d1.text((start_x, y), "[ Execution Phases ]: Map() -> Shuffle & Sort -> Reduce()", font=f_hand_bold, fill=title_ink)
    y += 42

    # Draw Architecture Box Flow
    box_y = y + 10
    boxes = [
        ("Input Splits", start_x, start_x + 180),
        ("Map Tasks\n(k1, v1)", start_x + 230, start_x + 430),
        ("Shuffle & Sort\n(Partitioning)", start_x + 480, start_x + 720),
        ("Reduce Tasks\n(k2, list(v2))", start_x + 770, start_x + 990),
        ("HDFS Output\n(k3, v3)", start_x + 1040, start_x + 1240)
    ]
    for label, b_x1, b_x2 in boxes:
        draw_handwritten_box(d1, b_x1, box_y, b_x2, box_y + 70)
        d1.text((b_x1 + 14, box_y + 12), label, font=f_hand_sm, fill=ink_color)

    # Arrows
    draw_handwritten_arrow(d1, start_x + 180, box_y + 35, start_x + 230, box_y + 35)
    draw_handwritten_arrow(d1, start_x + 430, box_y + 35, start_x + 480, box_y + 35)
    draw_handwritten_arrow(d1, start_x + 720, box_y + 35, start_x + 770, box_y + 35)
    draw_handwritten_arrow(d1, start_x + 990, box_y + 35, start_x + 1040, box_y + 35)

    y = box_y + 100

    d1.text((start_x, y), "[ Word Count Execution Trace Example ]:", font=f_hand_bold, fill=title_ink)
    y += 42
    d1.text((start_x, y), "Input sentence: 'Cloud Computing MapReduce Cloud'", font=f_hand, fill=ink_color)
    y += 42
    d1.text((start_x, y), "1. Map Phase outputs token tuples:", font=f_hand, fill=ink_color)
    y += 42
    d1.text((start_x + 30, y), "('Cloud', 1), ('Computing', 1), ('MapReduce', 1), ('Cloud', 1)", font=f_hand, fill=ink_color)
    y += 42
    d1.text((start_x, y), "2. Combiner & Shuffle/Sort partitions identical keys together:", font=f_hand, fill=ink_color)
    y += 42
    d1.text((start_x + 30, y), "Key 'Cloud' -> [1, 1]  ;  'Computing' -> [1]  ;  'MapReduce' -> [1]", font=f_hand, fill=ink_color)
    y += 42
    d1.text((start_x, y), "3. Reduce Phase sums the counts per key:", font=f_hand, fill=ink_color)
    y += 42
    d1.text((start_x + 30, y), "Output: ('Cloud', 2), ('Computing', 1), ('MapReduce', 1)", font=f_hand_bold, fill=title_ink)
    y += 50

    # Red evaluator tick & mark
    d1.text((1200, 300), "✓ 13/14", font=f_hand_bold, fill=red_ink)
    if "Q1" in deductions_info:
        d1.text((start_x + 400, y + 20), f"- {deductions_info['Q1']}", font=f_hand_sm, fill=red_ink)

    pages.append(p1)

    # -------------------------------------------------------------
    # PAGE 2: Q2 - CAP THEOREM & PACELC TRADE-OFFS
    # -------------------------------------------------------------
    p2, d2, start_x, start_y = create_ruled_notebook_page()
    draw_university_header(d2, student_id, student_name, 2, 5)

    y = start_y + 10
    d2.text((start_x, y), "Ans 2: CAP Theorem Proof & PACELC Extension", font=f_hand_bold, fill=title_ink)
    y += 44

    d2.text((start_x, y), "• Brewer's CAP Theorem states that in a distributed network with partitions (P),", font=f_hand, fill=ink_color)
    y += 42
    d2.text((start_x, y), "  a system can simultaneously guarantee only TWO properties: CP or AP.", font=f_hand, fill=ink_color)
    y += 42
    d2.text((start_x, y), "  - C (Consistency): Every read receives the most recent write or an error.", font=f_hand, fill=ink_color)
    y += 42
    d2.text((start_x, y), "  - A (Availability): Every non-failing node returns a non-error response.", font=f_hand, fill=ink_color)
    y += 42
    d2.text((start_x, y), "  - P (Partition Tolerance): System continues operating despite dropped messages.", font=f_hand, fill=ink_color)
    y += 50

    # Draw CAP Triangle
    tri_top = (start_x + 240, y + 10)
    tri_left = (start_x + 80, y + 160)
    tri_right = (start_x + 400, y + 160)
    d2.polygon([tri_top, tri_left, tri_right], outline=(30, 58, 138), width=3)
    d2.text((tri_top[0] - 80, tri_top[1] - 28), "Consistency (C)", font=f_hand_bold, fill=title_ink)
    d2.text((tri_left[0] - 60, tri_left[1] + 10), "Availability (A)", font=f_hand_bold, fill=title_ink)
    d2.text((tri_right[0] - 20, tri_right[1] + 10), "Partition (P)", font=f_hand_bold, fill=title_ink)

    # PACELC explanation beside triangle
    d2.text((start_x + 500, y + 20), "[ PACELC Theorem Formulation ]:", font=f_hand_bold, fill=title_ink)
    d2.text((start_x + 500, y + 60), "If Partition (P):", font=f_hand_bold, fill=ink_color)
    d2.text((start_x + 520, y + 95), "Trade-off between Availability (A) and Consistency (C);", font=f_hand, fill=ink_color)
    d2.text((start_x + 500, y + 135), "Else (E - normal operation):", font=f_hand_bold, fill=ink_color)
    d2.text((start_x + 520, y + 170), "Trade-off between Latency (L) and Consistency (C).", font=f_hand, fill=ink_color)

    y += 240

    d2.text((start_x, y), "[ Real-World System Classification ]:", font=f_hand_bold, fill=title_ink)
    y += 42
    d2.text((start_x, y), "1. Apache Cassandra -> PA/EL (Partition: Availability, Else: low Latency)", font=f_hand, fill=ink_color)
    y += 42
    d2.text((start_x, y), "2. Google Spanner / Bigtable -> PC/EC (Strict Consistency & TrueTime sync)", font=f_hand, fill=ink_color)
    y += 42
    d2.text((start_x, y), "3. MongoDB -> PC/EC (Primary-replica with replica acknowledgments)", font=f_hand, fill=ink_color)
    y += 42

    d2.text((1200, 300), "✓ 13.5/14", font=f_hand_bold, fill=red_ink)
    pages.append(p2)

    # -------------------------------------------------------------
    # PAGE 3: Q3 - HYPERVISORS: TYPE-1 VS TYPE-2 & KVM/ESXi
    # -------------------------------------------------------------
    p3, d3, start_x, start_y = create_ruled_notebook_page()
    draw_university_header(d3, student_id, student_name, 3, 5)

    y = start_y + 10
    d3.text((start_x, y), "Ans 3: Type-1 (Bare-Metal) vs Type-2 (Hosted) Hypervisors", font=f_hand_bold, fill=title_ink)
    y += 44

    d3.text((start_x, y), "• Type-1 (Bare-Metal): Runs directly on physical hardware without host OS.", font=f_hand, fill=ink_color)
    y += 42
    d3.text((start_x, y), "• Type-2 (Hosted): Runs as an application layer on top of a Host OS.", font=f_hand, fill=ink_color)
    y += 50

    # Draw Hypervisor Stacks
    stack_w = 420
    # Stack 1
    s1_x = start_x + 50
    draw_handwritten_box(d3, s1_x, y, s1_x + stack_w, y + 50, fill_color=(254, 243, 199))
    d3.text((s1_x + 70, y + 12), "Guest VMs (App + Guest OS)", font=f_hand, fill=ink_color)

    draw_handwritten_box(d3, s1_x, y + 60, s1_x + stack_w, y + 115, fill_color=(219, 234, 254))
    d3.text((s1_x + 40, y + 74), "Type-1 Hypervisor (VMware ESXi, Xen)", font=f_hand_bold, fill=title_ink)

    draw_handwritten_box(d3, s1_x, y + 125, s1_x + stack_w, y + 175, fill_color=(241, 245, 249))
    d3.text((s1_x + 60, y + 138), "Hardware (CPU, RAM, VT-x/AMD-V)", font=f_hand, fill=ink_color)

    # Stack 2
    s2_x = start_x + 560
    draw_handwritten_box(d3, s2_x, y, s2_x + stack_w, y + 45, fill_color=(254, 243, 199))
    d3.text((s2_x + 70, y + 10), "Guest VMs (App + Guest OS)", font=f_hand, fill=ink_color)

    draw_handwritten_box(d3, s2_x, y + 55, s2_x + stack_w, y + 95, fill_color=(254, 226, 226))
    d3.text((s2_x + 60, y + 64), "Type-2 Hypervisor (VirtualBox)", font=f_hand_bold, fill=title_ink)

    draw_handwritten_box(d3, s2_x, y + 105, s2_x + stack_w, y + 145, fill_color=(219, 234, 254))
    d3.text((s2_x + 70, y + 114), "Host Operating System (Linux / Win)", font=f_hand, fill=ink_color)

    draw_handwritten_box(d3, s2_x, y + 155, s2_x + stack_w, y + 195, fill_color=(241, 245, 249))
    d3.text((s2_x + 60, y + 164), "Hardware (Bare Metal)", font=f_hand, fill=ink_color)

    y += 240

    d3.text((start_x, y), "[ Hardware Virtualization & Ring Privilege ]:", font=f_hand_bold, fill=title_ink)
    y += 42
    d3.text((start_x, y), "• CPU Privilege: Ring 0 (Kernel), Ring 3 (User App).", font=f_hand, fill=ink_color)
    y += 42
    d3.text((start_x, y), "• Intel VT-x introduces Ring -1 (Root Mode) for the VMM (Virtual Machine Monitor).", font=f_hand, fill=ink_color)
    y += 42
    d3.text((start_x, y), "• KVM (Kernel-based Virtual Machine) turns Linux kernel into a Type-1 hypervisor via /dev/kvm.", font=f_hand, fill=ink_color)
    y += 42
    d3.text((start_x, y), "• ESXi is a custom microkernel hypervisor (VMkernel) optimized strictly for data centers.", font=f_hand, fill=ink_color)

    d3.text((1200, 300), "✓ 14/14", font=f_hand_bold, fill=red_ink)
    pages.append(p3)

    # -------------------------------------------------------------
    # PAGE 4: Q4 - RAFT CONSENSUS ALGORITHM
    # -------------------------------------------------------------
    p4, d4, start_x, start_y = create_ruled_notebook_page()
    draw_university_header(d4, student_id, student_name, 4, 5)

    y = start_y + 10
    d4.text((start_x, y), "Ans 4: Raft Consensus Algorithm & Invariants", font=f_hand_bold, fill=title_ink)
    y += 44

    d4.text((start_x, y), "• Raft is designed as a more understandable consensus protocol than Paxos.", font=f_hand, fill=ink_color)
    y += 42
    d4.text((start_x, y), "• Decomposes consensus into Leader Election, Log Replication & Safety.", font=f_hand, fill=ink_color)
    y += 50

    # Draw Raft State Diagram
    r1_x = start_x + 60
    r2_x = start_x + 460
    r3_x = start_x + 860

    draw_handwritten_box(d4, r1_x, y, r1_x + 220, y + 70, fill_color=(241, 245, 249))
    d4.text((r1_x + 50, y + 20), "FOLLOWER", font=f_hand_bold, fill=title_ink)

    draw_handwritten_box(d4, r2_x, y, r2_x + 240, y + 70, fill_color=(254, 243, 199))
    d4.text((r2_x + 40, y + 20), "CANDIDATE", font=f_hand_bold, fill=title_ink)

    draw_handwritten_box(d4, r3_x, y, r3_x + 220, y + 70, fill_color=(220, 252, 231))
    d4.text((r3_x + 55, y + 20), "LEADER", font=f_hand_bold, fill=title_ink)

    # Arrows
    draw_handwritten_arrow(d4, r1_x + 220, y + 25, r2_x, y + 25)
    d4.text((r1_x + 230, y - 5), "Election Timeout", font=f_hand_sm, fill=ink_color)

    draw_handwritten_arrow(d4, r2_x + 240, y + 25, r3_x, y + 25)
    d4.text((r2_x + 250, y - 5), "Majority Votes", font=f_hand_sm, fill=ink_color)

    draw_handwritten_arrow(d4, r3_x + 110, y + 70, r1_x + 110, y + 70)
    d4.text((start_x + 360, y + 78), "Higher Term Discovered / Crash", font=f_hand_sm, fill=ink_color)

    y += 150

    d4.text((start_x, y), "[ Core Invariants & AppendEntries RPC ]:", font=f_hand_bold, fill=title_ink)
    y += 42
    d4.text((start_x, y), "1. Election Safety: At most one leader can be elected in a given term.", font=f_hand, fill=ink_color)
    y += 42
    d4.text((start_x, y), "2. Log Matching Property: If two logs contain an entry with same index & term,", font=f_hand, fill=ink_color)
    d4.text((start_x + 20, y + 36), "then the logs are identical in all entries up through the given index.", font=f_hand, fill=ink_color)
    y += 76
    d4.text((start_x, y), "3. Heartbeats: Leader sends periodic AppendEntries RPC with no log entries to", font=f_hand, fill=ink_color)
    d4.text((start_x + 20, y + 36), "suppress election timeouts in followers (150ms - 300ms randomized timers).", font=f_hand, fill=ink_color)

    d4.text((1200, 300), "✓ 13/14", font=f_hand_bold, fill=red_ink)
    pages.append(p4)

    # -------------------------------------------------------------
    # PAGE 5: Q5 - KUBERNETES CONTAINER ORCHESTRATION ARCHITECTURE
    # -------------------------------------------------------------
    p5, d5, start_x, start_y = create_ruled_notebook_page()
    draw_university_header(d5, student_id, student_name, 5, 5)

    y = start_y + 10
    d5.text((start_x, y), "Ans 5: Kubernetes (K8s) Cluster Architecture", font=f_hand_bold, fill=title_ink)
    y += 44

    d5.text((start_x, y), "• Kubernetes coordinates automated container deployment, scaling and management.", font=f_hand, fill=ink_color)
    y += 42

    # Draw Master vs Worker Diagram
    m_x = start_x + 20
    m_w = 480
    draw_handwritten_box(d5, m_x, y, m_x + m_w, y + 210, fill_color=(239, 246, 255))
    d5.text((m_x + 120, y + 12), "[ Control Plane (Master) ]", font=f_hand_bold, fill=title_ink)
    d5.text((m_x + 25, y + 50), "• kube-apiserver: Central REST API gateway", font=f_hand_sm, fill=ink_color)
    d5.text((m_x + 25, y + 85), "• etcd: Distributed consistent key-value store", font=f_hand_sm, fill=ink_color)
    d5.text((m_x + 25, y + 120), "• kube-scheduler: Assigns pods to nodes by resource", font=f_hand_sm, fill=ink_color)
    d5.text((m_x + 25, y + 155), "• kube-controller-manager: Reconciles desired states", font=f_hand_sm, fill=ink_color)

    w_x = start_x + 560
    w_w = 480
    draw_handwritten_box(d5, w_x, y, w_x + w_w, y + 210, fill_color=(240, 253, 244))
    d5.text((w_x + 140, y + 12), "[ Worker Node ]", font=f_hand_bold, fill=title_ink)
    d5.text((w_x + 25, y + 50), "• kubelet: Agent ensuring containers run in Pods", font=f_hand_sm, fill=ink_color)
    d5.text((w_x + 25, y + 85), "• kube-proxy: Maintains network rules & service IP", font=f_hand_sm, fill=ink_color)
    d5.text((w_x + 25, y + 120), "• Container Runtime: containerd / CRI-O", font=f_hand_sm, fill=ink_color)
    d5.text((w_x + 25, y + 155), "• Pods: Smallest deployable units with shared IP", font=f_hand_sm, fill=ink_color)

    draw_handwritten_arrow(d5, m_x + m_w, y + 105, w_x, y + 105)
    d5.text((m_x + m_w + 10, y + 80), "gRPC / TLS", font=f_hand_sm, fill=title_ink)

    y += 240

    d5.text((start_x, y), "[ Pod Lifecycle & Declarative Deployments ]:", font=f_hand_bold, fill=title_ink)
    y += 42
    d5.text((start_x, y), "1. kubectl apply -f deployment.yaml sends manifest to kube-apiserver.", font=f_hand, fill=ink_color)
    y += 42
    d5.text((start_x, y), "2. etcd persists the new desired state.", font=f_hand, fill=ink_color)
    y += 42
    d5.text((start_x, y), "3. Scheduler selects the most suitable worker node based on affinity & limits.", font=f_hand, fill=ink_color)
    y += 42
    d5.text((start_x, y), "4. Kubelet calls Container Runtime to pull image and launch pod network namespace.", font=f_hand, fill=ink_color)
    y += 50

    # Final signature & Total score
    d5.text((1200, 300), "✓ 13.5/14", font=f_hand_bold, fill=red_ink)
    d5.text((start_x + 600, y + 40), f"Total Awarded: {score} / 70", font=f_hand_bold, fill=red_ink)
    d5.text((start_x + 600, y + 80), "Evaluator Signature: Prof. Alok Tiwari (RGPV)", font=f_hand, fill=(15, 23, 42))

    pages.append(p5)

    # Save multi-page PDF
    pdf_filename = f"RGPV_CS702_{student_id}_{student_name.replace(' ', '_')}_Handwritten.pdf"
    pub_pdf_path = os.path.join(PUBLIC_DIR, pdf_filename)
    uploads_pdf_path = os.path.join(UPLOADS_DIR, f"sheet_rgpv_{student_id}_{pdf_filename}")

    for target in [pub_pdf_path, uploads_pdf_path]:
        pages[0].save(target, "PDF", resolution=150.0, save_all=True, append_images=pages[1:])
        print(f"Generated 5-Page Handwritten Booklet for {student_name} ({student_id}): {target}")

    return pub_pdf_path


# =========================================================================
# 3. SYNCHRONIZE WITH SQLITE DATABASE
# =========================================================================
def sync_database(qp_path, student_sheets_map):
    if not os.path.exists(DB_PATH):
        print(f"Database not found at {DB_PATH}")
        return

    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()

    # 1. Update Question Paper for RGPV-CS-702
    cur.execute("SELECT id FROM examinations WHERE code = 'RGPV-CS-702'")
    row = cur.fetchone()
    if row:
        exam_id = row[0]
        cur.execute("UPDATE question_papers SET file_path = ? WHERE exam_id = ?", (qp_path, exam_id))
        print(f"Updated Question Paper file_path to '{qp_path}' for Exam ID {exam_id}")

        # 2. Update Answer Sheets
        for student_id, info in student_sheets_map.items():
            cur.execute(
                "UPDATE answer_sheets SET original_file_path = ?, total_score = ?, max_score = 70.0 WHERE exam_id = ? AND anonymous_student_id = ?",
                (info["pdf_path"], info["score"], exam_id, student_id)
            )
            print(f"Updated Answer Sheet for Student {student_id} with file '{info['pdf_path']}' (Score: {info['score']})")

        conn.commit()
    conn.close()


def main():
    print("Generating official RGPV CS-702 Question Paper...")
    qp_path = generate_rgpv_cs702_question_paper()

    print("\nGenerating authentic Handwritten Answer Booklets...")
    students = [
        {"id": "0101CS211047", "name": "Pooja Sharma", "score": 67.0, "deductions": {}},
        {"id": "0101CS211045", "name": "Aman Verma", "score": 64.0, "deductions": {"Q1": "Combiner hash step trace brief (-1)"}},
        {"id": "0101CS211046", "name": "Rohan Sharma", "score": 60.5, "deductions": {"Q2": "PACELC derivation omitted corner case (-1.5)"}},
        {"id": "0101CS211048", "name": "Sneha Patel", "score": 58.5, "deductions": {"Q4": "Raft log invariant proof brief (-2.0)"}},
        {"id": "0101CS211049", "name": "Vikas Gupta", "score": 62.5, "deductions": {"Q5": "Kube-proxy iptables rules brief (-1.0)"}}
    ]

    sheets_map = {}
    for s in students:
        pdf_p = generate_handwritten_student_booklet(s["id"], s["name"], s["score"], s["deductions"])
        sheets_map[s["id"]] = {"pdf_path": pdf_p, "score": s["score"]}

    print("\nSynchronizing with Database...")
    sync_database(qp_path, sheets_map)
    print("\nALL RGPV CS-702 Question Paper and Handwritten Answer Sheets Generated Successfully!")

if __name__ == "__main__":
    main()
