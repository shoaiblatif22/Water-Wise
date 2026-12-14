import { ArrowLeftIcon, ArrowTopRightOnSquareIcon, MapPinIcon } from "@heroicons/react/16/solid";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ComplianceBadge, RiskBadge } from "@/components/badges";
import { CommentsSection } from "@/components/comments-section";
import { LocationMap } from "@/components/map-loaders";
import { RatingExplainer } from "@/components/rating-explainer";
import { getBathingWater } from "@/lib/bathing-waters";
import { COMPLIANCE_STYLES, RISK_STYLES, complianceLevel, forecastHasExpired, riskLevel } from "@/lib/compliance";
import { formatDateTime } from "@/lib/format";

const buttonClass =
  "inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-slate-300 ring-inset hover:bg-slate-50";

export async function generateMetadata({ params }: PageProps<"/bathing-waters/[id]">): Promise<Metadata> {
  const { id } = await params;
  // Same request as the page's, so Next.js makes it only once. If it fails, the page shows the error.
  const bathingWater = await getBathingWater(id).catch(() => null);
  return {
    title: bathingWater?.name ?? "Bathing water not found",
    description: bathingWater
      ? `Water quality rating, pollution risk forecast and swimmers' comments for ${bathingWater.name}.`
      : undefined,
  };
}

export default async function BathingWaterPage({ params }: PageProps<"/bathing-waters/[id]">) {
  const { id } = await params;
  const bathingWater = await getBathingWater(id);
  if (!bathingWater) {
    notFound();
  }

  // Read after the uncached request above, so it's the time of this request rather than the build.
  const now = new Date();
  const level = complianceLevel(bathingWater);
  const risk = riskLevel(bathingWater, now);
  const expiresAt = bathingWater.latestRiskPredictionExpiresAt;
  const expired = forecastHasExpired(bathingWater, now);
  const lat = Number(bathingWater.lat);
  const lon = Number(bathingWater.lon);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/" className="inline-flex items-center gap-1 text-sm font-medium text-sky-700 hover:text-sky-900">
        <ArrowLeftIcon aria-hidden="true" className="size-4" />
        Back to the map
      </Link>

      <header className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-widest text-sky-700 uppercase">Bathing water</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{bathingWater.name}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            <ComplianceBadge level={level} />
            <RiskBadge level={risk} />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
          >
            <MapPinIcon aria-hidden="true" className="size-4 text-slate-400" />
            Directions
          </a>
          <a
            href={`https://environment.data.gov.uk/bwq/profiles/profile.html?site=${encodeURIComponent(bathingWater.eubwidNotation)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
          >
            <ArrowTopRightOnSquareIcon aria-hidden="true" className="size-4 text-slate-400" />
            Environment Agency profile
          </a>
        </div>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <section aria-labelledby="quality-heading" className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
            <h2 id="quality-heading" className="text-sm font-medium text-slate-500">
              Water quality rating
            </h2>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{level}</p>
            <p className="mt-2 text-sm text-slate-600">{COMPLIANCE_STYLES[level].description}</p>
          </section>

          <section aria-labelledby="risk-heading" className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
            <h2 id="risk-heading" className="text-sm font-medium text-slate-500">
              Pollution risk forecast
            </h2>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{RISK_STYLES[risk].label}</p>
            <p className="mt-2 text-sm text-slate-600">{RISK_STYLES[risk].description}</p>
            {expiresAt && (expired || risk !== "unknown") && (
              <p className="mt-4 text-sm text-slate-500">
                {expired ? "Last forecast ended" : "Forecast valid until"}{" "}
                <time dateTime={expiresAt} className="font-medium text-slate-700">
                  {formatDateTime(expiresAt)}
                </time>
              </p>
            )}
          </section>

          <RatingExplainer />
        </div>

        <div className="relative isolate h-80 overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-900/5 lg:col-span-3 lg:h-112 lg:self-start">
          <LocationMap name={bathingWater.name} lat={lat} lon={lon} level={level} />
        </div>
      </div>

      <div className="mt-16">
        <CommentsSection eubwid={bathingWater.eubwidNotation} />
      </div>
    </div>
  );
}
