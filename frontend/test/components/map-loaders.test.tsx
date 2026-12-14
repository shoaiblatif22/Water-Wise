import { expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { BathingWaterMap, LocationMap } from "@/components/map-loaders";
import { spittal } from "../fixtures";
import { markerCount, waitUntil } from "../wait";

test("loads the bathing water map in the browser", async () => {
  const { container } = render(<BathingWaterMap bathingWaters={[spittal]} now={new Date()} />);

  await waitUntil(() => markerCount(container) === 1, "the map to load");
  expect(screen.queryByRole("status")).toBeNull();
});

test("loads the location map in the browser", async () => {
  const { container } = render(<LocationMap name="Spittal" lat={55.7568} lon={-1.9888} level="Excellent" />);

  await waitUntil(() => container.querySelector('.leaflet-marker-icon[title="Spittal"]') !== null, "the map to load");
});
