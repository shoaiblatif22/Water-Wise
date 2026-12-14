/** A designated bathing water. `src/lib/api.ts` converts it from the API's format. */
export interface BathingWater {
  eubwidNotation: string;
  name: string;
  lat: number;
  lon: number;
  latestComplianceAssessment: string | null;
  latestRiskPredictionLevel: string | null;
  latestRiskPredictionExpiresAt: string | null;
}

/** A swimmer's comment on a bathing water. */
export interface Comment {
  id: number;
  content: string;
  author: string | null;
  createdAt: string;
}

/** What a swimmer sends to post a comment. */
export interface NewComment {
  content: string;
  author: string;
}
