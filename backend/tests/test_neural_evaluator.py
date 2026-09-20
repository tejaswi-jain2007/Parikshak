import os
import sys

# Ensure backend root is on PYTHONPATH
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if sys.platform == "win32":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

from ai.llm.neural_evaluator import NeuralAcademicEvaluator

def test_neural_evaluation():
    print('Testing Neural Evaluator availability:', NeuralAcademicEvaluator.is_available())
    
    question = "Explain how the poet conveys the theme of duty versus desire in 'Stopping by Woods on a Snowy Evening'."
    student_ans = "The speaker is captivated by the dark and beautiful woods, but remembers that he has promises to keep. The tranquil environment symbolizes rest, but duty requires him to travel miles before sleeping."
    
    res = NeuralAcademicEvaluator.evaluate_answer(
        student_text=student_ans,
        question_text=question,
        max_marks=5.0,
        subject="English",
        academic_level="Class 12"
    )
    
    print("\n================ PARIKSHAK NEURAL EVALUATION RESULT ================")
    print("Success:", res.get("success"))
    print("Model Used:", res.get("model_used"))
    print("Awarded Marks:", res.get("awarded_marks"), "/ 5.0")
    print("Confidence:", res.get("confidence"))
    print("Verdict:", res.get("verdict"))
    print("Strengths:", res.get("strengths"))
    print("Spelling Errors:", res.get("spelling_errors"))
    print("Grammar Errors:", res.get("grammar_errors"))
    print("Deductions:", res.get("deductions"))
    print("Summary:", res.get("examiner_summary"))
    print("====================================================================\n")
    
    if res.get("success"):
        assert res.get("awarded_marks") > 0

if __name__ == '__main__':
    test_neural_evaluation()
