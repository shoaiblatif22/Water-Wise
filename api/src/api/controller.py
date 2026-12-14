from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Request

from .client import BwqRestClient
from .models import BwqModel
from .service import BwqService

router = APIRouter(prefix="/api/v1")


def get_bwq_service(request: Request) -> BwqService:
    """bwq service"""
    client = BwqRestClient(request.app.state.http)
    return BwqService(client)


BwqServiceDep = Annotated[BwqService, Depends(get_bwq_service)]


@router.get("/bathing-water", status_code=200, response_model=list[BwqModel])
async def get_all_bathing_water_sites(service: BwqServiceDep):
    """Gets all bathing water sites"""
    try:
        return await service.get_all_sites()
    except RuntimeError as exc:
        raise HTTPException(
            status_code=502, detail="Bathing water data is unavailable"
        ) from exc


@router.get("/bathing-water/{id}", status_code=200, response_model=list[BwqModel])
async def get_single_bathing_water_site(service: BwqServiceDep):
    """Endpoint for getting a single water site by id"""
    try:
        return await service.get_one_site()
    except RuntimeError as exc:
        raise HTTPException(
            status_code=502, detail="Bathing water data is unavailable"
        ) from exc
    except ValueError as exc:
        raise HTTPException(
            status_code=404, detail="Bathing water site not found"
        ) from exc
