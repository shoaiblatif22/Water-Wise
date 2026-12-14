import { MapIcon } from "@heroicons/react/24/outline";

export function MapSkeleton({ label = "Loading map…" }: { label?: string }) {
  return (
    <div
      role="status"
      className="flex size-full min-h-64 animate-pulse items-center justify-center gap-2 bg-linear-to-br from-sky-100 to-cyan-50 text-sm font-medium text-sky-800"
    >
      <MapIcon aria-hidden="true" className="size-5" />
      {label}
    </div>
  );
}
