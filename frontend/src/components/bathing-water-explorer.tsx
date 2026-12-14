"use client";

import { Button } from "@headlessui/react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { fetchBathingWaters } from "@/lib/api";
import { COMPLIANCE_LEVELS, complianceLevel, riskLevel, type ComplianceLevel } from "@/lib/compliance";
import type { BathingWater } from "@/lib/types";
import { BathingWaterSearch } from "./bathing-water-search";
import { ComplianceFilter } from "./compliance-filter";
import { BathingWaterMap } from "./map-loaders";
import { MapSkeleton } from "./map-skeleton";

type Status = "loading" | "error" | "ready";

function countByLevel(bathingWaters: BathingWater[]): Record<ComplianceLevel, number> {
  const counts = Object.fromEntries(COMPLIANCE_LEVELS.map((level) => [level, 0])) as Record<ComplianceLevel, number>;
  for (const water of bathingWaters) {
    counts[complianceLevel(water)] += 1;
  }
  return counts;
}

/** The home page's map of bathing waters, with search, rating filters and headline numbers. */
export function BathingWaterExplorer() {
  const [bathingWaters, setBathingWaters] = useState<BathingWater[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  // When the bathing waters arrived. Forecasts that had expired by then don't count.
  const [loadedAt, setLoadedAt] = useState(() => new Date(0));
  const [attempt, setAttempt] = useState(0);
  const [selectedLevels, setSelectedLevels] = useState<ComplianceLevel[]>([...COMPLIANCE_LEVELS]);

  useEffect(() => {
    let ignore = false;
    fetchBathingWaters().then(
      (data) => {
        if (ignore) return;
        setBathingWaters(data);
        setLoadedAt(new Date());
        setStatus("ready");
      },
      (error: unknown) => {
        if (ignore) return;
        console.error("Error fetching bathing waters:", error);
        setStatus("error");
      },
    );
    return () => {
      ignore = true;
    };
  }, [attempt]);

  const retry = () => {
    setStatus("loading");
    setAttempt((n) => n + 1);
  };

  const counts = countByLevel(bathingWaters);
  const visible = bathingWaters.filter((water) => selectedLevels.includes(complianceLevel(water)));
  const stats = [
    { label: "Bathing waters", value: bathingWaters.length },
    { label: "Rated excellent", value: counts.Excellent },
    { label: "Increased pollution risk", value: bathingWaters.filter((water) => riskLevel(water, loadedAt) === "increased").length },
  ];

  return (
    <div className="rounded-3xl bg-white p-4 shadow-xl ring-1 shadow-sky-900/10 ring-slate-900/5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="explore-heading" className="text-xl font-semibold tracking-tight text-slate-900">
            Explore bathing waters
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Select a marker for its latest rating and pollution forecast, or search by name.
          </p>
        </div>
        <BathingWaterSearch bathingWaters={bathingWaters} disabled={status !== "ready"} />
      </div>

      {status === "ready" && (
        <dl className="mt-6 grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col justify-between gap-1 rounded-2xl bg-slate-50 px-3 py-3 sm:px-4">
              <dt className="text-xs/snug font-medium text-slate-500 sm:text-sm">{stat.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-6">
        <ComplianceFilter counts={counts} selected={selectedLevels} onChange={setSelectedLevels} />
      </div>

      <div className="relative isolate mt-4 h-[65vh] min-h-96 overflow-hidden rounded-2xl ring-1 ring-slate-200">
        {status === "loading" && <MapSkeleton label="Loading bathing waters…" />}
        {status === "error" && (
          <div role="alert" className="flex size-full flex-col items-center justify-center gap-4 bg-slate-50 p-6 text-center">
            <ExclamationTriangleIcon aria-hidden="true" className="size-10 text-amber-500" />
            <div>
              <p className="font-semibold text-slate-900">We couldn&apos;t load the bathing waters</p>
              <p className="mt-1 text-sm text-slate-600">Check your connection and try again.</p>
            </div>
            <Button
              onClick={retry}
              className="rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow-sm data-active:bg-sky-800 data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-sky-600 data-hover:bg-sky-700"
            >
              Try again
            </Button>
          </div>
        )}
        {status === "ready" && <BathingWaterMap bathingWaters={visible} now={loadedAt} />}
      </div>
    </div>
  );
}
