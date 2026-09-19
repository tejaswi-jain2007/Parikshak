@echo off
echo ========================================================
echo        STARTING EXAMORA (Backend + Frontend)
echo ========================================================

echo Starting FastAPI Backend on http://127.0.0.1:8000...
start "EXAMORA FastAPI Backend" cmd /k "cd backend && venv\Scripts\python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"

echo Starting Next.js Frontend on http://localhost:3000...
start "EXAMORA Next.js Frontend" cmd /k "npm run dev"

echo.
echo Both servers are launching!
echo Backend:  http://127.0.0.1:8000 (API Docs: http://127.0.0.1:8000/docs)
echo Frontend: http://localhost:3000
echo ========================================================
