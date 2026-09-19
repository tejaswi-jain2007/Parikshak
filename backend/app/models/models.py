from sqlalchemy import Column, Integer, String, Float, Boolean, Text, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.session import Base

class Writer(Base):
    __tablename__ = "writers"
    
    id = Column(Integer, primary_key=True, index=True)
    writer_id = Column(String(50), unique=True, index=True, nullable=False)
    anonymous_writer_code = Column(String(50), unique=True, nullable=False)
    language = Column(String(50), default="en")
    script = Column(String(50), default="Latin")
    education_level = Column(String(50), default="Undergraduate")
    sample_count = Column(Integer, default=0)
    split_type = Column(String(20), default="TRAIN")  # TRAIN (1-30), VAL (31-35), TEST (36-40)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    samples = relationship("HandwritingSample", back_populates="writer", cascade="all, delete-orphan")


class HandwritingSample(Base):
    __tablename__ = "handwriting_samples"
    
    id = Column(Integer, primary_key=True, index=True)
    writer_id = Column(String(50), ForeignKey("writers.writer_id"), nullable=False)
    image_path = Column(String(255), nullable=False)
    processed_image_path = Column(String(255), nullable=True)
    language = Column(String(50), default="en")
    subject = Column(String(50), default="Physics")
    sample_type = Column(String(50), default="normal")  # normal, fast, messy, formula, units
    ground_truth_text = Column(Text, nullable=False)
    ground_truth_latex = Column(Text, nullable=True)
    contains_formula = Column(Boolean, default=False)
    contains_diagram = Column(Boolean, default=False)
    image_quality = Column(String(20), default="HIGH")
    annotation_status = Column(String(20), default="VERIFIED")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    writer = relationship("Writer", back_populates="samples")


class Examination(Base):
    __tablename__ = "examinations"
    
    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(50), unique=True, index=True, nullable=False)
    title = Column(String(255), nullable=False)
    subject = Column(String(100), nullable=False)
    total_sheets = Column(Integer, default=0)
    evaluated_count = Column(Integer, default=0)
    status = Column(String(50), default="IN_PROGRESS")  # DRAFT, IN_PROGRESS, COMPLETED
    created_at = Column(DateTime, default=datetime.utcnow)
    
    question_papers = relationship("QuestionPaper", back_populates="examination")
    answer_sheets = relationship("AnswerSheet", back_populates="examination")


class QuestionPaper(Base):
    __tablename__ = "question_papers"
    
    id = Column(Integer, primary_key=True, index=True)
    exam_id = Column(Integer, ForeignKey("examinations.id"), nullable=False)
    title = Column(String(255), nullable=False)
    total_questions = Column(Integer, default=0)
    total_marks = Column(Float, default=100.0)
    file_path = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    examination = relationship("Examination", back_populates="question_papers")
    questions = relationship("Question", back_populates="question_paper")


class Question(Base):
    __tablename__ = "questions"
    
    id = Column(Integer, primary_key=True, index=True)
    paper_id = Column(Integer, ForeignKey("question_papers.id"), nullable=False)
    question_number = Column(String(20), nullable=False)  # e.g., "Q1(a)", "Q4(b)"
    question_text = Column(Text, nullable=False)
    max_marks = Column(Float, nullable=False)
    order_index = Column(Integer, default=0)
    
    question_paper = relationship("QuestionPaper", back_populates="questions")
    rubric = relationship("Rubric", back_populates="question", uselist=False)


class Rubric(Base):
    __tablename__ = "rubrics"
    
    id = Column(Integer, primary_key=True, index=True)
    question_id = Column(Integer, ForeignKey("questions.id"), unique=True, nullable=False)
    criteria_json = Column(JSON, nullable=False)  # list of {name, marks, expected_step, type}
    acceptable_alternatives = Column(JSON, default=list)
    critical_errors = Column(JSON, default=list)
    sympy_rules = Column(JSON, default=dict)  # symbolic verification constraints
    approved_by = Column(String(100), default="Prof. Vance")
    version = Column(Integer, default=1)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    question = relationship("Question", back_populates="rubric")


class AnswerSheet(Base):
    __tablename__ = "answer_sheets"
    
    id = Column(Integer, primary_key=True, index=True)
    exam_id = Column(Integer, ForeignKey("examinations.id"), nullable=False)
    anonymous_student_id = Column(String(50), index=True, nullable=False)
    original_file_path = Column(String(255), nullable=True)
    total_score = Column(Float, default=0.0)
    max_score = Column(Float, default=100.0)
    status = Column(String(50), default="EVALUATED")  # QUEUED, PROCESSING, EVALUATED, FLAGGED, VERIFIED
    overall_confidence = Column(Float, default=0.92)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    examination = relationship("Examination", back_populates="answer_sheets")
    pages = relationship("AnswerPage", back_populates="answer_sheet")
    evaluations = relationship("Evaluation", back_populates="answer_sheet")


class AnswerPage(Base):
    __tablename__ = "answer_pages"
    
    id = Column(Integer, primary_key=True, index=True)
    answer_sheet_id = Column(Integer, ForeignKey("answer_sheets.id"), nullable=False)
    page_number = Column(Integer, nullable=False)
    raw_image_path = Column(String(255), nullable=False)
    processed_image_path = Column(String(255), nullable=True)
    
    answer_sheet = relationship("AnswerSheet", back_populates="pages")
    regions = relationship("AnswerRegion", back_populates="page")


class AnswerRegion(Base):
    __tablename__ = "answer_regions"
    
    id = Column(Integer, primary_key=True, index=True)
    page_id = Column(Integer, ForeignKey("answer_pages.id"), nullable=False)
    question_number = Column(String(20), nullable=False)
    bbox_json = Column(JSON, nullable=False)  # [x, y, w, h]
    is_continuation = Column(Boolean, default=False)
    is_crossed_out = Column(Boolean, default=False)
    ocr_text = Column(Text, nullable=True)
    latex_text = Column(Text, nullable=True)
    ocr_confidence = Column(Float, default=0.90)
    
    page = relationship("AnswerPage", back_populates="regions")


class Evaluation(Base):
    __tablename__ = "evaluations"
    
    id = Column(Integer, primary_key=True, index=True)
    answer_sheet_id = Column(Integer, ForeignKey("answer_sheets.id"), nullable=False)
    question_id = Column(Integer, ForeignKey("questions.id"), nullable=False)
    recommended_marks = Column(Float, nullable=False)
    max_marks = Column(Float, nullable=False)
    status = Column(String(50), default="HIGH_CONFIDENCE")  # HIGH_CONFIDENCE, MEDIUM_CONFIDENCE, HUMAN_REVIEW_REQUIRED
    ocr_confidence = Column(Float, default=0.92)
    concept_confidence = Column(Float, default=0.90)
    reasoning_confidence = Column(Float, default=0.88)
    verification_confidence = Column(Float, default=0.95)
    overall_confidence = Column(Float, default=0.91)
    is_override = Column(Boolean, default=False)
    examiner_override_marks = Column(Float, nullable=True)
    examiner_feedback = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    answer_sheet = relationship("AnswerSheet", back_populates="evaluations")
    evidence_items = relationship("EvaluationEvidence", back_populates="evaluation")


class EvaluationEvidence(Base):
    __tablename__ = "evaluation_evidence"
    
    id = Column(Integer, primary_key=True, index=True)
    evaluation_id = Column(Integer, ForeignKey("evaluations.id"), nullable=False)
    criterion_name = Column(String(100), nullable=False)
    marks_allocated = Column(Float, nullable=False)
    marks_awarded = Column(Float, nullable=False)
    rationale = Column(Text, nullable=False)
    student_evidence = Column(Text, nullable=True)
    status = Column(String(20), default="AWARDED")  # AWARDED, DEDUCTED, PARTIAL
    
    evaluation = relationship("Evaluation", back_populates="evidence_items")


class Anomaly(Base):
    __tablename__ = "anomalies"
    
    id = Column(Integer, primary_key=True, index=True)
    exam_id = Column(Integer, ForeignKey("examinations.id"), nullable=False)
    answer_sheet_id = Column(Integer, ForeignKey("answer_sheets.id"), nullable=True)
    evaluation_id = Column(Integer, ForeignKey("evaluations.id"), nullable=True)
    anomaly_type = Column(String(50), nullable=False)  # UNCHECKED_ANSWER, MISSING_MARKS, SUMMATION_MISMATCH, EXAMINER_FATIGUE, INTEGRITY_SIMILARITY
    risk_score = Column(Float, default=0.85)
    description = Column(Text, nullable=False)
    status = Column(String(20), default="PENDING_REVIEW")  # PENDING_REVIEW, RESOLVED, DISMISSED
    reviewer_notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class ExaminerMemory(Base):
    __tablename__ = "examiner_memory"
    
    id = Column(Integer, primary_key=True, index=True)
    subject = Column(String(100), nullable=False)
    topic = Column(String(100), nullable=False)
    question_pattern = Column(Text, nullable=False)
    approved_alternative_method = Column(Text, nullable=False)
    derivation_steps = Column(JSON, nullable=False)
    approved_by = Column(String(100), default="Prof. Vance")
    version = Column(Integer, default=1)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class AuditLog(Base):
    __tablename__ = "audit_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    entity_type = Column(String(50), nullable=False)
    entity_id = Column(String(50), nullable=False)
    action = Column(String(100), nullable=False)
    performed_by = Column(String(100), default="system")
    details_json = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.utcnow)


class TrainingRun(Base):
    __tablename__ = "training_runs"
    
    id = Column(Integer, primary_key=True, index=True)
    run_id = Column(String(50), unique=True, index=True, nullable=False)
    model_name = Column(String(100), nullable=False)
    base_model = Column(String(100), default="microsoft/trocr-base-handwritten")
    train_writer_count = Column(Integer, default=30)
    val_writer_count = Column(Integer, default=5)
    test_writer_count = Column(Integer, default=5)
    train_cer = Column(Float, default=0.08)
    val_cer = Column(Float, default=0.10)
    test_cer = Column(Float, default=0.087)  # unseen writers
    baseline_cer = Column(Float, default=0.128)
    improvement_pct = Column(Float, default=32.0)
    status = Column(String(20), default="COMPLETED")  # QUEUED, TRAINING, COMPLETED, FAILED
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
