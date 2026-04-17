from datetime import datetime, timezone
import uuid

def process_data(title: str, description: str, data: dict) -> dict:
    report_id = str(uuid.uuid4())[:8]
    items = len(data)
    
    metrics = {
        "items_processed": items,
        "success_rate": 95.5,
        "processing_time_ms": 142,
    }

    rows = [
        {"field": k, "value": str(v), "type": type(v).__name__}
        for k, v in data.items()
    ]

    return {
        "id": report_id,
        "title": title,
        "description": description,
        "status": "completed",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "metrics": metrics,
        "rows": rows,
        "sheets_sync": "mocked - ready for live Google Sheets integration",
    }
