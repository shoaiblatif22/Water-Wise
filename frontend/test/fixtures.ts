import type { BathingWater, Comment } from "@/lib/types";

export const spittal: BathingWater = {
  eubwidNotation: "ukc2102-03600",
  name: "Spittal",
  lat: 55.7568,
  lon: -1.9888,
  latestComplianceAssessment: "Excellent",
  latestRiskPredictionLevel: "normal",
  latestRiskPredictionExpiresAt: "2024-06-22T08:29:00",
};

export const brighton: BathingWater = {
  eubwidNotation: "ukj2203-12345",
  name: "Brighton Central",
  lat: 50.819,
  lon: -0.137,
  latestComplianceAssessment: "Good",
  latestRiskPredictionLevel: "increased",
  latestRiskPredictionExpiresAt: null,
};

export const seahouses: BathingWater = {
  eubwidNotation: "ukc2102-03700",
  name: "Seahouses North",
  lat: 55.58,
  lon: -1.65,
  latestComplianceAssessment: null,
  latestRiskPredictionLevel: null,
  latestRiskPredictionExpiresAt: null,
};

export const bathingWaters = [spittal, brighton, seahouses];

/** Either side of when Spittal's forecast expires: 08:29 UK time (07:29 UTC) on 22 June 2024. */
export const beforeSpittalExpiry = new Date("2024-06-22T07:00:00Z");
export const afterSpittalExpiry = new Date("2024-06-22T08:00:00Z");

export const samComment: Comment = {
  id: 1,
  content: "Freezing but lovely",
  author: "Sam",
  createdAt: "2024-06-22T07:29:00Z",
};

export const anonymousComment: Comment = {
  id: 2,
  content: "Calm and clear",
  author: "",
  createdAt: "2024-06-23T09:00:00Z",
};

/** A bathing water in the API's format. */
export const apiBathingWater = (water: BathingWater) => ({
  eubwid_notation: water.eubwidNotation,
  name: water.name,
  lat: water.lat,
  lon: water.lon,
  latest_compliance_assessment: water.latestComplianceAssessment,
  latest_risk_prediction_level: water.latestRiskPredictionLevel,
  latest_risk_prediction_expires_at: water.latestRiskPredictionExpiresAt,
});

/** A comment in the API's format. */
export const apiComment = (comment: Comment) => ({
  id: comment.id,
  content: comment.content,
  author: comment.author,
  created_at: comment.createdAt,
});
