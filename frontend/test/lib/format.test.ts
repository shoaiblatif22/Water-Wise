import { describe, expect, test } from "bun:test";
import { formatDateTime, parseTimestamp } from "@/lib/format";

describe("parseTimestamp", () => {
  test("reads timestamps without an offset as UK summer time", () => {
    expect(parseTimestamp("2024-06-22T08:29:00")?.toISOString()).toBe("2024-06-22T07:29:00.000Z");
  });

  test("reads timestamps without an offset as UK winter time", () => {
    expect(parseTimestamp("2024-12-15T08:29:00")?.toISOString()).toBe("2024-12-15T08:29:00.000Z");
  });

  test("handles UK times just after midnight and just before it", () => {
    expect(parseTimestamp("2024-06-22T00:15:00")?.toISOString()).toBe("2024-06-21T23:15:00.000Z");
    expect(parseTimestamp("2024-06-22T23:59:59")?.toISOString()).toBe("2024-06-22T22:59:59.000Z");
  });

  test("reads timestamps with an offset exactly", () => {
    expect(parseTimestamp("2024-06-22T08:29:00Z")?.toISOString()).toBe("2024-06-22T08:29:00.000Z");
    expect(parseTimestamp("2024-06-22T10:29:00+02:00")?.toISOString()).toBe("2024-06-22T08:29:00.000Z");
  });

  test("returns null for anything that isn't a timestamp", () => {
    expect(parseTimestamp("not a date")).toBeNull();
    expect(parseTimestamp("2024-13-45T99:00:00Z")).toBeNull();
  });
});

describe("formatDateTime", () => {
  test("shows timestamps without an offset as they are", () => {
    expect(formatDateTime("2024-06-22T08:29:00")).toBe("Saturday 22 June 2024 at 08:29");
  });

  test("converts UTC timestamps to UK summer time", () => {
    expect(formatDateTime("2024-06-22T08:29:00Z")).toBe("Saturday 22 June 2024 at 09:29");
  });

  test("converts UTC timestamps in winter, padding hours and minutes", () => {
    expect(formatDateTime("2024-01-01T05:07:00.123Z")).toBe("Monday 1 January 2024 at 05:07");
  });

  test("converts timestamps with a numeric offset", () => {
    expect(formatDateTime("2024-06-22T10:29:00+02:00")).toBe("Saturday 22 June 2024 at 09:29");
  });

  test("returns anything it can't parse unchanged", () => {
    expect(formatDateTime("not a date")).toBe("not a date");
  });
});
