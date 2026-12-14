import { describe, expect, test } from "bun:test";
import { getRewrittenUrl, isRewrite, unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { config, proxy } from "@/proxy";
import nextConfig from "../next.config";

describe("proxy", () => {
  test("forwards /api requests to the local API by default", () => {
    delete process.env.API_URL;

    const response = proxy(new NextRequest("http://localhost:3000/api/v1/bathing-water"));

    expect(isRewrite(response)).toBe(true);
    expect(getRewrittenUrl(response)).toBe("http://localhost:8000/api/v1/bathing-water");
  });

  test("forwards to API_URL, keeping the path and query string", () => {
    process.env.API_URL = "https://api.example.com";

    const response = proxy(new NextRequest("https://wildwaters.example/api/v1/bathing-water/ukc2102-03600/comments?page=2"));

    expect(getRewrittenUrl(response)).toBe("https://api.example.com/api/v1/bathing-water/ukc2102-03600/comments?page=2");
  });

  test("runs only for /api paths", () => {
    const matches = (url: string) => unstable_doesMiddlewareMatch({ config, nextConfig, url });

    expect(matches("/api/v1/bathing-water")).toBe(true);
    expect(matches("/api/v1/bathing-water/ukc2102-03600/comments")).toBe(true);
    expect(matches("/")).toBe(false);
    expect(matches("/resources")).toBe(false);
    expect(matches("/bathing-waters/ukc2102-03600")).toBe(false);
  });
});
