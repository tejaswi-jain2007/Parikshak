from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List, Dict, Any
from datetime import datetime

# ── Writer Schemas ──
class WriterBase(BaseModel):
    writer_id: str
    anonymous_writer_code: str
    language: str = "en"
    script: str = "Latin"
    education_level: str = "Undergraduate"
    split_type: str = "TRAIN"

class WriterCreate(WriterBase):
    pass

class WriterResponse(WriterBase):
    id: int
    sample_count: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# ── Handwriting Sample Schemas ──
class HandwritingSampleCreate(BaseModel):
    writer_id: str
    language: str = "en"
    subject: str = "Physics"
    sample_type: str = "normal"
    ground_truth_text: str
    ground_truth_latex: Optional[str] = None
    contains_formula: bool = False
    contains_diagram: bool = False
    image_quality: str = "HIGH"

class HandwritingSampleResponse(HandwritingSampleCreate):
    id: int
    image_path: str
    processed_image_path: Optional[str] = None
    annotation_status: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# ── Rubric & Criteria Schemas ──
class RubricCriterion(BaseModel):
    name: str  # Concept, Formula, Substitution, Calculation, Unit
    marks: float
    description: str
    type: str = "standard"  # concept, formula, calculation, unit

class RubricCreate(BaseModel):
    question_id: int
    criteria: List[RubricCriterion]
    acceptable_alternatives: List[str] = []
    critical_errors: List[str] = []
    sympy_rules: Dict[str, Any] = {}
    approved_by: str = "Prof. Vance"

class RubricResponse(BaseModel):
    id: int
    question_id: int
    criteria_json: List[Dict[str, Any]]
    acceptable_alternatives: List[str]
    critical_errors: List[str]
    sympy_rules: Dict[str, Any]
    approved_by: str
    version: int
    is_active: bool
    model_config = ConfigDict(from_attributes=True)

# ── Evaluation Evidence & Result ──
class EvidenceItem(BaseModel):
    criterion_name: str
    marks_allocated: float
    marks_awarded: float
    rationale: str
    student_evidence: Optional[str] = None
    status: str = "AWARDED"  # AWARDED, DEDUCTED, PARTIAL

class EvaluationResponse(BaseModel):
    id: int
    answer_sheet_id: int
    question_id: int
    question_number: str
    recommended_marks: float
    max_marks: float
    status: str
    ocr_confidence: float
    concept_confidence: float
    reasoning_confidence: float
    verification_confidence: float
    overall_confidence: float
    is_override: bool
    examiner_override_marks: Optional[float] = None
    examiner_feedback: Optional[str] = None
    evidence: List[EvidenceItem]
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class EvaluationOverrideRequest(BaseModel):
    override_marks: float
    examiner_feedback: str
    save_to_memory: bool = False
    alternative_method_title: Optional[str] = None

class SheetApprovalRequest(BaseModel):
    approved_total_score: Optional[float] = None
    teacher_notes: Optional[str] = None
    question_overrides: Optional[Dict[str, float]] = None

# ── Anomaly Schemas ──
class AnomalyResponse(BaseModel):
    id: int
    exam_id: int
    answer_sheet_id: Optional[int] = None
    evaluation_id: Optional[int] = None
    anomaly_type: str
    risk_score: float
    description: str
    status: str
    reviewer_notes: Optional[str] = None
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# ── Digital Memory Schemas ──
class ExaminerMemoryCreate(BaseModel):
    subject: str
    topic: str
    question_pattern: str
    approved_alternative_method: str
    derivation_steps: List[str]
    approved_by: str = "Prof. Vance"

class ExaminerMemoryResponse(ExaminerMemoryCreate):
    id: int
    version: int
    is_active: bool
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# ── Training & Dataset Metrics ──
class TrainingRunResponse(BaseModel):
    id: int
    run_id: str
    model_name: str
    base_model: str
    train_writer_count: int
    val_writer_count: int
    test_writer_count: int
    train_cer: float
    val_cer: float
    test_cer: float
    baseline_cer: float
    improvement_pct: float
    status: str
    is_active: bool
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class DatasetValidationReport(BaseModel):
    total_writers: int
    train_writers: int
    val_writers: int
    test_writers: int
    total_samples: int
    samples_with_ground_truth: int
    samples_with_formulas: int
    writer_distribution: Dict[str, int]
    is_valid_for_training: bool
    validation_messages: List[str]
