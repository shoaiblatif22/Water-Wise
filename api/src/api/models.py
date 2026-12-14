from pydantic import BaseModel


class BwqModel(BaseModel):
    eubwid_notation: str
    name: str
    lat: float
    lon: float
    latest_compliance_assessment: str | None = None
    latest_risk_prediction_level: str | None = None
    latest_risk_prediction_expires_at: str | None = None
