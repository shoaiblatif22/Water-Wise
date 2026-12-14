import { COMPLIANCE_LEVELS, COMPLIANCE_STYLES } from "@/lib/compliance";
import { cx } from "@/lib/cx";

/** What each water quality rating means. */
export function RatingGuide() {
  return (
    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {COMPLIANCE_LEVELS.map((level) => (
        <div key={level} className="rounded-2xl bg-white p-4 ring-1 ring-slate-900/5">
          <dt className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span aria-hidden="true" className={cx("size-3 rounded-full", COMPLIANCE_STYLES[level].dot)} />
            {level}
          </dt>
          <dd className="mt-1.5 text-sm text-slate-600">{COMPLIANCE_STYLES[level].description}</dd>
        </div>
      ))}
    </dl>
  );
}
