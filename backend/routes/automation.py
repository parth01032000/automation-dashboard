from fastapi import APIRouter
from pydantic import BaseModel
from services.data_processor import process_data

router = APIRouter()

class AutomationInput(BaseModel):
    title: str
    description: str
    data: dict

@router.post("/process")
async def process(input_data: AutomationInput):
    result = process_data(input_data.title, input_data.description, input_data.data)
    return result

@router.get("/status")
async def status():
    return {"status": "running", "jobs_in_queue": 0}
