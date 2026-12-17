import type { Landmark, RegionFilter, YearRange } from "./types";

export function filterLandmarks(
  landmarks: readonly Landmark[],
  region: RegionFilter,
  [from, to]: YearRange,
): Landmark[] {
  return landmarks.filter(
    (landmark) =>
      (region === "all" || landmark.region === region) &&
      landmark.year >= from &&
      landmark.year <= to,
  );
}
