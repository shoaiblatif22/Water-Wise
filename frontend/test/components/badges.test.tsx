import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { ComplianceBadge, RiskBadge } from "@/components/badges";

describe("ComplianceBadge", () => {
  test("names the rating", () => {
    render(<ComplianceBadge level="Excellent" />);
    expect(screen.getByText("Excellent water quality")).toHaveClass("bg-emerald-50");
  });

  test("says when a site isn't rated yet", () => {
    render(<ComplianceBadge level="Unclassified" />);
    expect(screen.getByText("Not yet rated")).toBeInTheDocument();
  });

  test("says when a site was closed", () => {
    render(<ComplianceBadge level="Closed" />);
    expect(screen.getByText("Closed")).toHaveClass("bg-slate-100");
  });
});

describe("RiskBadge", () => {
  test.each([
    ["normal", "Normal pollution risk"],
    ["increased", "Increased pollution risk"],
    ["unknown", "No risk forecast"],
  ] as const)("labels %s risk", (level, label) => {
    render(<RiskBadge level={level} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });
});
