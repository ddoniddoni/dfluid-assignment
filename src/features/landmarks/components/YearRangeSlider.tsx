import { YEAR_MAX, YEAR_MIN } from "../constants";
import type { YearRange } from "../types";
import styles from "./YearRangeSlider.module.scss";

interface YearRangeSliderProps {
  value: YearRange;
  onChange: (value: YearRange) => void;
}

/** 기본 range input 2개를 겹쳐 쓴다. 손잡이 표시와 스타일은 이후 시안에 맞춘다. */
export function YearRangeSlider({ value, onChange }: YearRangeSliderProps) {
  const [from, to] = value;

  return (
    <div className={styles.slider} role="group" aria-label="Filter by year">
      <input
        className={styles.input}
        type="range"
        min={YEAR_MIN}
        max={YEAR_MAX}
        value={from}
        aria-label="From year"
        onChange={(event) => onChange([Math.min(Number(event.target.value), to), to])}
      />
      <input
        className={styles.input}
        type="range"
        min={YEAR_MIN}
        max={YEAR_MAX}
        value={to}
        aria-label="To year"
        onChange={(event) => onChange([from, Math.max(Number(event.target.value), from)])}
      />
    </div>
  );
}
