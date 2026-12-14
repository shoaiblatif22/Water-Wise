"use client";

import dynamic from "next/dynamic";
import { MapSkeleton } from "./map-skeleton";

// Leaflet reads `window` as soon as it's imported, so the maps render only in the browser.
export const BathingWaterMap = dynamic(() => import("./bathing-water-map"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

export const LocationMap = dynamic(() => import("./location-map"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});
