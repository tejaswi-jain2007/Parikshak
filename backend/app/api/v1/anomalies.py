  bfrom fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List, Optional

from app.db.session import get_db
from app.models.models import Anomaly
from app.schemas.schemas import AnomalyResponse
from ai.anomaly.detector import QAAnomalyDetector

router = APIRouter(prefix="/anomalies", tags=["AI QA & Anomaly Detection"])

@router.get("", response_model=List[AnomalyResponse])
async def list_anomalies(db: AsyncSession = Depends(get_db)):
    """Lists all active QA anomalies (unchecked answers, missing marks, scoring deviations)."""
    stmt = select(Anomaly).order_by(Anomaly.id.desc())
    res = await db.execute(stmt)
    anomalies = res.scalars().all()
    
    if not anomalies:
        # Seed default realistic QA anomalies for PHY-101
        a1 = Anomaly(
            exam_id=1,
            answer_sheet_id=104,
            anomaly_type="UNCHECKED_ANSWER",
            risk_score=0.95,
            description="Q7(b): Handwriting detected on supplementary page 3, but marks were unrecorded.",
            status="PENDING_REVIEW"
        )
        a2 = Anomaly(
            exam_id=1,
            answer_sheet_id=219,
            anomaly_type="SUMMATION_MISMATCH",
            risk_score=0.98,
            description="Total marks mismatch: Sub-questions sum to 21.5, but recorded score was 20.0.",
            status="PENDING_REVIEW"
        )
        a3 = Anomaly(
            exam_id=1,
            anomaly_type="EXAMINER_FATIGUE",
            risk_score=0.82,
            description="Examiner Batch #4 showed sudden 18% downward grade shift during consecutive evaluation.",
            status="PENDING_REVIEW"
        )
        db.add_all([a1, a2, a3])
        await db.commit()
        
        stmt2 = select(Anomaly).order_by(Anomaly.id.desc())
        res2 = await db.execute(stmt2)
        anomalies = res2.scalars().all()
        
    return anomalies


@router.post("/{anomaly_id}/resolve")
async def resolve_anomaly(anomaly_id: int, notes: str = "Resolved by Examiner", db: AsyncSession = Depends(get_db)):
    """Resolves an identified anomaly after human review."""
    stmt = select(Anomaly).where(Anomaly.id == anomaly_id)
    res = await db.execute(stmt)
    anomaly = res.scalars().first()
    if anomaly:
        anomaly.status = "RESOLVED"
        anomaly.reviewer_notes = notes
        await db.commit()
        return {"status": "SUCCESS", "message": f"Anomaly #{anomaly_id} resolved."}
    return {"status": "NOT_FOUND"}
