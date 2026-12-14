from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Request

from .client import BwqRestClient
from .models import BwqModel
from .service import BwqService

router = APIRouter(prefix="/api/v1")


def get_bwq_service(request: Request) -> BwqService:
    client = BwqRestClient(request.app.state.http)
    return BwqService(client)


BwqServiceDep = Annotated[BwqService, Depends(get_bwq_service)]


@router.get("/bathing-water", status_code=200, response_model=list[BwqModel])
async def get_all_bathing_water_sites(service: BwqServiceDep):
    try:
        return await service.get_all_sites()
    except RuntimeError as exc:
        raise HTTPException(status_code=502, detail="Bathing water data is unavailable") from exc