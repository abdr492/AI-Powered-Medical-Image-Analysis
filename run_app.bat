@echo off
echo Starting Medical AI Analysis API V2 (FastAPI)...
python -m uvicorn main:app --reload --port 8000
pause
