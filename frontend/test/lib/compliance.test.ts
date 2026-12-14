import { describe, expect, test } from "bun:test";
import {
  COMPLIANCE_LEVELS,
  COMPLIANCE_STYLES,
  RISK_LEVELS,
  RISK_STYLES,
  complianceLevel,
  forecastHasExpired,
  riskLevel,
} from "@/lib/compliance";
import { afterSpittalExpiry, beforeSpittalExpiry, spittal } from "../fixtures";

describe("complianceLevel", () => {
  test.each(["Excellent", "Good", "Sufficient", "Poor", "Closed"])("recognises %s", (assessment) => {
    expect(complianceLevel({ latestComplianceAssessment: assessment })).toBe(assessment);
  });

  test("treats a missing or unknown assessment as unclassified", () => {
    expect(complianceLevel({ latestComplianceAssessment: null })).toBe("Unclassified");
    expect(complianceLevel({ latestComplianceAssessment: "Something new" })).toBe("Unclassified");
  });

  test("has a label, description and colours for every level", () => {
    for (const level of COMPLIANCE_LEVELS) {
      expect(COMPLIANCE_STYLES[level].label.length).toBeGreaterThan(0);
      expect(COMPLIANCE_STYLES[level].description.length).toBeGreaterThan(0);
      expect(COMPLIANCE_STYLES[level].dot).toStartWith("bg-");
    }
  });
});

describe("riskLevel", () => {
  const forecast = (level: string | null, expiresAt: string | null = null) => ({
    latestRiskPredictionLevel: level,
    latestRiskPredictionExpiresAt: expiresAt,
  });
  const now = new Date("2024-06-22T12:00:00Z");

  test("recognises normal and increased risk, in any case", () => {
    expect(riskLevel(forecast("normal"), now)).toBe("normal");
    expect(riskLevel(forecast("Increased"), now)).toBe("increased");
  });

  test("treats a missing or unknown forecast as unknown", () => {
    expect(riskLevel(forecast(null), now)).toBe("unknown");
    expect(riskLevel(forecast("high"), now)).toBe("unknown");
  });

  test("counts a forecast until it expires", () => {
    expect(riskLevel(spittal, beforeSpittalExpiry)).toBe("normal");
    expect(riskLevel(spittal, afterSpittalExpiry)).toBe("unknown");
  });

  test("has a label for every level", () => {
    for (const level of RISK_LEVELS) {
      expect(RISK_STYLES[level].label.length).toBeGreaterThan(0);
    }
  });
});

describe("forecastHasExpired", () => {
  test("compares the expiry, in UK time, with now", () => {
    expect(forecastHasExpired(spittal, beforeSpittalExpiry)).toBe(false);
    expect(forecastHasExpired(spittal, new Date("2024-06-22T07:29:00Z"))).toBe(true);
    expect(forecastHasExpired(spittal, afterSpittalExpiry)).toBe(true);
  });

  test("never expires a forecast without a readable expiry time", () => {
    expect(forecastHasExpired({ latestRiskPredictionExpiresAt: null }, afterSpittalExpiry)).toBe(false);
    expect(forecastHasExpired({ latestRiskPredictionExpiresAt: "soon" }, afterSpittalExpiry)).toBe(false);
  });
});
