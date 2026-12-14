from collections.abc import Callable, Iterator

import httpx
import pytest
from fastapi.testclient import TestClient

from api.client import BwqRestClient
from api.controller import get_bwq_service
from api.main import app
from api.service import BwqService

# One bathing water, shaped like the Environment Agency's response
UPSTREAM_ITEM = {
    "eubwidNotation": "ukc2102-03600",
    "name": {"_value": "Spittal"},
    "samplingPoint": {"lat": 55.756856682381226, "long": -1.988831300159957},
    "latestComplianceAssessment": {
        "complianceClassification": {"name": {"_value": "Excellent"}}
    },
    "latestRiskPrediction": {
        "riskLevel": {"name": {"_value": "normal"}},
        "expiresAt": {"_value": "2024-06-22T08:29:00"},
    },
}

Handler = Callable[[httpx.Request], httpx.Response]


@pytest.fixture
def api_with_upstream() -> Iterator[Callable[[Handler], TestClient]]:
    """A test client whose calls to the Environment Agency go to a fake handler instead"""

    def make(handler: Handler) -> TestClient:
        http = httpx.AsyncClient(transport=httpx.MockTransport(handler))
        app.dependency_overrides[get_bwq_service] = lambda: BwqService(
            BwqRestClient(http)
        )
        return TestClient(app)

    yield make
    app.dependency_overrides.clear()


def test_get_all_bathing_water_sites(api_with_upstream):
    client = api_with_upstream(
        lambda request: httpx.Response(200, json={"result": {"items": [UPSTREAM_ITEM]}})
    )

    with client:
        response = client.get("/api/v1/bathing-water")

    assert response.status_code == 200
    assert response.json() == [
        {
            "eubwid_notation": "ukc2102-03600",
            "name": "Spittal",
            "lat": 55.756856682381226,
            "lon": -1.988831300159957,
            "latest_compliance_assessment": "Excellent",
            "latest_risk_prediction_level": "normal",
            "latest_risk_prediction_expires_at": "2024-06-22T08:29:00",
        }
    ]


def test_returns_502_when_the_environment_agency_fails(api_with_upstream):
    client = api_with_upstream(lambda request: httpx.Response(503))

    with client:
        response = client.get("/api/v1/bathing-water")

    assert response.status_code == 502
    assert response.json() == {"detail": "Bathing water data is unavailable"}
