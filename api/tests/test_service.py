import pytest

from api.models import BwqModel
from api.service import BwqService

pytestmark = pytest.mark.anyio


class FakeClient:
    """Stands in for BwqRestClient, returning a set response or raising a set error"""

    def __init__(self, response: dict | None = None, error: Exception | None = None):
        self._response = response
        self._error = error

    async def get_bwq_endpoint(self, page_size: int = 1000) -> dict:
        if self._error:
            raise self._error
        return self._response


def service_returning(*items: dict) -> BwqService:
    return BwqService(FakeClient(response={"result": {"items": list(items)}}))


async def test_maps_each_item_to_a_bwq_model(upstream_item):
    sites = await service_returning(upstream_item).get_all_sites()

    assert sites == [
        BwqModel(
            eubwid_notation="ukc2102-03600",
            name="Spittal",
            lat=55.756856682381226,
            lon=-1.988831300159957,
            latest_compliance_assessment="Excellent",
            latest_risk_prediction_level="normal",
            latest_risk_prediction_expires_at="2024-06-22T08:29:00",
        )
    ]


async def test_keeps_the_order_of_the_items(upstream_item):
    second = {**upstream_item, "eubwidNotation": "ukc2102-03700"}

    sites = await service_returning(upstream_item, second).get_all_sites()

    assert [site.eubwid_notation for site in sites] == [
        "ukc2102-03600",
        "ukc2102-03700",
    ]


async def test_returns_an_empty_list_when_there_are_no_items():
    assert await service_returning().get_all_sites() == []


async def test_leaves_the_rating_and_forecast_empty_when_missing(upstream_item):
    del upstream_item["latestComplianceAssessment"]
    del upstream_item["latestRiskPrediction"]

    [site] = await service_returning(upstream_item).get_all_sites()

    assert site.latest_compliance_assessment is None
    assert site.latest_risk_prediction_level is None
    assert site.latest_risk_prediction_expires_at is None


async def test_leaves_the_expiry_empty_when_the_forecast_has_none(upstream_item):
    del upstream_item["latestRiskPrediction"]["expiresAt"]

    [site] = await service_returning(upstream_item).get_all_sites()

    assert site.latest_risk_prediction_level == "normal"
    assert site.latest_risk_prediction_expires_at is None


async def test_passes_on_errors_from_the_client():
    service = BwqService(FakeClient(error=RuntimeError("upstream down")))

    with pytest.raises(RuntimeError, match="upstream down"):
        await service.get_all_sites()
