import os
import json
import time
import uuid
from typing import List, Optional, Dict, Any
from datetime import datetime
from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, Field

router = APIRouter(prefix="/reevaluations", tags=["Re-Evaluation & Student Challenge Governance"])

class ReevaluationApplyRequest(BaseModel):
    student_name: str
    roll_number: str
    board_id: str
    session_id: Optional[str] = None
    subject: str
    sheet_db_id: Optional[int] = None
    pdf_url: Optional[str] = None
    original_score: float
    max_marks: float
    disputed_question: str = "Q1(a) / Step Verification"
    student_remarks: str
    student_email: Optional[str] = None

class TeacherAssignRequest(BaseModel):
    teacher_id: str
    teacher_name: str
    board_notes: Optional[str] = "Assigned for blind independent re-evaluation as per Board Scrutiny Bye-laws."

class TeacherReviewSubmitRequest(BaseModel):
    revised_score: float
    teacher_notes: str
    verdict: str = "INCREASED" # INCREASED | UPHELD | DECREASED
    disputed_question_marks: Optional[float] = None

class ReevaluationCase(BaseModel):
    id: str
    student_name: str
    roll_number: str
    board_id: str
    session_id: Optional[str] = None
    subject: str
    sheet_db_id: Optional[int] = None
    pdf_url: Optional[str] = None
    original_score: float
    max_marks: float
    disputed_question: str
    student_remarks: str
    status: str = "PENDING_ASSIGNMENT" # PENDING_ASSIGNMENT | ASSIGNED | UNDER_REVIEW | RESOLVED
    assigned_teacher_id: Optional[str] = None
    assigned_teacher_name: Optional[str] = None
    assigned_at: Optional[str] = None
    board_notes: Optional[str] = None
    revised_score: Optional[float] = None
    score_delta: Optional[float] = None
    teacher_notes: Optional[str] = None
    verdict: Optional[str] = None
    resolved_at: Optional[str] = None
    applied_at: str

# In-memory shared state with default realistic board scrutiny seeds
_REEVAL_CASES: Dict[str, Dict[str, Any]] = {
    "REV-2026-1045": {
        "id": "REV-2026-1045",
        "student_name": "Aman Verma",
        "roll_number": "0101CS211045",
        "board_id": "RGPV",
        "session_id": "RGPV-2026-JUNE-BTECH",
        "subject": "Cloud Computing & Distributed Systems (CS-702)",
        "sheet_db_id": 9,
        "pdf_url": "/test_papers/rgpv_cs702/RGPV_CS702_0101CS211045_Aman_Verma_Handwritten.pdf",
        "original_score": 62.0,
        "max_marks": 70.0,
        "disputed_question": "Q1(a) — Raft Consensus Protocol Leader Election",
        "student_remarks": "I provided the full state transition diagram and heartbeat timeout proof on page 2, but received 4.0/5.0. Requesting step recount.",
        "status": "ASSIGNED",
        "assigned_teacher_id": "TCH-RGPV-001",
        "assigned_teacher_name": "Prof. Alok Tiwari",
        "assigned_at": "2026-09-20 08:00:00",
        "board_notes": "Senior faculty appointed for independent scrutiny. Please verify step marks against marking scheme.",
        "revised_score": None,
        "score_delta": None,
        "teacher_notes": None,
        "verdict": None,
        "resolved_at": None,
        "applied_at": "2026-09-19 14:22:00"
    },
    "REV-2026-1047": {
        "id": "REV-2026-1047",
        "student_name": "Pooja Sharma",
        "roll_number": "0101CS211047",
        "board_id": "RGPV",
        "session_id": "RGPV-2026-JUNE-BTECH",
        "subject": "Cloud Computing & Distributed Systems (CS-702)",
        "sheet_db_id": 11,
        "pdf_url": "/test_papers/rgpv_cs702/RGPV_CS702_0101CS211047_Pooja_Sharma_Handwritten.pdf",
        "original_score": 58.5,
        "max_marks": 70.0,
        "disputed_question": "Q2(b) — Type-1 vs Type-2 Hypervisor Performance",
        "student_remarks": "Hypervisor architecture diagram on page 3 clearly highlights hardware direct privilege layer. Step marks should be full.",
        "status": "PENDING_ASSIGNMENT",
        "assigned_teacher_id": None,
        "assigned_teacher_name": None,
        "assigned_at": None,
        "board_notes": None,
        "revised_score": None,
        "score_delta": None,
        "teacher_notes": None,
        "verdict": None,
        "resolved_at": None,
        "applied_at": "2026-09-19 18:45:00"
    },
    "REV-2026-9041": {
        "id": "REV-2026-9041",
        "student_name": "Aarav Sharma",
        "roll_number": "CBSE12-2026-90412",
        "board_id": "CBSE",
        "session_id": "CBSE-2026-XII-MAIN",
        "subject": "Mathematics (041)",
        "sheet_db_id": 1,
        "pdf_url": "/test_papers/real_cbse_dataset/CBSE_Class12_Topper_Handwritten_AnswerSheet_Candidate1.pdf",
        "original_score": 93.5,
        "max_marks": 100.0,
        "disputed_question": "Q28 — Differential Equation Integration Constant Step",
        "student_remarks": "Integration constant C was explicitly solved at the bottom of page 12. Verification requested.",
        "status": "RESOLVED",
        "assigned_teacher_id": "TCH-CBSE-004",
        "assigned_teacher_name": "Dr. Sunita Rao",
        "assigned_at": "2026-09-18 10:00:00",
        "board_notes": "Appointed for scrutiny.",
        "revised_score": 96.5,
        "score_delta": 3.0,
        "teacher_notes": "SymPy check confirms integration step and constant value on supplementary sheet. +3.0 marks awarded.",
        "verdict": "INCREASED",
        "resolved_at": "2026-09-18 16:30:00",
        "applied_at": "2026-09-17 11:20:00"
    }
}

@router.get("", summary="List all Re-evaluation cases with filters")
async def list_reevaluations(
    board_id: Optional[str] = None,
    teacher_id: Optional[str] = None,
    roll_number: Optional[str] = None,
    status: Optional[str] = None
):
    cases = list(_REEVAL_CASES.values())
    if board_id:
        cases = [c for c in cases if c.get("board_id", "").upper() == board_id.upper()]
    if teacher_id:
        cases = [c for c in cases if c.get("assigned_teacher_id") == teacher_id]
    if roll_number:
        cases = [c for c in cases if c.get("roll_number", "").upper() == roll_number.upper()]
    if status:
        cases = [c for c in cases if c.get("status", "").upper() == status.upper()]
        
    # Sort with PENDING_ASSIGNMENT first, then ASSIGNED, then RESOLVED
    order = {"PENDING_ASSIGNMENT": 0, "ASSIGNED": 1, "UNDER_REVIEW": 2, "RESOLVED": 3}
    cases.sort(key=lambda x: order.get(x.get("status", "PENDING_ASSIGNMENT"), 99))
    
    return {
        "status": "SUCCESS",
        "total_cases": len(cases),
        "pending_count": len([c for c in cases if c.get("status") == "PENDING_ASSIGNMENT"]),
        "assigned_count": len([c for c in cases if c.get("status") == "ASSIGNED"]),
        "resolved_count": len([c for c in cases if c.get("status") == "RESOLVED"]),
        "cases": cases
    }

@router.post("/apply", summary="Student applies for Re-evaluation / Scrutiny")
async def apply_reevaluation(req: ReevaluationApplyRequest):
    if req.max_marks <= 0 or req.original_score < 0 or req.original_score > req.max_marks:
        raise HTTPException(status_code=400, detail="Invalid score range: original_score must be between 0 and max_marks.")
    timestamp_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    reval_id = f"REV-2026-{uuid.uuid4().hex[:6].upper()}"
    while reval_id in _REEVAL_CASES:
        reval_id = f"REV-2026-{uuid.uuid4().hex[:6].upper()}"
    
    new_case = {
        "id": reval_id,
        "student_name": req.student_name,
        "roll_number": req.roll_number,
        "board_id": req.board_id,
        "session_id": req.session_id,
        "subject": req.subject,
        "sheet_db_id": req.sheet_db_id,
        "pdf_url": req.pdf_url or "/test_papers/rgpv_cs702/RGPV_CS702_0101CS211045_Aman_Verma_Handwritten.pdf",
        "original_score": float(req.original_score),
        "max_marks": float(req.max_marks),
        "disputed_question": req.disputed_question,
        "student_remarks": req.student_remarks,
        "status": "PENDING_ASSIGNMENT",
        "assigned_teacher_id": None,
        "assigned_teacher_name": None,
        "assigned_at": None,
        "board_notes": None,
        "revised_score": None,
        "score_delta": None,
        "teacher_notes": None,
        "verdict": None,
        "resolved_at": None,
        "applied_at": timestamp_str
    }
    
    _REEVAL_CASES[reval_id] = new_case
    return {
        "status": "SUCCESS",
        "message": f"Re-evaluation challenge application registered under Tracking ID {reval_id}. Dispatched to {req.board_id} Examination Board Controller Desk.",
        "case": new_case
    }

@router.post("/{reval_id}/assign-teacher", summary="Board appoints a Teacher for Re-evaluation")
async def assign_teacher_to_reeval(reval_id: str, req: TeacherAssignRequest):
    if reval_id not in _REEVAL_CASES:
        raise HTTPException(status_code=404, detail=f"Re-evaluation case #{reval_id} not found.")
    
    case = _REEVAL_CASES[reval_id]
    case["status"] = "ASSIGNED"
    case["assigned_teacher_id"] = req.teacher_id
    case["assigned_teacher_name"] = req.teacher_name
    case["assigned_at"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    case["board_notes"] = req.board_notes
    
    return {
        "status": "SUCCESS",
        "message": f"Successfully appointed {req.teacher_name} ({req.teacher_id}) for Re-evaluation case #{reval_id}. Student checked copy automatically dispatched to Teacher Dashboard.",
        "case": case
    }

@router.post("/{reval_id}/submit-review", summary="Teacher submits revised re-evaluation score")
async def submit_reeval_review(reval_id: str, req: TeacherReviewSubmitRequest):
    if reval_id not in _REEVAL_CASES:
        raise HTTPException(status_code=404, detail=f"Re-evaluation case #{reval_id} not found.")
        
    case = _REEVAL_CASES[reval_id]
    orig_score = float(case.get("original_score", 0.0))
    max_marks = float(case.get("max_marks", 100.0))
    rev_score = float(req.revised_score)
    if rev_score < 0 or rev_score > max_marks:
        raise HTTPException(status_code=400, detail=f"revised_score must be between 0 and {max_marks}.")
    delta = round(rev_score - orig_score, 2)
    derived_verdict = "INCREASED" if delta > 0 else ("DECREASED" if delta < 0 else "UPHELD")
    
    case["status"] = "RESOLVED"
    case["revised_score"] = rev_score
    case["score_delta"] = delta
    case["teacher_notes"] = req.teacher_notes
    case["verdict"] = req.verdict if req.verdict in {"INCREASED", "UPHELD", "DECREASED"} else derived_verdict
    case["resolved_at"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    return {
        "status": "SUCCESS",
        "message": f"Re-evaluation review submitted successfully for #{reval_id}! Final score updated to {rev_score}/{case.get('max_marks')}.",
        "case": case
    }
