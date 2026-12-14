import { expect, test } from "bun:test";
import nextConfig from "../next.config";

test("redirects links from the old frontend to the new bathing water pages", async () => {
  expect(await nextConfig.redirects?.()).toContainEqual({
    source: "/bathingwater/:id",
    destination: "/bathing-waters/:id",
    permanent: true,
  });
});
