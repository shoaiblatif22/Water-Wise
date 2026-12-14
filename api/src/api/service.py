from .client import BwqRestClient
from .models import BwqModel


class BwqService:
    def __init__(self, client: BwqRestClient):
        self._client = client

    async def get_all_sites(self) -> list[BwqModel]:
        data = await self._client.get_bathing_waters()
        items = data["result"]["items"]
        return [self._clean(item) for item in items]

    def _clean(self, item: dict) -> BwqModel:
        return BwqModel.model_validate(item)