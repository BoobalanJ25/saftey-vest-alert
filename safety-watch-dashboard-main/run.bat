@echo off
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing frontend deps...
  call npm install
)

echo Backend: ensuring email-validator and deps...
pip install -U "email-validator>=2.0" 2>nul
pip install -q -r backend\requirements.txt 2>nul

echo Starting backend in new window...
start "Safety Watch API" cmd /k "cd /d "%~dp0" && python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000"

timeout /t 2 /nobreak >nul

echo Starting frontend...
echo   App:  http://localhost:8080
echo   API:  http://localhost:8000
echo   Docs: http://localhost:8000/docs
echo.
call npm run dev
