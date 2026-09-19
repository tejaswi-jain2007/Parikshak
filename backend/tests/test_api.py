import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app as fastapi_app
from app.db.session import engine, Base
import app.models.models

@pytest.fixture(autouse=True)
async def init_db_schema():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield

@pytest.mark.asyncio
async def test_api_root():
    transport = ASGITransport(app=fastapi_app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        res = await ac.get("/")
        assert res.status_code == 200
        data = res.json()
        assert data["status"] == "OPERATIONAL"
        assert "core_pipeline" in data


@pytest.mark.asyncio
async def test_handwriting_dataset_apis():
    transport = ASGITransport(app=fastapi_app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        # 1. Seed & List writers
        await ac.post("/api/v1/handwriting/seed-40-writers")
        res_writers = await ac.get("/api/v1/handwriting/writers")
        assert res_writers.status_code == 200
        writers = res_writers.json()
        assert len(writers) >= 40
        
        # 2. Validate dataset
        res_val = await ac.post("/api/v1/handwriting/dataset/validate")
        assert res_val.status_code == 200
        val_data = res_val.json()
        assert val_data["total_writers"] >= 40
        assert val_data["is_valid_for_training"] is True
        
        # 3. Metrics
        res_metrics = await ac.get("/api/v1/handwriting/metrics")
        assert res_metrics.status_code == 200
        metrics = res_metrics.json()
        assert "error_reduction" in metrics["performance_metrics"]


@pytest.mark.asyncio
async def test_evaluation_pipeline_api():
    transport = ASGITransport(app=fastapi_app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        # Run real multi-agent evaluation
        res = await ac.post(
            "/api/v1/evaluations/evaluate-sample",
            params={
                "student_text": "Formula: F = m * a. Substitution: F = 12.5 * 9.8. Calculation gives 122.5 N.",
                "question_number": "Q1(b)"
            }
        )
        assert res.status_code == 200
        data = res.json()
        assert data["evaluation_summary"]["recommended_marks"] == 5.0
        assert data["deterministic_verification"]["is_calculation_valid"] is True
        assert data["deterministic_verification"]["is_unit_valid"] is True


@pytest.mark.asyncio
async def test_anomalies_and_memory_apis():
    transport = ASGITransport(app=fastapi_app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        # Anomalies
        res_anom = await ac.get("/api/v1/anomalies")
        assert res_anom.status_code == 200
        anomalies = res_anom.json()
        assert len(anomalies) >= 3
        
        # Digital Examiner Memory
        res_mem = await ac.get("/api/v1/memory")
        assert res_mem.status_code == 200
        memory_items = res_mem.json()
        assert len(memory_items) >= 2


@pytest.mark.asyncio
async def test_analytics_cohort_api():
    transport = ASGITransport(app=fastapi_app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        res = await ac.get("/api/v1/analytics/cohort-insights")
        assert res.status_code == 200
        data = res.json()
        assert "error_taxonomy" in data
        assert len(data["error_taxonomy"]) == 5


@pytest.mark.asyncio
async def test_delete_answer_sheet_api():
    transport = ASGITransport(app=fastapi_app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        # Seed exam
        await ac.post("/api/v1/exams/seed-demo-exam")
        
        # List sheets
        res_list = await ac.get("/api/v1/exams/sheets")
        assert res_list.status_code == 200
        sheets = res_list.json()
        assert len(sheets) >= 1
        
        sheet_to_delete = sheets[0]
        sheet_id = sheet_to_delete["db_id"]
        
        # Delete sheet
        res_del = await ac.delete(f"/api/v1/exams/sheets/{sheet_id}")
        assert res_del.status_code == 200
        del_data = res_del.json()
        assert del_data["status"] == "SUCCESS"
        assert del_data["deleted_id"] == sheet_id
        
        # Verify it is removed
        res_after = await ac.get("/api/v1/exams/sheets")
        remaining_ids = [s["db_id"] for s in res_after.json()]
        assert sheet_id not in remaining_ids
