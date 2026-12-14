# Wild Waters

Makers x Deloitte Final Engineering Project

Wild Waters helps cold water swimmers find clean, safe water. It shows England's designated bathing waters on a map, with their water quality ratings and pollution risk forecasts from the Environment Agency.

The project has two parts:

| Folder                   | What it is                                                        | Runs on                 |
| ------------------------ | ----------------------------------------------------------------- | ----------------------- |
| [`api/`](api/)           | FastAPI backend that fetches and trims the Environment Agency data | http://localhost:8000   |
| [`frontend/`](frontend/) | Next.js web app with the map, detail pages and resources          | http://localhost:3000   |

Each folder has its own README with more detail.

## Getting started with the devcontainer

The easiest way to work on the project is the devcontainer in [`.devcontainer/`](.devcontainer/). It has every tool the project needs, so there's nothing to install on your machine apart from Docker and an editor.

### What you need

- [Docker Desktop](https://www.docker.com/products/docker-desktop/), or another Docker engine, running
- [VS Code](https://code.visualstudio.com/) with the [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extension

You can also open the repository in GitHub Codespaces, which uses the same devcontainer.

### Open the project in the container

1. Clone the repository and open the folder in VS Code.
2. When VS Code offers to **Reopen in Container**, accept. If it doesn't, open the Command Palette (`Ctrl+Shift+P`, or `Cmd+Shift+P` on a Mac) and run **Dev Containers: Reopen in Container**.
3. Wait for the first build. It installs the tools, then runs `uv sync` in `api/` and `bun install` in `frontend/`. Later starts reuse the built container and are much quicker.

### What's in the container

- **Python 3.14** and **uv** for the API. Its virtual environment is at `/home/vscode/.venv`, outside the repository, and VS Code uses it as the Python interpreter.
- **Node.js 22** and **Bun** for the frontend.
- VS Code extensions for Python, Pylance, Ruff, ESLint and Tailwind CSS.
- Pytest set up in VS Code's Testing panel for the API's tests.
- Ports 3000 (frontend) and 8000 (API) forwarded to your machine, so you can open them in your own browser.

### Run the app

Open two terminals in VS Code. In the first, start the API:

```sh
cd api
uv run fastapi dev src/api/__main__.py
```

In the second, start the frontend:

```sh
cd frontend
bun run dev
```

Then open http://localhost:3000. Both servers reload when you change their code. The frontend finds the API at http://localhost:8000 by default, so it needs no setup.

API docs are at http://localhost:8000/docs.

### Run the tests

```sh
cd api && uv run pytest
cd frontend && bun run test
```

### After changing the devcontainer or dependencies

- If you change a file in `.devcontainer/`, run **Dev Containers: Rebuild Container** from the Command Palette.
- If you pull changes to `api/pyproject.toml` or `frontend/package.json`, run `uv sync` in `api/` or `bun install` in `frontend/`. You don't need to rebuild the container.

## Without the devcontainer

You need Python 3.14 with uv, and Bun 1.4 or later with Node.js 20.9 or later. Then follow "Getting started" in [`api/README.md`](api/README.md) and [`frontend/README.md`](frontend/README.md).

## Docker images

Each part has its own production `Dockerfile`. "Running with Docker" in each folder's README explains how to build and run them, and how to connect the two containers.

## Data

Contains public sector information from the Environment Agency's [Bathing Water Quality API](https://environment.data.gov.uk/bwq/), licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
