/** Where `fastapi dev` and `fastapi run` serve the API by default. */
export const DEFAULT_API_URL = "http://localhost:8000";

/**
 * Origin of the backend API (for example `http://localhost:8000`).
 * Read on every call so it can be set per deployment without a rebuild.
 */
export function apiUrl(): string {
  return process.env.API_URL || DEFAULT_API_URL;
}
