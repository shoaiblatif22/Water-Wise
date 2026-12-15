import httpx
import pytest

from api.client import BwqRestClient

pytestmark = pytest.mark.anyio


def client_for(handler) -> BwqRestClient:
    """A BwqRestClient whose requests go to a fake handler instead of the network"""
    return BwqRestClient(httpx.AsyncClient(transport=httpx.MockTransport(handler)))


async def test_returns_the_json_body():
    body = {"result": {"items": []}}
    client = client_for(lambda request: httpx.Response(200, json=body))

    assert await client.get_bwq_endpoint() == body


async def test_requests_the_bathing_water_endpoint_with_1000_items_by_default():
    requests: list[httpx.Request] = []

    def handler(request: httpx.Request) -> httpx.Response:
        requests.append(request)
        return httpx.Response(200, json={})

    await client_for(handler).get_bwq_endpoint()

    [request] = requests
    assert request.method == "GET"
    assert request.url.host == "environment.data.gov.uk"
    assert request.url.path == "/doc/bathing-water.json"
    assert request.url.params.get_list("_pageSize") == ["1000"]


async def test_sends_the_page_size_asked_for():
    requests: list[httpx.Request] = []

    def handler(request: httpx.Request) -> httpx.Response:
        requests.append(request)
        return httpx.Response(200, json={})

    await client_for(handler).get_bwq_endpoint(page_size=50)

    assert requests[0].url.params.get_list("_pageSize") == ["50"]


@pytest.mark.parametrize("status", [404, 500, 503])
async def test_raises_runtime_error_on_an_error_status(status):
    client = client_for(lambda request: httpx.Response(status))

    with pytest.raises(RuntimeError, match="Bathing water API request failed"):
        await client.get_bwq_endpoint()


async def test_raises_runtime_error_when_the_request_fails():
    def handler(request: httpx.Request) -> httpx.Response:
        raise httpx.ConnectError("connection refused", request=request)

    with pytest.raises(RuntimeError, match="Bathing water API request failed") as info:
        await client_for(handler).get_bwq_endpoint()

    assert isinstance(info.value.__cause__, httpx.ConnectError)
