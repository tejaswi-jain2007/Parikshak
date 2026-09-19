import sys
import os
sys.path.insert(0, os.path.join(os.getcwd(), "backend"))
import asyncio
import sqlite3
from app.db.session import AsyncSessionLocal
from app.api.v1.evaluations import evaluate_sheet_by_id

async def test():
    conn = sqlite3.connect("backend/data/parikshak.db")
    cur = conn.cursor()
    cur.execute("SELECT id, anonymous_student_id FROM answer_sheets WHERE exam_id = 5")
    rows = cur.fetchall()
    conn.close()

    async with AsyncSessionLocal() as db:
        for sid, roll in rows:
            res = await evaluate_sheet_by_id(sheet_id=sid, subject="Mathematics", academic_level="Class 12", db=db)
            print(f"\n=== EVALUATION REPORT: SHEET #{sid} (Roll: {roll}) ===")
            print(f"Total Score: {res.get('total_awarded_marks')} / {res.get('total_max_marks')} ({res.get('percentage')}%)")
            print(f"AI Model: {res.get('assigned_ai_model')}")
            for q in res.get("question_evaluations", []):
                print(f"  * {q.get('question_id')}: {q.get('awarded_marks')}/{q.get('max_marks')} marks [Confidence: {q.get('confidence')}]")

if __name__ == "__main__":
    asyncio.run(test())
