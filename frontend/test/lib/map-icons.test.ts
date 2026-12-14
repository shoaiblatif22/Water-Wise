import { expect, test } from "bun:test";
import { markerIcon } from "@/lib/map-icons";

test("colours the marker by rating", () => {
  expect(markerIcon("Excellent").options.html).toContain("bg-emerald-500");
  expect(markerIcon("Poor").options.html).toContain("bg-rose-500");
});

test("reuses one icon per rating", () => {
  expect(markerIcon("Good")).toBe(markerIcon("Good"));
  expect(markerIcon("Good")).not.toBe(markerIcon("Sufficient"));
});

test("anchors the marker at its centre", () => {
  const { iconSize, iconAnchor } = markerIcon("Unclassified").options;
  expect(iconAnchor).toEqual([10, 10]);
  expect(iconSize).toEqual([20, 20]);
});
