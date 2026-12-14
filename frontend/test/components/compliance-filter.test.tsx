import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComplianceLevel } from "@/lib/compliance";
import { ComplianceFilter } from "@/components/compliance-filter";

const counts: Record<ComplianceLevel, number> = { Excellent: 4, Good: 3, Sufficient: 2, Poor: 1, Closed: 1, Unclassified: 0 };

describe("ComplianceFilter", () => {
  test("shows a checkbox with a count for every rating", () => {
    render(<ComplianceFilter counts={counts} selected={["Excellent", "Poor"]} onChange={() => {}} />);

    expect(screen.getByRole("group", { name: "Water quality rating" })).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Excellent (4)" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Good (3)" })).not.toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Unclassified (0)" })).not.toBeChecked();
  });

  test("hides a rating when it's unchecked", async () => {
    const onChange = mock();
    render(<ComplianceFilter counts={counts} selected={["Excellent", "Good", "Poor"]} onChange={onChange} />);

    await userEvent.click(screen.getByRole("checkbox", { name: "Good (3)" }));

    expect(onChange).toHaveBeenCalledWith(["Excellent", "Poor"]);
  });

  test("shows a rating again when it's checked, keeping the usual order", async () => {
    const onChange = mock();
    render(<ComplianceFilter counts={counts} selected={["Poor", "Excellent"]} onChange={onChange} />);

    await userEvent.click(screen.getByRole("checkbox", { name: "Good (3)" }));

    expect(onChange).toHaveBeenCalledWith(["Excellent", "Good", "Poor"]);
  });
});
