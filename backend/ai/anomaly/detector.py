from typing import Dict, Any, List, Optional
import numpy as np

class QAAnomalyDetector:
    """
    AI Quality Assurance & Anomaly Detection Engine:
    - Detects unchecked answers (handwriting regions with zero recorded marks).
    - Detects missing sub-question marks and summation discrepancies.
    - Detects examiner grading fatigue and distribution drift.
    - Flags academic integrity similarity patterns for human review (never accuses automatically).
    """

    @classmethod
    def detect_unchecked_answers(
        cls,
        detected_regions: List[Dict[str, Any]],
        evaluated_questions: List[str]
    ) -> List[Dict[str, Any]]:
        """Flags any handwritten region that lacks an associated evaluation."""
        anomalies = []
        for region in detected_regions:
            q_num = region.get("question_number")
            has_handwriting = len(region.get("ocr_text", "").strip()) > 10
            
            if has_handwriting and q_num not in evaluated_questions:
                anomalies.append({
                    "anomaly_type": "UNCHECKED_ANSWER",
                    "question_number": q_num,
                    "risk_score": 0.95,
                    "description": f"Handwritten answer detected for '{q_num}' on page {region.get('page_number', 1)}, but marks are missing."
                })
        return anomalies

    @classmethod
    def verify_score_summation(
        cls,
        criteria_marks: List[float],
        reported_total: float
    ) -> Optional[Dict[str, Any]]:
        """Verifies that sub-question criteria marks sum up exactly to reported total."""
        calculated_sum = sum(criteria_marks)
        if abs(calculated_sum - reported_total) > 0.01:
            return {
                "anomaly_type": "SUMMATION_MISMATCH",
                "risk_score": 0.99,
                "description": f"Summation error: criteria total ({calculated_sum}) != reported score ({reported_total})."
            }
        return None

    @classmethod
    def detect_examiner_scoring_drift(
        cls,
        scores_history: List[float],
        benchmark_mean: float = 74.0,
        benchmark_std: float = 8.5
    ) -> Optional[Dict[str, Any]]:
        """Detects statistical outlier shifts in examiner scoring patterns."""
        if len(scores_history) < 10:
            return None
            
        recent_mean = float(np.mean(scores_history[-10:]))
        z_score = abs(recent_mean - benchmark_mean) / (benchmark_std if benchmark_std > 0 else 1.0)
        
        if z_score > 2.5:
            return {
                "anomaly_type": "EXAMINER_FATIGUE",
                "risk_score": round(min(1.0, z_score / 3.0), 2),
                "description": f"Examiner recent batch mean ({round(recent_mean, 1)}%) shows statistical deviation from benchmark ({benchmark_mean}%)."
            }
        return None
