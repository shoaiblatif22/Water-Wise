"use client";

import "leaflet.locatecontrol/dist/L.Control.Locate.min.css";
import { LocateControl as LeafletLocateControl } from "leaflet.locatecontrol";
import { useEffect } from "react";
import { useMap } from "react-leaflet";

/** Adds a "Show me where I am" button to the surrounding map. */
export function LocateControl() {
  const map = useMap();

  useEffect(() => {
    const control = new LeafletLocateControl({
      position: "bottomleft",
      strings: { title: "Show me where I am" },
      initialZoomLevel: 11,
      locateOptions: { enableHighAccuracy: true },
    }).addTo(map);

    return () => {
      control.remove();
    };
  }, [map]);

  return null;
}
