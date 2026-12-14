# Wild Waters API

The backend for Wild Waters. It fetches England's designated bathing waters from the Environment Agency's [Bathing Water Quality API](https://environment.data.gov.uk/bwq/), trims each one to the fields the frontend needs, and serves them as JSON.

- **FastAPI** on **Python 3.14**
- **httpx** for calls to the Environment Agency, through one shared async client
- **Pydantic** models for the responses
- **uv** for packages and **pytest** for tests

## Getting started

You need Python 3.14 and [uv](https://docs.astral.sh/uv/). The repository's devcontainer has both.

```sh
cd api
uv sync
uv run fastapi dev src/api/__main__.py
```

The API is then on http://localhost:8000, with interactive docs at http://localhost:8000/docs. `fastapi dev` reloads on changes. For a production-style server without reloading, use `uv run fastapi run src/api/__main__.py`.

The frontend expects the API at http://localhost:8000 by default (see `../frontend/README.md`).

| Command                                    | What it does                          |
| ------------------------------------------ | ------------------------------------- |
| `uv sync`                                  | Installs the packages into `.venv`    |
| `uv run fastapi dev src/api/__main__.py`   | Development server with reloading     |
| `uv run fastapi run src/api/__main__.py`   | Server without reloading              |
| `uv run pytest`                            | All tests                             |

## Endpoints

All routes are under `/api/v1`.

| Endpoint                     | Returns                                                       |
| ---------------------------- | ------------------------------------------------------------- |
| `GET /api/v1/bathing-water`  | Every bathing water, as a JSON array                          |
| `GET /api/v1/bathing-water/{id}` | One bathing water. **Not working yet:** see [Known issues](#known-issues) |

Each bathing water looks like this:

```json
{
  "eubwid_notation": "ukc2102-03600",
  "name": "Spittal",
  "lat": 55.756856682381226,
  "lon": -1.988831300159957,
  "latest_compliance_assessment": "Excellent",
  "latest_risk_prediction_level": "normal",
  "latest_risk_prediction_expires_at": "2024-06-22T08:29:00"
}
```

The last three fields can be `null`. If the Environment Agency can't be reached, the API responds with `502 Bad Gateway`.

## How it works

A request passes through three layers, each in its own module in `src/api/`:

```
controller.py   routes; turns errors into HTTP responses (502 when upstream fails)
service.py      maps the Environment Agency's nested JSON to BwqModel
client.py       calls the Environment Agency with httpx
models.py       the BwqModel response model
__main__.py     the FastAPI app; opens one httpx client at startup and closes it at shutdown
```

The controller builds a `BwqService` for each request through FastAPI's dependency injection (`get_bwq_service`), passing it the app's shared httpx client. Tests can swap the service by overriding that dependency.

## Tests

Tests live in `tests/` and run with `uv run pytest`. `pyproject.toml` puts `src` on the Python path, so tests import the code as `api.…`.

## Running with Docker

The `Dockerfile` has a builder stage that installs the packages with uv, then a slim production stage that runs as a non-root user (UID 1000) and serves the app with uvicorn on port 8000.

From the repository root:

```sh
docker build -t water-wise-api api
docker run --rm -p 8000:8000 water-wise-api
```

**The image doesn't start yet:** see [Known issues](#known-issues). To run it with the frontend container, see "Running with Docker" in `../frontend/README.md`.

## Known issues

- **The Docker image can't find the app.** Its `CMD` runs `api.main:app`, but the app is in `src/api/__main__.py`, so uvicorn fails with `No module named 'api.main'`.
- **`GET /api/v1/bathing-water/{id}` returns 500.** The route calls `BwqService.get_one_site()`, which doesn't exist yet, and it ignores `id`.
- **The `api` script in `pyproject.toml` is broken.** It points at `api:main`, and the package has no `main`.
