import { expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RatingExplainer } from "@/components/rating-explainer";
import { RatingGuide } from "@/components/rating-guide";

test("RatingGuide explains every rating", () => {
  render(<RatingGuide />);

  expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual([
    "Excellent",
    "Good",
    "Sufficient",
    "Poor",
    "Closed",
    "Unclassified",
  ]);
  expect(screen.getByText("The highest, cleanest class of water quality.")).toBeInTheDocument();
});

test("RatingExplainer reveals the ratings on demand", async () => {
  render(<RatingExplainer />);

  const button = screen.getByRole("button", { name: "What do the ratings mean?" });
  expect(screen.queryByRole("term")).toBeNull();

  await userEvent.click(button);

  expect(button).toHaveAttribute("aria-expanded", "true");
  expect(screen.getAllByRole("term")).toHaveLength(6);
  expect(screen.getByText(/bathing is advised against/)).toBeInTheDocument();
});
