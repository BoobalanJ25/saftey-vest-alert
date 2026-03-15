# Safety Watch - Run backend and frontend
# Run in PowerShell from project root: .\run.ps1

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot

# Frontend: ensure node_modules
if (-not (Test-Path "$root\node_modules")) {
  Write-Host "Installing frontend deps (npm install)..." -ForegroundColor Cyan
  & npm install
}

# Backend: upgrade email-validator (required by Pydantic/FastAPI)
Write-Host "Backend: email-validator>=2.0 (required by FastAPI)..." -ForegroundColor Cyan
$ev = pip install -U "email-validator>=2.0" 2>&1
if ($LASTEXITCODE -ne 0) {
  Write-Host "  If backend fails, run in a normal terminal: pip install -U `"email-validator>=2.0`"" -ForegroundColor Yellow
}
pip install -q -r "$root\backend\requirements.txt" 2>$null

Write-Host "Starting backend in new window (http://localhost:8000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root'; python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000"

Start-Sleep -Seconds 2

Write-Host "Starting frontend (http://localhost:8080)..." -ForegroundColor Green
Write-Host "  API docs: http://localhost:8000/docs" -ForegroundColor Yellow
Write-Host "  Ctrl+C to stop frontend. Close the backend window to stop the API.`n" -ForegroundColor Gray
& npm run dev
