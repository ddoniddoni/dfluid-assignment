import { useId } from "react";

import { REGION_FILTERS } from "../constants";
import type { RegionFilter } from "../types";
import styles from "./RegionTabs.module.scss";

interface RegionTabsProps {
  value: RegionFilter;
  onChange: (value: RegionFilter) => void;
}

/**
 * 여러 대륙 중 하나만 고르는 필터라 네이티브 radio 그룹으로 만든다.
 * 방향키 이동·선택 상태 낭독을 브라우저가 처리하고, 탭 모양은 label에 스타일링한다.
 */
export function RegionTabs({ value, onChange }: RegionTabsProps) {
  const name = useId();

  return (
    <fieldset className={styles.tabs}>
      <legend className="visually-hidden">Continent</legend>
      {REGION_FILTERS.map((filter) => (
        <label key={filter.value} className={styles.tab}>
          <input
            className="visually-hidden"
            type="radio"
            name={name}
            value={filter.value}
            checked={filter.value === value}
            onChange={() => onChange(filter.value)}
          />
          {filter.label}
        </label>
      ))}
    </fieldset>
  );
}
