"use client";

import { Checkbox, Fieldset, Legend } from "@headlessui/react";
import { COMPLIANCE_LEVELS, COMPLIANCE_STYLES, type ComplianceLevel } from "@/lib/compliance";
import { cx } from "@/lib/cx";

interface ComplianceFilterProps {
  counts: Record<ComplianceLevel, number>;
  selected: ComplianceLevel[];
  onChange: (selected: ComplianceLevel[]) => void;
}

/** Toggle chips for which water quality ratings to show on the map. */
export function ComplianceFilter({ counts, selected, onChange }: ComplianceFilterProps) {
  const toggle = (level: ComplianceLevel, checked: boolean) =>
    onChange(checked ? COMPLIANCE_LEVELS.filter((l) => l === level || selected.includes(l)) : selected.filter((l) => l !== level));

  return (
    <Fieldset>
      <Legend className="text-sm font-medium text-slate-700">Water quality rating</Legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {COMPLIANCE_LEVELS.map((level) => (
          <Checkbox
            key={level}
            checked={selected.includes(level)}
            onChange={(checked) => toggle(level, checked)}
            aria-label={`${level} (${counts[level]})`}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-slate-500 ring-1 ring-slate-200 transition-colors ring-inset hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 data-checked:bg-slate-900 data-checked:text-white data-checked:ring-slate-900"
          >
            <span aria-hidden="true" className={cx("size-2.5 rounded-full ring-1 ring-white/60", COMPLIANCE_STYLES[level].dot)} />
            {level}
            <span className="text-xs tabular-nums opacity-70">{counts[level]}</span>
          </Checkbox>
        ))}
      </div>
    </Fieldset>
  );
}
