import { waitFor } from "@testing-library/react";

/**
 * Waits until `condition()` is true.
 *
 * Use this rather than `waitFor(() => expect(element)...)`: each failed `expect` makes Bun
 * pretty-print the element it received, and a happy-dom element drags the whole document
 * with it. With a Leaflet map on the page that takes seconds per check.
 */
export function waitUntil(condition: () => boolean, description = "the condition") {
  return waitFor(() => {
    if (!condition()) {
      throw new Error(`Timed out waiting for ${description}`);
    }
  });
}

export const markerCount = (container: ParentNode) => container.querySelectorAll(".leaflet-marker-icon").length;
