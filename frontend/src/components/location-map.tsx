"use client";

import "leaflet/dist/leaflet.css";
import { Marker } from "react-leaflet";
import type { ComplianceLevel } from "@/lib/compliance";
import { markerIcon } from "@/lib/map-icons";
import { ActivitySafeMapContainer } from "./activity-safe-map-container";
import { MapAutoResize } from "./map-auto-resize";
import { OsmTileLayer } from "./osm-tile-layer";

interface LocationMapProps {
  name: string;
  lat: number;
  lon: number;
  level: ComplianceLevel;
}

/** A close-up map of a single bathing water. */
export default function LocationMap({ name, lat, lon, level }: LocationMapProps) {
  const position: [number, number] = [lat, lon];
  return (
    <ActivitySafeMapContainer center={position} zoom={14} scrollWheelZoom={false} className="size-full">
      <OsmTileLayer />
      <MapAutoResize />
      <Marker position={position} icon={markerIcon(level)} title={name} />
    </ActivitySafeMapContainer>
  );
}
