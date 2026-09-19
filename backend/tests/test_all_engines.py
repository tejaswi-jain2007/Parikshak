import pytest
import numpy as np
import cv2

from ai.handwriting.preprocessing.image_processor import ImagePreprocessor
from ai.verification.sympy_engine import SymPyVerificationEngine
from ai.verification.unit_engine import UnitVerificationEngine
from ai.agents.evaluator import ContentAgent, ReasoningAgent, VerifierAgent, JudgeAgent
from ai.anomaly.detector import QAAnomalyDetector
from ai.handwriting.dataset_collector import HandwritingDatasetCollector
from training.evaluate import calculate_cer, calculate_wer, evaluate_model_on_split

def test_image_preprocessing_blur_and_deskew():
    # Create synthetic test image
    img = np.ones((200, 400, 3), dtype=np.uint8) * 255
    cv2.putText(img, "Physics Exam Question 1", (50, 100), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 0), 2)
    _, encoded = cv2.imencode('.jpg', img)
    
    result = ImagePreprocessor.process_pipeline(encoded.tobytes())
    assert "processed_bytes" in result
    assert result["metadata"]["is_blurry"] is False
    assert result["metadata"]["width"] == 400


def test_40_writer_dataset_and_split():
    dataset = HandwritingDatasetCollector.seed_initial_40_writers()
    assert len(dataset) == 40
    
    report = HandwritingDatasetCollector.validate_dataset(dataset)
    assert report["total_writers"] == 40
    assert report["train_writers"] == 30
    assert report["val_writers"] == 5
    assert report["test_writers"] == 5
    assert report["is_valid_for_training"] is True


def test_cer_wer_metrics():
    ref = "The force is equal to mass times acceleration."
    hyp_perfect = "The force is equal to mass times acceleration."
    hyp_error = "The force is equl to mass times acelerashun."
    
    assert calculate_cer(ref, hyp_perfect) == 0.0
    assert calculate_wer(ref, hyp_perfect) == 0.0
    
    cer = calculate_cer(ref, hyp_error)
    assert 0.0 < cer < 0.20


def test_sympy_deterministic_verification():
    # Correct solution
    res1 = SymPyVerificationEngine.verify_algebraic_solution(
        equation_str="2*x + 4 = 10",
        student_solution_str="x = 3",
        variable_name="x"
    )
    assert res1["is_correct"] is True
    assert res1["deterministic_verified"] is True
    
    # Incorrect solution
    res2 = SymPyVerificationEngine.verify_algebraic_solution(
        equation_str="2*x + 4 = 10",
        student_solution_str="x = 4",
        variable_name="x"
    )
    assert res2["is_correct"] is False
    assert res2["error_type"] == "CALCULATION_ERROR"
    
    # Physics formula evaluation
    res_phys = SymPyVerificationEngine.verify_physics_formula_substitution(
        formula_name="f=ma",
        variables_dict={"m": 12.5, "a": 9.8},
        student_result=122.5
    )
    assert res_phys["is_correct"] is True
    assert res_phys["expected_result"] == 122.5


def test_unit_verification_engine():
    # Correct unit
    res1 = UnitVerificationEngine.verify_unit(
        student_text="Calculated force is 122.5 N",
        expected_quantity="force",
        unit_required=True
    )
    assert res1["is_valid"] is True
    assert res1["unit_found"] == "N"
    
    # Missing unit
    res2 = UnitVerificationEngine.verify_unit(
        student_text="Calculated force is 122.5",
        expected_quantity="force",
        unit_required=True
    )
    assert res2["is_valid"] is False
    assert res2["error_type"] == "MISSING_UNIT"


def test_multi_agent_evaluation_synthesis():
    rubric = [
        {"name": "Formula", "marks": 1.0},
        {"name": "Substitution", "marks": 1.0},
        {"name": "Calculation", "marks": 2.0},
        {"name": "Unit", "marks": 1.0}
    ]
    
    student_text = "F = m * a. F = 12.5 * 9.8 = 122.5 N."
    
    c_res = ContentAgent.evaluate(student_text, ["Force", "Mass", "Acceleration"])
    r_res = ReasoningAgent.evaluate(student_text, ["F = m * a", "Substitution"])
    v_res = VerifierAgent.verify(student_text, "f=ma", "force")
    
    evaluation = JudgeAgent.synthesize_evaluation(
        student_answer=student_text,
        rubric_criteria=rubric,
        content_res=c_res,
        reasoning_res=r_res,
        verifier_res=v_res
    )
    
    assert evaluation["recommended_marks"] == 5.0
    assert evaluation["max_marks"] == 5.0
    assert evaluation["status"] == "HIGH_CONFIDENCE"
    assert len(evaluation["evidence"]) == 4


def test_qa_anomaly_detector():
    # Unchecked answer detection
    regions = [
        {"question_number": "Q1(a)", "ocr_text": "Answer text here", "page_number": 1},
        {"question_number": "Q7(b)", "ocr_text": "Derivation with equations on page 3", "page_number": 3}
    ]
    evaluated = ["Q1(a)"]
    
    anomalies = QAAnomalyDetector.detect_unchecked_answers(regions, evaluated)
    assert len(anomalies) == 1
    assert anomalies[0]["anomaly_type"] == "UNCHECKED_ANSWER"
    assert anomalies[0]["question_number"] == "Q7(b)"
    
    # Summation mismatch
    sum_anomaly = QAAnomalyDetector.verify_score_summation([1.0, 1.0, 2.0, 1.0], 4.0)
    assert sum_anomaly is not None
    assert sum_anomaly["anomaly_type"] == "SUMMATION_MISMATCH"
