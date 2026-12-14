import { parseTimestamp } from "./format";
import type { BathingWater } from "./types";

export const COMPLIANCE_LEVELS = ["Excellent", "Good", "Sufficient", "Poor", "Closed", "Unclassified"] as const;
export type ComplianceLevel = (typeof COMPLIANCE_LEVELS)[number];

interface ComplianceStyle {
  /** Text for the rating badge */
  label: string;
  description: string;
  /** Background colour for dots and map markers */
  dot: string;
  /** Colours for the rating badge */
  badge: string;
}

export const COMPLIANCE_STYLES: Record<ComplianceLevel, ComplianceStyle> = {
  Excellent: {
    label: "Excellent water quality",
    description: "The highest, cleanest class of water quality.",
    dot: "bg-emerald-500",
    badge: "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
  },
  Good: {
    label: "Good water quality",
    description: "Generally good water quality.",
    dot: "bg-sky-500",
    badge: "bg-sky-50 text-sky-800 ring-sky-600/20",
  },
  Sufficient: {
    label: "Sufficient water quality",
    description: "The water meets the minimum standard.",
    dot: "bg-amber-400",
    badge: "bg-amber-50 text-amber-800 ring-amber-600/20",
  },
  Poor: {
    label: "Poor water quality",
    description: "The water has not met the minimum standard, and bathing is advised against.",
    dot: "bg-rose-500",
    badge: "bg-rose-50 text-rose-800 ring-rose-600/20",
  },
  Closed: {
    label: "Closed",
    description: "Closed at its last assessment, so it has no rating.",
    dot: "bg-slate-700",
    badge: "bg-slate-100 text-slate-800 ring-slate-600/20",
  },
  Unclassified: {
    label: "Not yet rated",
    description: "Not rated yet, usually because the site was designated recently.",
    dot: "bg-slate-400",
    badge: "bg-slate-100 text-slate-700 ring-slate-500/20",
  },
};

export function complianceLevel(bathingWater: Pick<BathingWater, "latestComplianceAssessment">): ComplianceLevel {
  const assessment = bathingWater.latestComplianceAssessment;
  return COMPLIANCE_LEVELS.find((level) => level === assessment) ?? "Unclassified";
}

export const RISK_LEVELS = ["normal", "increased", "unknown"] as const;
export type RiskLevel = (typeof RISK_LEVELS)[number];

interface RiskStyle {
  label: string;
  description: string;
  badge: string;
}

export const RISK_STYLES: Record<RiskLevel, RiskStyle> = {
  normal: {
    label: "Normal pollution risk",
    description: "No increased risk of pollution is forecast.",
    badge: "bg-teal-50 text-teal-800 ring-teal-600/20",
  },
  increased: {
    label: "Increased pollution risk",
    description: "Pollution is more likely than usual, often after heavy rain. Consider swimming another day.",
    badge: "bg-orange-50 text-orange-800 ring-orange-600/20",
  },
  unknown: {
    label: "No risk forecast",
    description: "There's no current pollution risk forecast for this site, so check local conditions before you swim.",
    badge: "bg-slate-100 text-slate-700 ring-slate-500/20",
  },
};

type Forecast = Pick<BathingWater, "latestRiskPredictionLevel" | "latestRiskPredictionExpiresAt">;

/**
 * A bathing water's pollution risk as of `now`. A forecast stops counting once it
 * expires: out of season, the latest one can be months old.
 */
export function riskLevel(bathingWater: Forecast, now: Date): RiskLevel {
  const level = bathingWater.latestRiskPredictionLevel?.toLowerCase();
  if ((level !== "normal" && level !== "increased") || forecastHasExpired(bathingWater, now)) {
    return "unknown";
  }
  return level;
}

/** Whether the latest forecast had expired by `now`. One without a readable expiry time never does. */
export function forecastHasExpired(bathingWater: Pick<Forecast, "latestRiskPredictionExpiresAt">, now: Date): boolean {
  const expiresAt = bathingWater.latestRiskPredictionExpiresAt;
  const expiry = expiresAt ? parseTimestamp(expiresAt) : null;
  return expiry !== null && expiry.getTime() <= now.getTime();
}
