import { ArrowDownIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { BathingWaterExplorer } from "@/components/bathing-water-explorer";
import { HashLink } from "@/components/hash-link";
import { RatingGuide } from "@/components/rating-guide";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-linear-to-br from-sky-900 via-sky-800 to-cyan-700 text-white">
        <div aria-hidden="true" className="absolute -top-24 -right-24 size-96 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-32 sm:px-6 lg:px-8 lg:pt-24 lg:pb-40">
          <p className="text-sm font-semibold tracking-widest text-cyan-200 uppercase">Cold water swimming in England</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            Find clean, safe water for your next wild swim
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-sky-100">
            See the latest water quality ratings and pollution risk forecasts for designated bathing waters, then
            share how your swim went.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <HashLink
              targetId="explore"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-sky-900 shadow-lg transition hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore the map
              <ArrowDownIcon aria-hidden="true" className="size-4" />
            </HashLink>
            <Link
              href="/resources"
              className="inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/40 transition ring-inset hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              How to swim safely
            </Link>
          </div>
        </div>
      </section>

      <section id="explore" aria-labelledby="explore-heading" className="relative mx-auto -mt-20 max-w-7xl scroll-mt-20 px-4 sm:px-6 lg:-mt-28 lg:px-8">
        <BathingWaterExplorer />
      </section>

      <section aria-labelledby="ratings-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 id="ratings-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
          What the ratings mean
        </h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          The Environment Agency rates every designated bathing water each year from samples taken over the previous
          four bathing seasons. During the season it also forecasts days when pollution is more likely, often after
          heavy rain.
        </p>
        <div className="mt-8">
          <RatingGuide />
        </div>
      </section>
    </>
  );
}
