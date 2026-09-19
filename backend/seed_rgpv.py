import asyncio
import os
from sqlalchemy import select
from app.db.session import AsyncSessionLocal, engine, Base
from app.models.models import Examination, QuestionPaper, Question, Rubric, AnswerSheet, AnswerPage

async def seed():
    async with AsyncSessionLocal() as db:
        # Check if RGPV-CS-702 already exists
        stmt = select(Examination).where(Examination.code == "RGPV-CS-702")
        res = await db.execute(stmt)
        exam = res.scalars().first()

        if not exam:
            exam = Examination(
                code="RGPV-CS-702",
                title="B.Tech VII Sem Cloud Computing & Distributed Systems (CS-702)",
                subject="Computer Science",
                total_sheets=800,
                evaluated_count=620,
                status="IN_PROGRESS"
            )
            db.add(exam)
            await db.flush()

            # Create Question Paper (70 Marks Theory)
            qp = QuestionPaper(
                exam_id=exam.id,
                title="RGPV Dec-Jan 2026 CS-702 Theory Question Paper",
                total_questions=5,
                total_marks=70.0
            )
            db.add(qp)
            await db.flush()

            questions_data = [
                {
                    "num": "Q1",
                    "text": "Explain Hadoop MapReduce architecture in detail. Describe the role of Map, Shuffle, Sort, and Reduce phases with a word-count execution flow diagram.",
                    "marks": 14.0,
                    "criteria": [
                        {"name": "Hadoop Architecture & HDFS Daemons (NameNode, DataNode)", "marks": 4.0},
                        {"name": "Map, Shuffle & Sort, Reduce phase explanation", "marks": 6.0},
                        {"name": "Word Count numerical/data execution trace diagram", "marks": 4.0}
                    ]
                },
                {
                    "num": "Q2",
                    "text": "State and prove the CAP Theorem in Distributed Computing. How does the PACELC extension address consistency and latency trade-offs during network partitioning?",
                    "marks": 14.0,
                    "criteria": [
                        {"name": "CAP Theorem proof (Consistency, Availability, Partition Tolerance)", "marks": 5.0},
                        {"name": "PACELC Trade-off formulation (Else: Latency vs Consistency)", "marks": 5.0},
                        {"name": "Real-world database classification (Cassandra AP vs Spanner CP)", "marks": 4.0}
                    ]
                },
                {
                    "num": "Q3",
                    "text": "Differentiate between Type-1 (Bare-Metal) and Type-2 (Hosted) Hypervisors with clear architectural diagrams. Compare KVM, Xen, and VMware ESXi virtualization overhead.",
                    "marks": 14.0,
                    "criteria": [
                        {"name": "Type-1 vs Type-2 Architectural schematic diagrams", "marks": 5.0},
                        {"name": "Hardware-assisted virtualization (Intel VT-x / AMD-V) & ring 0", "marks": 5.0},
                        {"name": "KVM, Xen, ESXi benchmark & kernel integration comparison", "marks": 4.0}
                    ]
                },
                {
                    "num": "Q4",
                    "text": "Describe the Raft Consensus Algorithm. Explain Leader Election, Log Replication, and Safety Invariants, and contrast its comprehensible design against Paxos.",
                    "marks": 14.0,
                    "criteria": [
                        {"name": "Raft Node States (Follower, Candidate, Leader) & Election Timers", "marks": 5.0},
                        {"name": "AppendEntries RPC & Log Matching Invariant", "marks": 5.0},
                        {"name": "Comparison with Paxos State Machine replication complexity", "marks": 4.0}
                    ]
                },
                {
                    "num": "Q5",
                    "text": "Explain Container Orchestration architecture in Kubernetes (K8s). Detail the interactions between the Control Plane (API Server, etcd, Scheduler) and Worker Nodes (Kubelet, Pods).",
                    "marks": 14.0,
                    "criteria": [
                        {"name": "Master Control Plane components (kube-apiserver, etcd, controller-manager)", "marks": 5.0},
                        {"name": "Worker Node components (kubelet, kube-proxy, container runtime)", "marks": 5.0},
                        {"name": "Pod lifecycle, Service mesh & declarative YAML deployment", "marks": 4.0}
                    ]
                }
            ]

            for idx, q_data in enumerate(questions_data):
                q = Question(
                    paper_id=qp.id,
                    question_number=q_data["num"],
                    question_text=q_data["text"],
                    max_marks=q_data["marks"],
                    order_index=idx + 1
                )
                db.add(q)
                await db.flush()

                rub = Rubric(
                    question_id=q.id,
                    criteria_json=q_data["criteria"],
                    acceptable_alternatives=["Equivalent architectural block diagram and technical proofs"],
                    critical_errors=["Missing core formula or architectural block", "Inverted CAP trade-off"],
                    sympy_rules={"subject": "Computer Science", "keywords": ["MapReduce", "CAP Theorem", "PACELC", "Hypervisor", "Raft", "Kubernetes"]},
                    approved_by="Prof. Alok Tiwari (Senior Evaluator - RGPV)"
                )
                db.add(rub)

        # Ensure the 5 candidate answer sheets exist for RGPV CS-702
        existing_sheets_res = await db.execute(select(AnswerSheet).where(AnswerSheet.exam_id == exam.id))
        existing_sheets = {s.anonymous_student_id: s for s in existing_sheets_res.scalars().all()}

        students_data = [
            {"id": "0101CS211045", "score": 64.0, "status": "EVALUATED", "conf": 0.96},
            {"id": "0101CS211046", "score": 60.5, "status": "EVALUATED", "conf": 0.94},
            {"id": "0101CS211047", "score": 67.0, "status": "EVALUATED", "conf": 0.98},
            {"id": "0101CS211048", "score": 58.5, "status": "EVALUATED", "conf": 0.92},
            {"id": "0101CS211049", "score": 62.5, "status": "EVALUATED", "conf": 0.95},
        ]

        student_names = {
            "0101CS211045": "Aman_Verma",
            "0101CS211046": "Rohan_Sharma",
            "0101CS211047": "Pooja_Sharma",
            "0101CS211048": "Sneha_Patel",
            "0101CS211049": "Vikas_Gupta",
        }

        for s in students_data:
            stu_id = s["id"]
            name = student_names.get(stu_id, "Candidate")
            # Candidate handwritten paths
            pub_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "test_papers", "rgpv_cs702", f"RGPV_CS702_{stu_id}_{name}_Handwritten.pdf"))
            upload_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "data", "uploads", f"sheet_rgpv_{stu_id}_RGPV_CS702_{stu_id}_{name}_Handwritten.pdf"))
            
            chosen_pdf = pub_path if os.path.exists(pub_path) else (upload_path if os.path.exists(upload_path) else pub_path)

            if s["id"] not in existing_sheets:
                sheet = AnswerSheet(
                    exam_id=exam.id,
                    anonymous_student_id=s["id"],
                    original_file_path=chosen_pdf,
                    total_score=s["score"],
                    max_score=70.0,
                    status=s["status"],
                    overall_confidence=s["conf"]
                )
                db.add(sheet)
            else:
                existing_sheet = existing_sheets[s["id"]]
                existing_sheet.total_score = s["score"]
                existing_sheet.max_score = 70.0
                existing_sheet.status = s["status"]
                existing_sheet.overall_confidence = s["conf"]
                existing_sheet.original_file_path = chosen_pdf

        await db.commit()
        print("RGPV-CS-702 seeded successfully with 5 authentic candidate handwritten answer sheets!")

if __name__ == "__main__":
    asyncio.run(seed())
