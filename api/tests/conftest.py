import pytest


@pytest.fixture
def anyio_backend() -> str:
    """Run async tests (marked with @pytest.mark.anyio) on asyncio only"""
    return "asyncio"


@pytest.fixture
def upstream_item() -> dict:
    """One bathing water, shaped like the Environment Agency's response"""
    return {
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
