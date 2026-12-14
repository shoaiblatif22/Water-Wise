import { describe, expect, test } from "bun:test";
import { ApiError, fetchBathingWaters, fetchComments, postComment } from "@/lib/api";
import { jsonResponse, mockFetch } from "../fetch";
import { anonymousComment, apiBathingWater, apiComment, bathingWaters, samComment, spittal } from "../fixtures";

describe("fetchBathingWaters", () => {
  test("calls this app's /api path by default, for the proxy to forward", async () => {
    const fetch = mockFetch(() => jsonResponse(bathingWaters.map(apiBathingWater)));

    expect(await fetchBathingWaters()).toEqual(bathingWaters);
    expect(fetch.mock.calls[0][0]).toBe("/api/v1/bathing-water");
  });

  test("calls the API directly when given its origin", async () => {
    const fetch = mockFetch(() => jsonResponse([]));

    await fetchBathingWaters("http://api.internal:9000");
    expect(String(fetch.mock.calls[0][0])).toBe("http://api.internal:9000/api/v1/bathing-water");
  });

  test("treats ratings and forecasts the API leaves out as missing", async () => {
    mockFetch(() => jsonResponse([{ eubwid_notation: "ukc2102-03700", name: "Seahouses North", lat: 55.58, lon: -1.65 }]));

    expect(await fetchBathingWaters()).toEqual([
      {
        eubwidNotation: "ukc2102-03700",
        name: "Seahouses North",
        lat: 55.58,
        lon: -1.65,
        latestComplianceAssessment: null,
        latestRiskPredictionLevel: null,
        latestRiskPredictionExpiresAt: null,
      },
    ]);
  });

  test("rejects with the status when the API responds with an error", async () => {
    mockFetch(() => jsonResponse({ detail: "Bathing water data is unavailable" }, 502));

    const error = await fetchBathingWaters().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ name: "ApiError", status: 502 });
  });
});

describe("comments", () => {
  test("fetches a bathing water's comments", async () => {
    const fetch = mockFetch(() => jsonResponse([apiComment(samComment)]));

    expect(await fetchComments(spittal.eubwidNotation)).toEqual([samComment]);
    expect(fetch.mock.calls[0][0]).toBe("/api/v1/bathing-water/ukc2102-03600/comments");
  });

  test("puts the newest comments first, whatever order they arrive in", async () => {
    mockFetch(() => jsonResponse([apiComment(samComment), apiComment(anonymousComment)]));

    expect(await fetchComments(spittal.eubwidNotation)).toEqual([anonymousComment, samComment]);
  });

  test("treats a comment without an author as anonymous", async () => {
    mockFetch(() => jsonResponse([{ id: 7, content: "Calm", created_at: "2024-06-23T09:00:00Z" }]));

    expect(await fetchComments(spittal.eubwidNotation)).toEqual([
      { id: 7, content: "Calm", author: null, createdAt: "2024-06-23T09:00:00Z" },
    ]);
  });

  test("encodes the id in the path", async () => {
    const fetch = mockFetch(() => jsonResponse([]));

    await fetchComments("a/b");
    expect(fetch.mock.calls[0][0]).toBe("/api/v1/bathing-water/a%2Fb/comments");
  });

  test("posts a comment as JSON, whatever the API sends back", async () => {
    const fetch = mockFetch(() => new Response(null, { status: 201 }));

    expect(await postComment(spittal.eubwidNotation, { content: "Calm and clear", author: "" })).toBeUndefined();

    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe("/api/v1/bathing-water/ukc2102-03600/comments");
    expect(init?.method).toBe("POST");
    expect(init?.headers).toEqual({ "Content-Type": "application/json" });
    expect(JSON.parse(String(init?.body))).toEqual({ content: "Calm and clear", author: "" });
  });

  test("rejects when the API won't take the comment", async () => {
    mockFetch(() => jsonResponse({ detail: "Not Found" }, 404));

    const error = await postComment(spittal.eubwidNotation, { content: "Hi", author: "" }).catch((e: unknown) => e);
    expect(error).toMatchObject({ name: "ApiError", status: 404 });
  });
});
