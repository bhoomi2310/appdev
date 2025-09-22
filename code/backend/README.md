# Naksha Backend (FastAPI)

## Quickstart (Windows PowerShell)

```powershell
cd backend
python -m venv .venv
. .venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Then visit `http://localhost:8000/docs`.

## Endpoints
- GET `/` health
- POST `/routes` with payload:

```json
{
  "origin": { "lat": 28.593, "lng": 77.045 },
  "destination": { "lat": 28.590, "lng": 77.066 },
  "preference": { "type": "fastest" }
}
```

## ML Integration
Place your model and loader under `backend/app/ml/` and adapt `app.main` to score/choose routes based on your signals: potholes, lighting, drainage, speeds, fares.

