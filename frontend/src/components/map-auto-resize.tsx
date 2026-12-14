"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";

/**
 * Keeps the surrounding map filled with tiles when its container changes size
 * without the window resizing, e.g. when a panel next to it opens. Leaflet only
 * watches the window by itself.
 */
export function MapAutoResize() {
  const map = useMap();

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });
    observer.observe(map.getContainer());

    return () => {
      observer.disconnect();
    };
  }, [map]);

  return null;
}
