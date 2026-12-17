"use client";

import { useState } from "react";

import { DEFAULT_YEAR_RANGE } from "../constants";
import type { Landmark, RegionFilter, YearRange } from "../types";
import { filterLandmarks } from "../utils";
import { LandmarkCard } from "./LandmarkCard";
import { RegionTabs } from "./RegionTabs";
import { YearRangeSlider } from "./YearRangeSlider";

interface LandmarkExplorerProps {
  landmarks: readonly Landmark[];
}

export function LandmarkExplorer({ landmarks }: LandmarkExplorerProps) {
  const [region, setRegion] = useState<RegionFilter>("all");
  const [yearRange, setYearRange] = useState<YearRange>(DEFAULT_YEAR_RANGE);

  const visibleLandmarks = filterLandmarks(landmarks, region, yearRange);

  return (
    <>
      <div className="landmark-filters">
        <RegionTabs value={region} onChange={setRegion} />
        <YearRangeSlider value={yearRange} onChange={setYearRange} />
      </div>
      {visibleLandmarks.length > 0 ? (
        <ul className="landmark-grid">
          {visibleLandmarks.map((landmark) => (
            <li key={landmark.id}>
              <LandmarkCard landmark={landmark} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="landmark-empty" role="status">
          No places match these filters.
        </p>
      )}
    </>
  );
}
