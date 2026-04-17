# Internal Automation & Reporting System

Full-stack automation dashboard with FastAPI backend and React frontend.

## Architecture
- **Backend:** FastAPI + Pydantic, modular routes and services
- **Frontend:** React with component-based structure
- **Sheets:** Mocked Google Sheets service (ready for live integration)

## Run Locally

### Backend
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## API Endpoints
- `POST /api/automation/process` — run an automation job
- `GET /api/reports/list` — list all reports
- `GET /api/reports/{id}` — get a specific report
- `GET /api/automation/status` — check queue status

## Ready to extend with
- Live Google Sheets via `google-api-python-client`
- Auth via OAuth2
- Deployment on Railway / Render / Vercel
