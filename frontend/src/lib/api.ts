import type { BathingWater, Comment, NewComment } from "./types";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Calls the backend API. In the browser, leave `baseUrl` out so the request
 * goes to this app's `/api` path, which `src/proxy.ts` forwards to the API.
 * On the server, pass the API's origin to call it directly.
 */
async function send(path: string, init?: RequestInit, baseUrl?: string): Promise<Response> {
  const response = await fetch(baseUrl ? new URL(path, baseUrl) : path, init);
  if (!response.ok) {
    throw new ApiError(response.status, `Request to ${path} failed with status ${response.status}`);
  }
  return response;
}

async function getJson<T>(path: string, baseUrl?: string): Promise<T> {
  const response = await send(path, undefined, baseUrl);
  return (await response.json()) as T;
}

const BATHING_WATERS_PATH = "/api/v1/bathing-water";

/** A bathing water as the API sends it (the API's `BwqModel`). */
interface ApiBathingWater {
  eubwid_notation: string;
  name: string;
  lat: number;
  lon: number;
  latest_compliance_assessment?: string | null;
  latest_risk_prediction_level?: string | null;
  latest_risk_prediction_expires_at?: string | null;
}

export async function fetchBathingWaters(baseUrl?: string): Promise<BathingWater[]> {
  const bathingWaters = await getJson<ApiBathingWater[]>(BATHING_WATERS_PATH, baseUrl);
  return bathingWaters.map((water) => ({
    eubwidNotation: water.eubwid_notation,
    name: water.name,
    lat: water.lat,
    lon: water.lon,
    latestComplianceAssessment: water.latest_compliance_assessment ?? null,
    latestRiskPredictionLevel: water.latest_risk_prediction_level ?? null,
    latestRiskPredictionExpiresAt: water.latest_risk_prediction_expires_at ?? null,
  }));
}

// The API doesn't serve comments yet. These calls expect them under each bathing
// water, in the same style as the rest of the API:
//   GET  /api/v1/bathing-water/{id}/comments  -> ApiComment[]
//   POST /api/v1/bathing-water/{id}/comments  <- NewComment (any 2xx response)

/** A comment as the API sends it. */
interface ApiComment {
  id: number;
  content: string;
  author?: string | null;
  created_at: string;
}

const commentsPath = (eubwid: string) => `${BATHING_WATERS_PATH}/${encodeURIComponent(eubwid)}/comments`;

/** Fetches a bathing water's comments, newest first. */
export async function fetchComments(eubwid: string): Promise<Comment[]> {
  const comments = await getJson<ApiComment[]>(commentsPath(eubwid));
  return comments
    .map((comment) => ({
      id: comment.id,
      content: comment.content,
      author: comment.author ?? null,
      createdAt: comment.created_at,
    }))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

/** Posts a comment. It shows up the next time the comments are fetched. */
export async function postComment(eubwid: string, comment: NewComment): Promise<void> {
  await send(commentsPath(eubwid), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comment),
  });
}
