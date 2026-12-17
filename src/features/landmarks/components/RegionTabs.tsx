import { REGION_FILTERS } from "../constants";
import type { RegionFilter } from "../types";

interface RegionTabsProps {
  value: RegionFilter;
  onChange: (value: RegionFilter) => void;
}

export function RegionTabs({ value, onChange }: RegionTabsProps) {
  return (
    <div className="region-tabs" role="group" aria-label="Filter by continent">
      {REGION_FILTERS.map((filter) => {
        const isActive = filter.value === value;

        return (
          <button
            key={filter.value}
            className={`region-tabs-item${isActive ? " is-active" : ""}`}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filter.value)}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
