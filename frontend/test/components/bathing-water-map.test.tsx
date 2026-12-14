import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BathingWaterMap from "@/components/bathing-water-map";
import { afterSpittalExpiry, bathingWaters, beforeSpittalExpiry } from "../fixtures";

const marker = (container: HTMLElement, name: string) =>
  container.querySelector<HTMLElement>(`.leaflet-marker-icon[title="${name}"]`);

describe("BathingWaterMap", () => {
  test("shows a marker, coloured by rating, for each bathing water", () => {
    const { container } = render(<BathingWaterMap bathingWaters={bathingWaters} now={beforeSpittalExpiry} />);

    expect(container.querySelectorAll(".leaflet-marker-icon")).toHaveLength(3);
    expect(marker(container, "Spittal")?.innerHTML).toContain("bg-emerald-500");
    expect(marker(container, "Seahouses North")?.innerHTML).toContain("bg-slate-400");
    expect(screen.getByRole("link", { name: "OpenStreetMap" })).toBeInTheDocument();
  });

  test("shows a bathing water's rating, risk and a link to its page in a popup", async () => {
    const { container } = render(<BathingWaterMap bathingWaters={bathingWaters} now={beforeSpittalExpiry} />);

    await userEvent.click(marker(container, "Brighton Central")!);

    expect(screen.getByRole("heading", { name: "Brighton Central" })).toBeInTheDocument();
    expect(screen.getByText("Good water quality")).toBeInTheDocument();
    expect(screen.getByText("Increased pollution risk")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View details and comments" })).toHaveAttribute(
      "href",
      "/bathing-waters/ukj2203-12345",
    );
  });

  test.each([
    [beforeSpittalExpiry, "Normal pollution risk"],
    [afterSpittalExpiry, "No risk forecast"],
  ])("shows a forecast only until it expires (at %s)", async (now, label) => {
    const { container } = render(<BathingWaterMap bathingWaters={bathingWaters} now={now} />);

    await userEvent.click(marker(container, "Spittal")!);

    expect(screen.getByRole("heading", { name: "Spittal" })).toBeInTheDocument();
    expect(screen.getByText(label)).toBeInTheDocument();
  });

  test("adds a 'Show me where I am' button, and removes it with the map", () => {
    const { container, unmount } = render(<BathingWaterMap bathingWaters={[]} now={beforeSpittalExpiry} />);

    expect(container.querySelector(".leaflet-control-locate")).not.toBeNull();
    expect(screen.getByTitle("Show me where I am")).toBeInTheDocument();

    unmount();
    expect(document.querySelector(".leaflet-control-locate")).toBeNull();
  });
});
