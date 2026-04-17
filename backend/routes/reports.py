from fastapi import APIRouter
from services.google_sheets_service import get_reports, get_report_by_id

router = APIRouter()

@router.get("/list")
async def list_reports():
    return get_reports()

@router.get("/{report_id}")
async def get_report(report_id: str):
    report = get_report_by_id(report_id)
    if not report:
        return {"error": "Report not found"}
    return report
