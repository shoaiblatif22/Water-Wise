"use client";

import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { COMPLIANCE_LEVELS, COMPLIANCE_STYLES } from "@/lib/compliance";
import { cx } from "@/lib/cx";

/** A collapsible "What do the ratings mean?" panel. */
export function RatingExplainer() {
  return (
    <Disclosure as="div" className="rounded-2xl bg-white ring-1 ring-slate-900/5">
      <DisclosureButton className="group flex w-full items-center justify-between rounded-2xl px-5 py-4 text-left text-sm font-semibold text-slate-900 data-focus:outline-2 data-focus:outline-sky-600">
        What do the ratings mean?
        <ChevronDownIcon aria-hidden="true" className="size-5 text-slate-500 transition-transform group-data-open:rotate-180" />
      </DisclosureButton>
      <DisclosurePanel as="dl" className="space-y-3 px-5 pb-5">
        {COMPLIANCE_LEVELS.map((level) => (
          <div key={level}>
            <dt className="flex items-center gap-2 text-sm font-medium text-slate-900">
              <span aria-hidden="true" className={cx("size-2.5 rounded-full", COMPLIANCE_STYLES[level].dot)} />
              {level}
            </dt>
            <dd className="mt-0.5 pl-4.5 text-sm text-slate-600">{COMPLIANCE_STYLES[level].description}</dd>
          </div>
        ))}
        <p className="pt-2 text-xs text-slate-500">
          Ratings are set each year by the Environment Agency from water samples taken over the previous four bathing
          seasons.
        </p>
      </DisclosurePanel>
    </Disclosure>
  );
}
