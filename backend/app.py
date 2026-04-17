from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.automation import router as automation_router
from routes.reports import router as reports_router

app = FastAPI(title="Automation & Reporting API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(automation_router, prefix="/api/automation", tags=["automation"])
app.include_router(reports_router, prefix="/api/reports", tags=["reports"])

@app.get("/")
async def root():
    return {"status": "ok", "message": "Automation API running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
