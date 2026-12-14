import httpx

BWQ_URL = "https://environment.data.gov.uk/doc/bathing-water.json?_pageSize=1000"

class BwqRestClient:
    def __init__(self, http: httpx.AsyncClient):
        self._http = http

    async def get_bwq_endpoint(self, page_size: int = 1000) -> dict:
        try: 
            response = await self._http.get(BWQ_URL, params={"_pageSize": page_size})
            response.raise_for_status()
        except httpx.HTTPError as exc:
            raise RuntimeError(f"Bathing water API request failed: {exc}") from exc
        return response.json()
    