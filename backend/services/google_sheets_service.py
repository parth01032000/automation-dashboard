# Mock Google Sheets service
# In production: use google-api-python-client + oauth2

MOCK_REPORTS = [
    {
        "id": "rpt_001",
        "title": "Q1 Sales Automation",
        "description": "Automated Q1 sales data ingestion",
        "status": "completed",
        "created": "2024-01-15",
        "metrics": {"items_processed": 142, "success_rate": 98.2},
    },
    {
        "id": "rpt_002",
        "title": "Customer Onboarding Report",
        "description": "New customer data processing pipeline",
        "status": "completed",
        "created": "2024-01-14",
        "metrics": {"items_processed": 87, "success_rate": 100.0},
    },
    {
        "id": "rpt_003",
        "title": "Inventory Sync",
        "description": "Weekly inventory reconciliation",
        "status": "in_progress",
        "created": "2024-01-13",
        "metrics": {"items_processed": 34, "success_rate": 91.0},
    },
]

def get_reports() -> list:
    # In production: fetch rows from Google Sheets API
    return MOCK_REPORTS

def get_report_by_id(report_id: str) -> dict | None:
    # In production: query sheet by ID column
    return next((r for r in MOCK_REPORTS if r["id"] == report_id), None)
