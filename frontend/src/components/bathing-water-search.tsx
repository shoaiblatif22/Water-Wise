"use client";

import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions, Field, Label } from "@headlessui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { COMPLIANCE_STYLES, complianceLevel } from "@/lib/compliance";
import { cx } from "@/lib/cx";
import type { BathingWater } from "@/lib/types";

const MAX_RESULTS = 8;

/** Finds a bathing water by name and opens its page. */
export function BathingWaterSearch({ bathingWaters, disabled = false }: { bathingWaters: BathingWater[]; disabled?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const results = search
    ? bathingWaters.filter((water) => water.name.toLowerCase().includes(search)).slice(0, MAX_RESULTS)
    : [];

  return (
    <Field className="w-full lg:max-w-sm" disabled={disabled}>
      <Label className="sr-only">Search bathing waters</Label>
      <Combobox<BathingWater | null>
        value={null}
        onChange={(water) => {
          if (water) router.push(`/bathing-waters/${water.eubwidNotation}`);
        }}
        onClose={() => setQuery("")}
      >
        <div className="relative">
          <MagnifyingGlassIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-slate-400"
          />
          <ComboboxInput
            placeholder="Search by beach, bay or lake"
            autoComplete="off"
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-full border-0 bg-slate-100 py-2.5 pr-4 pl-11 text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:outline-2 focus:outline-sky-500 data-disabled:cursor-not-allowed data-disabled:opacity-60"
          />
        </div>
        <ComboboxOptions
          anchor="bottom start"
          className="z-50 w-(--input-width) rounded-xl bg-white p-1 shadow-lg ring-1 ring-slate-900/10 [--anchor-gap:--spacing(2)] empty:invisible"
        >
          {results.map((water) => (
            <ComboboxOption
              key={water.eubwidNotation}
              value={water}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 data-focus:bg-sky-50 data-focus:text-sky-900"
            >
              <span aria-hidden="true" className={cx("size-2.5 shrink-0 rounded-full", COMPLIANCE_STYLES[complianceLevel(water)].dot)} />
              <span className="truncate">{water.name}</span>
            </ComboboxOption>
          ))}
          {search && results.length === 0 && (
            <div className="px-3 py-2 text-sm text-slate-500">No bathing waters match &ldquo;{query.trim()}&rdquo;</div>
          )}
        </ComboboxOptions>
      </Combobox>
    </Field>
  );
}
