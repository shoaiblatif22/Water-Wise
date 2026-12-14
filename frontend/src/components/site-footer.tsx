import { LogoMark } from "./logo";

const linkClass = "font-medium text-sky-700 underline-offset-2 hover:underline";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-2">
          <LogoMark className="size-6" />
          <span className="font-medium text-slate-700">Wild Waters</span>
        </div>
        <p className="max-w-3xl">
          Contains public sector information from the{" "}
          <a href="https://environment.data.gov.uk/bwq/" className={linkClass}>
            Environment Agency&apos;s Bathing Water Quality API
          </a>
          , licensed under the{" "}
          <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" className={linkClass}>
            Open Government Licence v3.0
          </a>
          . Map data &copy;{" "}
          <a href="https://www.openstreetmap.org/copyright" className={linkClass}>
            OpenStreetMap
          </a>{" "}
          contributors.
        </p>
      </div>
    </footer>
  );
}
