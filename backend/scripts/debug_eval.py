import sys
import os
sys.path.insert(0, os.path.join(os.getcwd(), "backend"))

import asyncio
from app.db.session import AsyncSessionLocal
from app.api.v1.evaluations import evaluate_sheet_by_id

async def main():
    async with AsyncSessionLocal() as db:
        for sid in [2, 3, 4, 5]:
            try:
                res = await evaluate_sheet_by_id(sheet_id=sid, subject="Mathematics", academic_level="Undergraduate", db=db)
                print(f"\n==================== SHEET #{sid} ({res.get('student_id')}) ====================")
                print(f"Total Awarded: {res.get('total_awarded_marks')} / {res.get('total_max_marks')} ({res.get('percentage')}%)")
                print(f"Assigned Model: {res.get('assigned_ai_model')}")
                print(f"PDF: {res.get('original_file_name')}")
                for q in res.get("question_evaluations", []):
                    print(f"  * {q.get('question_id')}: {q.get('awarded_marks')}/{q.get('max_marks')} marks [Confidence: {q.get('confidence')}]")
                    for d in q.get("deductions", []):
                        print(f"      - Deducted {d.get('marks_lost')}: {d.get('reason')}")
            except Exception as e:
                import traceback
                traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(main())
