from fastapi.testclient import TestClient

from api.main import app


def test_get_all_bathing_water_sites():
    with TestClient(app) as client:
        response = client.get("/api/v1/bathing-water")
    assert response.status_code == 200
