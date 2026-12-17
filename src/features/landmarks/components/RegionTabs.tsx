import { REGION_FILTERS } from "../constants";
import type { RegionFilter } from "../types";
import styles from "./RegionTabs.module.scss";

interface RegionTabsProps {
  value: RegionFilter;
  onChange: (value: RegionFilter) => void;
}

export function RegionTabs({ value, onChange }: RegionTabsProps) {
  return (
    <div className={styles.tabs} role="group" aria-label="Filter by continent">
      {REGION_FILTERS.map((filter) => (
        // 선택 상태는 aria-pressed로 스타일링한다
        <button
          key={filter.value}
          className={styles.tab}
          type="button"
          aria-pressed={filter.value === value}
          onClick={() => onChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
