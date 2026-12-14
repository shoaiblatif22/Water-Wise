import { expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";
import { mockApi } from "../fetch";
import { bathingWaters } from "../fixtures";
import { markerCount, waitUntil } from "../wait";

test("introduces the site and links to the map and the safety resources", async () => {
  mockApi({ bathingWaters });
  const { container } = render(<HomePage />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Find clean, safe water for your next wild swim");
  expect(screen.getByRole("link", { name: "Explore the map" })).toHaveAttribute("href", "#explore");
  expect(screen.getByRole("link", { name: "How to swim safely" })).toHaveAttribute("href", "/resources");
  await waitUntil(() => markerCount(container) === 3, "the map to load");
});

test("shows the bathing water map and what the ratings mean", async () => {
  mockApi({ bathingWaters });
  const { container } = render(<HomePage />);

  expect(screen.getByRole("region", { name: "Explore bathing waters" })).toBeInTheDocument();
  expect(screen.getByRole("region", { name: "What the ratings mean" })).toBeInTheDocument();
  await waitUntil(() => markerCount(container) === 3, "the map to load");
});
