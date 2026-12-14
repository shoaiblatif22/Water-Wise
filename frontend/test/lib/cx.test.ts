import { expect, test } from "bun:test";
import { cx } from "@/lib/cx";

test("joins class names and skips falsy values", () => {
  expect(cx("a", false, null, undefined, "", "b")).toBe("a b");
});
