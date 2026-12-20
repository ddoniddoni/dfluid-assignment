import { type CSSProperties, useId } from "react";

import { YEAR_STOPS } from "../constants";
import type { YearRange } from "../types";
import styles from "./YearRangeSlider.module.scss";

interface YearRangeSliderProps {
  value: YearRange;
  onChange: (value: YearRange) => void;
}

const LAST_INDEX = YEAR_STOPS.length - 1;

export function YearRangeSlider({ value, onChange }: YearRangeSliderProps) {
  const from = YEAR_STOPS.indexOf(value[0]);
  const to = YEAR_STOPS.indexOf(value[1]);
  const fromId = useId();
  const toId = useId();

  const moveFrom = (index: number) => onChange([YEAR_STOPS[Math.min(index, to - 1)], value[1]]);
  const moveTo = (index: number) => onChange([value[0], YEAR_STOPS[Math.max(index, from + 1)]]);

  const selectStop = (index: number) => {
    if (index > from) moveTo(index);
    else if (index < from) moveFrom(index);
  };

  return (
    <fieldset className={styles.slider}>
      <legend className="visually-hidden">Year</legend>

      <div
        className={styles.range}
        style={{ "--from": from / LAST_INDEX, "--to": to / LAST_INDEX } as CSSProperties}
      >
        {YEAR_STOPS.map((year, index) => (
          <span
            key={year}
            className={styles.stop}
            style={{ "--position": index / LAST_INDEX } as CSSProperties}
            data-selected={(index >= from && index <= to) || undefined}
            aria-hidden="true"
            onClick={() => selectStop(index)}
          >
            {year}
          </span>
        ))}

        <label className="visually-hidden" htmlFor={fromId}>
          Start year
        </label>
        <input
          id={fromId}
          className={styles.input}
          type="range"
          min={0}
          max={LAST_INDEX}
          value={from}
          aria-valuetext={String(value[0])}
          onChange={(event) => moveFrom(Number(event.target.value))}
        />

        <label className="visually-hidden" htmlFor={toId}>
          End year
        </label>
        <input
          id={toId}
          className={styles.input}
          type="range"
          min={0}
          max={LAST_INDEX}
          value={to}
          aria-valuetext={String(value[1])}
          onChange={(event) => moveTo(Number(event.target.value))}
        />
      </div>
    </fieldset>
  );
}
