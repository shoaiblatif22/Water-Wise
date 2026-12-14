import { expect, test } from "bun:test";
import { render } from "@testing-library/react";
import LocationMap from "@/components/location-map";

test("marks the bathing water on a close-up map", () => {
  const { container } = render(<LocationMap name="Spittal" lat={55.7568} lon={-1.9888} level="Good" />);

  const markers = container.querySelectorAll(".leaflet-marker-icon");
  expect(markers).toHaveLength(1);
  expect(markers[0]).toHaveAttribute("title", "Spittal");
  expect(markers[0].innerHTML).toContain("bg-sky-500");
});
