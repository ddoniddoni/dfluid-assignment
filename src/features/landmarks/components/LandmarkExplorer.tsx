"use client";

import { useLayoutEffect, useRef, useState } from "react";

import { DEFAULT_YEAR_RANGE } from "../constants";
import type { Landmark, RegionFilter, YearRange } from "../types";
import { filterLandmarks } from "../utils";
import { LandmarkCard } from "./LandmarkCard";
import styles from "./LandmarkExplorer.module.scss";
import { RegionTabs } from "./RegionTabs";
import { YearRangeSlider } from "./YearRangeSlider";

interface LandmarkExplorerProps {
  landmarks: readonly Landmark[];
}

export function LandmarkExplorer({ landmarks }: LandmarkExplorerProps) {
  const [region, setRegion] = useState<RegionFilter>("all");
  const [yearRange, setYearRange] = useState<YearRange>(DEFAULT_YEAR_RANGE);

  const visibleLandmarks = filterLandmarks(landmarks, region, yearRange);
  const count = visibleLandmarks.length;

  const scrollerRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 });
  }, [region, yearRange]);

  return (
    <>
      <search className={styles.filters}>
        <RegionTabs value={region} onChange={setRegion} />
        <YearRangeSlider value={yearRange} onChange={setYearRange} />
      </search>

      <p className="visually-hidden" role="status">
        {count === 1 ? "1 place found" : `${count} places found`}
      </p>

      {count > 0 ? (
        <section ref={scrollerRef} className={styles.scroller} aria-label="Places" tabIndex={0}>
          <ul className={styles.list}>
            {visibleLandmarks.map((landmark) => (
              <li key={landmark.id} className={styles.item}>
                <LandmarkCard landmark={landmark} />
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <div className={styles.empty}>
          <p className={styles.message}>No places match these filters.</p>
          <p className={styles.hint}>Try another continent or a wider year range.</p>
        </div>
      )}
    </>
  );
}
