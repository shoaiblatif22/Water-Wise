import { CheckCircleIcon, ExclamationTriangleIcon, QuestionMarkCircleIcon } from "@heroicons/react/16/solid";
import { COMPLIANCE_STYLES, RISK_STYLES, type ComplianceLevel, type RiskLevel } from "@/lib/compliance";
import { cx } from "@/lib/cx";

const BADGE = "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset";

export function ComplianceBadge({ level }: { level: ComplianceLevel }) {
  const style = COMPLIANCE_STYLES[level];
  return (
    <span className={cx(BADGE, style.badge)}>
      <span aria-hidden="true" className={cx("size-2 rounded-full", style.dot)} />
      {style.label}
    </span>
  );
}

const RISK_ICONS = {
  normal: CheckCircleIcon,
  increased: ExclamationTriangleIcon,
  unknown: QuestionMarkCircleIcon,
} as const;

export function RiskBadge({ level }: { level: RiskLevel }) {
  const Icon = RISK_ICONS[level];
  return (
    <span className={cx(BADGE, RISK_STYLES[level].badge)}>
      <Icon aria-hidden="true" className="size-3.5" />
      {RISK_STYLES[level].label}
    </span>
  );
}
