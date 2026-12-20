import type { RegionFilter, YearRange } from "./types";

export const REGION_FILTERS: readonly { value: RegionFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "asia", label: "Asia" },
  { value: "europe", label: "Europe" },
  { value: "america", label: "America" },
  { value: "oceania", label: "Oceania" },
];

export const YEAR_STOPS: readonly number[] = [1000, 1300, 1700, 2000];
export const DEFAULT_YEAR_RANGE: YearRange = [1000, 2000];
