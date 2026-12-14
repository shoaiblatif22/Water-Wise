from .client import BwqRestClient
from .models import BwqModel


class BwqService:
    def __init__(self, client: BwqRestClient):
        self._client = client

    async def get_all_sites(self) -> list[BwqModel]:
        data = await self._client.get_bwq_endpoint()
        return [self._clean_data(item) for item in data["result"]["items"]]

    def _clean_data(self, item: dict) -> BwqModel:
        sampling_point = item.get("samplingPoint", {})
        compliance = item.get("latestComplianceAssessment", {}).get(
            "complianceClassification", {}
        )
        risk = item.get("latestRiskPrediction", {})

        return BwqModel(
            eubwid_notation=item.get("eubwidNotation"),
            name=item.get("name", {}).get("_value"),
            lat=sampling_point.get("lat"),
            lon=sampling_point.get("long"),
            latest_compliance_assessment=compliance.get("name", {}).get("_value"),
            latest_risk_prediction_level=risk.get("riskLevel", {})
            .get("name", {})
            .get("_value"),
            latest_risk_prediction_expires_at=risk.get("expiresAt", {}).get("_value"),
        )
