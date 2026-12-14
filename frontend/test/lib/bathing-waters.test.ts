import { describe, expect, test } from "bun:test";
import { getBathingWater } from "@/lib/bathing-waters";
import { DEFAULT_API_URL, apiUrl } from "@/lib/config";
import { mockApi } from "../fetch";
import { bathingWaters, brighton } from "../fixtures";

describe("apiUrl", () => {
  test("defaults to the local API", () => {
    delete process.env.API_URL;
    expect(apiUrl()).toBe(DEFAULT_API_URL);
  });

  test("uses API_URL when it's set", () => {
    process.env.API_URL = "https://api.example.com";
    expect(apiUrl()).toBe("https://api.example.com");
  });
});

describe("getBathingWater", () => {
  test("finds a bathing water by its id, calling the API at API_URL", async () => {
    process.env.API_URL = "http://api.internal:9000";
    const fetch = mockApi({ bathingWaters });

    expect(await getBathingWater(brighton.eubwidNotation)).toEqual(brighton);
    expect(String(fetch.mock.calls[0][0])).toBe("http://api.internal:9000/api/v1/bathing-water");
  });

  test("returns null for an id the API doesn't know", async () => {
    mockApi({ bathingWaters });

    expect(await getBathingWater("nowhere")).toBeNull();
  });
});
