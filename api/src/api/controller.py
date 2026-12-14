from fastapi import FastAPI
from pydantic import BaseModel, ConfigDict
from .service import BwqService

app = FastAPI(
    title="API for Bathing Water",
    version="0.1.0",
)

@app.get(path="/api/v1/health", response_description="Success", status_code=200)
async def health_check():
    return "Ok"

@app.get("/api/v1/bathing-water", status_code=200)
async def get_all_bathing_water_sites():
    bwq = BwqService()
    return bwq.bathing_water_quality()