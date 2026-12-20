import { useId } from "react";

import { REGION_FILTERS } from "../constants";
import type { RegionFilter } from "../types";
import styles from "./RegionTabs.module.scss";

interface RegionTabsProps {
  value: RegionFilter;
  onChange: (value: RegionFilter) => void;
}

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
