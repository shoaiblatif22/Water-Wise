import { expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import ResourcesPage, { metadata } from "@/app/resources/page";

test("lists the swimming resources by type", () => {
  render(<ResourcesPage />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Swim safely, swim happy");
  expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual(["Articles", "Podcasts", "Talks"]);
});

test("is titled Resources", () => {
  expect(metadata.title).toBe("Resources");
});
