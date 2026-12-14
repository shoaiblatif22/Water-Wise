"""Entrypoint to Water Wise"""

from contextlib import asynccontextmanager

import httpx
from fastapi import FastAPI

from .controller import router


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.http = httpx.AsyncClient(timeout=10.0)
    yield
    await app.state.http.aclose()


app = FastAPI(lifespan=lifespan)
app.include_router(router)
