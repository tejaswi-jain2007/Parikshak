import requests
import json

def test_evaluate():
    for sheet_id in [2, 3, 4, 5]:
        print(f"\n--- Testing Sheet #{sheet_id} ---")
        try:
            res = requests.post(f"http://127.0.0.1:8000/api/v1/evaluations/evaluate-sheet/{sheet_id}", timeout=60)
            print("Status:", res.status_code)
            if res.status_code == 200:
                data = res.json()
                print(f"Total Score: {data.get('total_score_awarded')} / {data.get('max_possible_marks')}")
                print(f"AI Model: {data.get('ai_model_name')}")
                for ev in data.get("evaluations", []):
                    q_num = ev.get("question_number")
                    aw = ev.get("recommended_marks")
                    max_m = ev.get("max_marks")
                    ded_count = len(ev.get("deductions", []))
                    print(f"  * {q_num}: {aw}/{max_m} marks ({ded_count} deductions)")
                    for d in ev.get("deductions", []):
                        print(f"      - Deducted {d.get('marks_lost')}: {d.get('reason')}")
            else:
                print("Error:", res.text[:500])
        except Exception as e:
            print("Request failed:", e)

if __name__ == "__main__":
    test_evaluate()
