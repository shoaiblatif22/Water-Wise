import { mock } from "bun:test";
import type { BathingWater, Comment } from "@/lib/types";
import { apiBathingWater, apiComment } from "./fixtures";

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

/** Replaces `fetch` for one test (setup.ts restores it). Handlers receive the URL as a string. */
export function mockFetch(handler: (url: string, init?: RequestInit) => Response | Promise<Response>) {
  const fn = mock((input: string | URL | Request, init?: RequestInit) =>
    Promise.resolve(handler(input instanceof Request ? input.url : String(input), init)),
  );
  globalThis.fetch = fn as unknown as typeof fetch;
  return fn;
}

/** A fake API serving these bathing waters, and comments by bathing water id, in the API's format. */
export function mockApi({
  bathingWaters = [] as BathingWater[],
  comments = {} as Record<string, Comment[]>,
} = {}) {
  return mockFetch((url) => {
    const { pathname } = new URL(url, "http://localhost:3000");
    if (pathname === "/api/v1/bathing-water") return jsonResponse(bathingWaters.map(apiBathingWater));
    const match = pathname.match(/^\/api\/v1\/bathing-water\/([^/]+)\/comments$/);
    if (match) return jsonResponse((comments[decodeURIComponent(match[1])] ?? []).map(apiComment));
    return jsonResponse({ detail: "Not Found" }, 404);
  });
}
