import sqlite3
import os
import json

def seed_sqlite_rgpv():
    db_path = os.path.join(os.getcwd(), "backend", "data", "parikshak.db")
    conn = sqlite3.connect(db_path)
    cur = conn.cursor()

    # Clean old RGPV exam if exists
    cur.execute("SELECT id FROM examinations WHERE code = ?", ("RGPV-BT102-2026",))
    existing = cur.fetchall()
    for row in existing:
        ex_id = row[0]
        # Clean evaluations & anomalies
        cur.execute("""
            DELETE FROM evaluation_evidence WHERE evaluation_id IN (
                SELECT id FROM evaluations WHERE answer_sheet_id IN (
                    SELECT id FROM answer_sheets WHERE exam_id = ?
                )
            )
        """, (ex_id,))
        cur.execute("DELETE FROM evaluations WHERE answer_sheet_id IN (SELECT id FROM answer_sheets WHERE exam_id = ?)", (ex_id,))
        cur.execute("DELETE FROM anomalies WHERE exam_id = ?", (ex_id,))
        cur.execute("DELETE FROM answer_pages WHERE answer_sheet_id IN (SELECT id FROM answer_sheets WHERE exam_id = ?)", (ex_id,))
        cur.execute("DELETE FROM answer_sheets WHERE exam_id = ?", (ex_id,))
        cur.execute("""
            DELETE FROM rubrics WHERE question_id IN (
                SELECT q.id FROM questions q JOIN question_papers qp ON q.paper_id = qp.id WHERE qp.exam_id = ?
            )
        """, (ex_id,))
        cur.execute("""
            DELETE FROM questions WHERE paper_id IN (
                SELECT id FROM question_papers WHERE exam_id = ?
            )
        """, (ex_id,))
        cur.execute("DELETE FROM question_papers WHERE exam_id = ?", (ex_id,))
        cur.execute("DELETE FROM examinations WHERE id = ?", (ex_id,))

    # 1. Insert Examination
    cur.execute("""
        INSERT INTO examinations (
            code, title, subject, total_sheets, evaluated_count, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    """, (
        "RGPV-BT102-2026",
        "RGPV B.Tech I Sem Engineering Mathematics - I (M-1)",
        "Mathematics",
        4,
        0,
        "IN_PROGRESS"
    ))
    exam_id = cur.lastrowid

    # 2. Insert Question Paper
    cur.execute("""
        INSERT INTO question_papers (
            exam_id, title, total_questions, total_marks, 
            file_path, created_at
        ) VALUES (?, ?, ?, ?, ?, datetime('now'))
    """, (
        exam_id,
        "RGPV B.Tech Engineering Mathematics - I (BT-102)",
        4,
        28.0,
        os.path.join(os.getcwd(), "public", "test_papers", "RGPV_M1_Engineering_Mathematics_I_Question_Paper.pdf")
    ))
    qp_id = cur.lastrowid

    # 3. Insert Questions & Rubrics
    questions_data = [
        ("Q1(a)", "State Euler's Theorem on Homogeneous functions. If u = sin⁻¹[(x² + y²) / (x + y)], prove that x(∂u/∂x) + y(∂u/∂y) = tan u.", 7.0, 1, ["Euler", "Homogeneous", "Degree", "tan u", "sin u", "Partial Derivative", "z = sin u"]),
        ("Q1(b)", "Expand f(x) = eˣ cos x using Maclaurin's Expansion theorem up to terms of fourth degree (x⁴).", 7.0, 2, ["Maclaurin", "Expansion", "Derivative", "e^x", "cos x", "1 + x - x^3/3 - x^4/6"]),
        ("Q2(a)", "Evaluate the definite integral ∫₀^(π/2) sin⁶θ cos⁴θ dθ using Beta and Gamma functions.", 7.0, 3, ["Beta", "Gamma", "Integral", "3π/512", "Formula", "B(m,n)"]),
        ("Q2(b)", "State Cayley-Hamilton Theorem. Verify it for matrix A = [ [2, -1], [1, 3] ], and hence compute A⁻¹.", 7.0, 4, ["Cayley-Hamilton", "Characteristic", "Eigenvalues", "Matrix", "Inverse", "A^2 - 5A + 7I = 0"])
    ]

    for q_num, q_text, max_m, ord_idx, kw in questions_data:
        cur.execute("""
            INSERT INTO questions (paper_id, question_number, question_text, max_marks, order_index)
            VALUES (?, ?, ?, ?, ?)
        """, (qp_id, q_num, q_text, max_m, ord_idx))
        q_id = cur.lastrowid

        rubric_criteria = [
            {"criterion_name": "Mathematical Statement & Definition", "max_marks": 2.0, "description": f"Correct mathematical definition and rule identification for {q_num}"},
            {"criterion_name": "Intermediate Step-by-Step Derivation", "max_marks": 3.0, "description": "Correct algebraic, differential, or matrix steps"},
            {"criterion_name": "Final Accuracy & Simplification", "max_marks": 2.0, "description": "Accurate final boxed answer or proof conclusion"}
        ]
        
        rules = {
            "keywords": kw,
            "required_steps": [f"Step {i+1} for {q_num}" for i in range(3)],
            "model_answer_text": f"Standard RGPV M-1 Solution for {q_num} with exact formula and derivation."
        }

        cur.execute("""
            INSERT INTO rubrics (question_id, criteria_json, sympy_rules, created_at)
            VALUES (?, ?, ?, datetime('now'))
        """, (q_id, json.dumps(rubric_criteria), json.dumps(rules)))

    # 4. Insert 4 Handwritten Student Answer Sheets
    sheets_data = [
        ("0103CS241014", "RGPV_M1_AnswerSheet_Student1_Aarav_Sharma_Topper.pdf", "QUEUED"),
        ("0103EX241088", "RGPV_M1_AnswerSheet_Student2_Rohan_Verma_Average.pdf", "QUEUED"),
        ("0103IT241055", "RGPV_M1_AnswerSheet_Student3_Priya_Singh_With_Errors.pdf", "QUEUED"),
        ("0103ME241021", "RGPV_M1_AnswerSheet_Student4_Amit_Patel_Borderline.pdf", "QUEUED")
    ]

    for roll, fname, st in sheets_data:
        fpath = os.path.join(os.getcwd(), "public", "test_papers", fname)
        cur.execute("""
            INSERT INTO answer_sheets (exam_id, anonymous_student_id, original_file_path, total_score, max_score, status, overall_confidence, created_at)
            VALUES (?, ?, ?, 0.0, 28.0, ?, 0.0, datetime('now'))
        """, (exam_id, roll, fpath, st))

    conn.commit()
    
    # Print summary
    cur.execute("SELECT id, anonymous_student_id, original_file_path FROM answer_sheets WHERE exam_id = ?", (exam_id,))
    inserted_sheets = cur.fetchall()
    print(f"\n========================================================")
    print(f" SUCCESS: Exam ID {exam_id} ('RGPV-BT102-2026') Seeded!")
    print(f" Question Paper ID: {qp_id}")
    print(f" Handwritten Student Answer Sheets:")
    for s in inserted_sheets:
        print(f"  - Sheet ID #{s[0]} | Roll: {s[1]} | File: {os.path.basename(s[2])}")
    print(f"========================================================\n")
    conn.close()

if __name__ == "__main__":
    seed_sqlite_rgpv()
