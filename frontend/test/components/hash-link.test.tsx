import { afterEach, expect, mock, spyOn, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { MouseEvent } from "react";
import { HashLink } from "@/components/hash-link";

const scrollIntoView = spyOn(HTMLElement.prototype, "scrollIntoView").mockImplementation(() => {});

afterEach(() => {
  scrollIntoView.mockClear();
});

test("links to the section's hash", () => {
  render(<HashLink targetId="explore">Explore the map</HashLink>);

  expect(screen.getByRole("link", { name: "Explore the map" })).toHaveAttribute("href", "#explore");
});

test("scrolls to the section on every click, even when the URL already has its hash", async () => {
  // Stop the navigation itself: the router isn't mounted in tests
  const onClick = mock((event: MouseEvent) => event.preventDefault());
  render(
    <>
      <HashLink targetId="explore" onClick={onClick}>
        Explore the map
      </HashLink>
      <section id="explore" />
    </>,
  );
  const link = screen.getByRole("link", { name: "Explore the map" });

  await userEvent.click(link);
  await userEvent.click(link);

  expect(onClick).toHaveBeenCalledTimes(2);
  expect(scrollIntoView).toHaveBeenCalledTimes(2);
  expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById("explore"));
});
