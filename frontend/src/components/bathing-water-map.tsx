"use client";

import "leaflet/dist/leaflet.css";
import { ArrowRightIcon } from "@heroicons/react/16/solid";
import { latLngBounds, type LatLngTuple } from "leaflet";
import Link from "next/link";
import { Marker, Popup, type MapContainerProps } from "react-leaflet";
import { complianceLevel, riskLevel } from "@/lib/compliance";
import { markerIcon } from "@/lib/map-icons";
import type { BathingWater } from "@/lib/types";
import { ActivitySafeMapContainer } from "./activity-safe-map-container";
import { ComplianceBadge, RiskBadge } from "./badges";
import { LocateControl } from "./locate-control";
import { MapAutoResize } from "./map-auto-resize";
import { OsmTileLayer } from "./osm-tile-layer";

const ENGLAND: LatLngTuple = [52.9, -1.6];

const position = (bathingWater: BathingWater): LatLngTuple => [Number(bathingWater.lat), Number(bathingWater.lon)];

interface BathingWaterMapProps {
  bathingWaters: BathingWater[];
  /** The time to judge whether pollution forecasts have expired at */
  now: Date;
}

export default function BathingWaterMap({ bathingWaters, now }: BathingWaterMapProps) {
  // Open framed on the bathing waters. Later changes (e.g. filtering) leave the view alone.
  const initialView: Pick<MapContainerProps, "bounds" | "boundsOptions" | "center" | "zoom"> =
    bathingWaters.length > 0
      ? { bounds: latLngBounds(bathingWaters.map(position)), boundsOptions: { padding: [16, 16], maxZoom: 11 } }
      : { center: ENGLAND, zoom: 6 };

  return (
    <ActivitySafeMapContainer {...initialView} scrollWheelZoom={false} className="size-full">
      <OsmTileLayer />
      <MapAutoResize />
      <LocateControl />
      {bathingWaters.map((bathingWater) => {
        const level = complianceLevel(bathingWater);
        return (
          <Marker
            key={bathingWater.eubwidNotation}
            position={position(bathingWater)}
            icon={markerIcon(level)}
            title={bathingWater.name}
          >
            <Popup>
              <div className="w-56 space-y-3">
                <h3 className="text-base font-semibold text-slate-900">{bathingWater.name}</h3>
                <div className="flex flex-wrap gap-1.5">
                  <ComplianceBadge level={level} />
                  <RiskBadge level={riskLevel(bathingWater, now)} />
                </div>
                <Link
                  href={`/bathing-waters/${bathingWater.eubwidNotation}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold"
                >
                  View details and comments
                  <ArrowRightIcon aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </ActivitySafeMapContainer>
  );
}
