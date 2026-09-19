from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List

from app.db.session import get_db
from app.models.models import ExaminerMemory
from app.schemas.schemas import ExaminerMemoryCreate, ExaminerMemoryResponse

router = APIRouter(prefix="/memory", tags=["Digital Examiner Memory & Knowledge"])

@router.get("", response_model=List[ExaminerMemoryResponse])
async def list_examiner_memory(db: AsyncSession = Depends(get_db)):
    """Lists teacher-approved alternative derivations and grading precedents."""
    stmt = select(ExaminerMemory).order_by(ExaminerMemory.id.desc())
    res = await db.execute(stmt)
    items = res.scalars().all()
    
    if not items:
        # Seed initial institutional precedents
        m1 = ExaminerMemory(
            subject="Physics",
            topic="Damped Oscillations",
            question_pattern="Derivation of Damped Harmonic Oscillator",
            approved_alternative_method="Rayleigh Dissipation Function Approach",
            derivation_steps=[
                "Lagrangian with dissipation function R = 1/2 * b * (dx/dt)^2",
                "d/dt(dL/dq_dot) - dL/dq + dR/dq_dot = 0",
                "Yields exact same standard 2nd order differential equation"
            ],
            approved_by="Prof. Vance",
            version=1
        )
        m2 = ExaminerMemory(
            subject="Mathematics",
            topic="Integration",
            question_pattern="Integral of sec(x) dx",
            approved_alternative_method="Weierstrass Tangent Half-Angle Substitution",
            derivation_steps=[
                "Let t = tan(x/2), dx = 2dt/(1+t^2)",
                "sec(x) = (1+t^2)/(1-t^2)",
                "Evaluates to ln|sec(x) + tan(x)| + C"
            ],
            approved_by="Prof. Vance",
            version=1
        )
        db.add_all([m1, m2])
        await db.commit()
        
        stmt2 = select(ExaminerMemory).order_by(ExaminerMemory.id.desc())
        res2 = await db.execute(stmt2)
        items = res2.scalars().all()
        
    return items


@router.post("", response_model=ExaminerMemoryResponse)
async def create_memory_item(payload: ExaminerMemoryCreate, db: AsyncSession = Depends(get_db)):
    """Adds a new teacher-approved alternative derivation to the institutional memory."""
    memory = ExaminerMemory(
        subject=payload.subject,
        topic=payload.topic,
        question_pattern=payload.question_pattern,
        approved_alternative_method=payload.approved_alternative_method,
        derivation_steps=payload.derivation_steps,
        approved_by=payload.approved_by
    )
    db.add(memory)
    await db.commit()
    await db.refresh(memory)
    return memory
