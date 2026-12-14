import { afterEach, expect, mock, setSystemTime } from "bun:test";
import * as matchers from "@testing-library/jest-dom/matchers";
import { cleanup } from "@testing-library/react";
import { navigation, resetNavigation } from "./navigation";

expect.extend(matchers);

// The app router's hooks need a mounted Next.js router; tests drive them through `navigation`.
const actualNavigation = await import("next/navigation");
mock.module("next/navigation", () => ({
  ...actualNavigation,
  usePathname: () => navigation.pathname,
  useRouter: () => navigation.router,
}));

// next/font is replaced at build time by the Next.js compiler.
mock.module("next/font/google", () => ({
  Geist: () => ({ variable: "font-geist-sans", className: "font-geist-sans" }),
}));

const originalFetch = globalThis.fetch;
const originalApiUrl = process.env.API_URL;

afterEach(() => {
  cleanup();
  resetNavigation();
  setSystemTime();
  globalThis.fetch = originalFetch;
  if (originalApiUrl === undefined) {
    delete process.env.API_URL;
  } else {
    process.env.API_URL = originalApiUrl;
  }
});
