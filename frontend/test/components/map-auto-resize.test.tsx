import { afterEach, beforeEach, expect, spyOn, test, type Mock } from "bun:test";
import { render } from "@testing-library/react";
import { Map as LeafletMap } from "leaflet";
import { MapContainer } from "react-leaflet";
import { MapAutoResize } from "@/components/map-auto-resize";

// happy-dom's ResizeObserver never reports anything, so stand in one we can drive.
class FakeResizeObserver {
  static latest: FakeResizeObserver | undefined;
  observed: Element[] = [];
  disconnected = false;

  constructor(private readonly callback: ResizeObserverCallback) {
    FakeResizeObserver.latest = this;
  }

  observe(target: Element) {
    this.observed.push(target);
  }

  unobserve() {}

  disconnect() {
    this.disconnected = true;
  }

  resize() {
    this.callback([], this as unknown as ResizeObserver);
  }
}

const realResizeObserver = globalThis.ResizeObserver;
let invalidateSize: Mock<LeafletMap["invalidateSize"]>;

beforeEach(() => {
  globalThis.ResizeObserver = FakeResizeObserver as unknown as typeof ResizeObserver;
  invalidateSize = spyOn(LeafletMap.prototype, "invalidateSize");
});

afterEach(() => {
  globalThis.ResizeObserver = realResizeObserver;
  FakeResizeObserver.latest = undefined;
  invalidateSize.mockRestore();
});

test("refits the map when its container changes size, and stops watching when it goes", () => {
  const { unmount } = render(
    <MapContainer center={[54, -2]} zoom={6}>
      <MapAutoResize />
    </MapContainer>,
  );

  const observer = FakeResizeObserver.latest!;
  expect(observer.observed).toHaveLength(1);
  expect(observer.observed[0].classList.contains("leaflet-container")).toBe(true);

  invalidateSize.mockClear();
  observer.resize();
  expect(invalidateSize).toHaveBeenCalledTimes(1);

  unmount();
  expect(observer.disconnected).toBe(true);
});
