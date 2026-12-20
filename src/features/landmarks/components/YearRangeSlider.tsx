import { type CSSProperties, useId } from "react";

import { YEAR_STOPS } from "../constants";
import type { YearRange } from "../types";
import styles from "./YearRangeSlider.module.scss";

interface YearRangeSliderProps {
  value: YearRange;
  onChange: (value: YearRange) => void;
}

const LAST_INDEX = YEAR_STOPS.length - 1;

/**
 * 눈금(YEAR_STOPS)에만 멈추는 범위 슬라이더. 선택 구간 안의 눈금은 검정, 밖은 회색이다.
 * 기본 range input 2개를 겹쳐 쓰며, input 값은 연도가 아니라 눈금 순번(0, 1, 2…)이다.
 */
export function YearRangeSlider({ value, onChange }: YearRangeSliderProps) {
  const from = YEAR_STOPS.indexOf(value[0]);
  const to = YEAR_STOPS.indexOf(value[1]);
  const fromId = useId();
  const toId = useId();

  // 두 핸들은 항상 한 칸 이상 떨어져 있어 서로 겹치지 않는다
  const moveFrom = (index: number) => onChange([YEAR_STOPS[Math.min(index, to - 1)], value[1]]);
  const moveTo = (index: number) => onChange([value[0], YEAR_STOPS[Math.max(index, from + 1)]]);

  // 시작 연도보다 뒤의 눈금을 누르면 종료 연도가, 앞의 눈금을 누르면 시작 연도가 그 값으로 바뀐다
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
        {/* 마우스용 표시. 키보드와 스크린 리더는 아래 range input을 쓴다 */}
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
          From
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
          To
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
