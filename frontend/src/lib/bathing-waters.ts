import { fetchBathingWaters } from "./api";
import { apiUrl } from "./config";
import type { BathingWater } from "./types";

/** Server-side lookup of one bathing water. Resolves to `null` if the API doesn't know it. */
export async function getBathingWater(eubwidNotation: string): Promise<BathingWater | null> {
  const bathingWaters = await fetchBathingWaters(apiUrl());
  return bathingWaters.find((water) => water.eubwidNotation === eubwidNotation) ?? null;
}
