# EXAMORA Dual-Server Startup Script (PowerShell)
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "       STARTING EXAMORA (Backend + Frontend)           " -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Cyan

# 1. Start Backend in new process
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; .\venv\Scripts\python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"

# 2. Start Frontend in current or new process
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"

Write-Host "Backend:  http://127.0.0.1:8000 (Docs: http://127.0.0.1:8000/docs)" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Yellow
Write-Host "========================================================" -ForegroundColor Cyan
