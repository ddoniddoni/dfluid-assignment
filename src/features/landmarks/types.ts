export type Region = "asia" | "europe" | "america" | "oceania";

/** 대륙 탭 값: 전체 또는 특정 대륙 */
export type RegionFilter = "all" | Region;

/** [시작 연도, 끝 연도] (양 끝 포함) */
export type YearRange = readonly [number, number];

export interface Landmark {
  id: string;
  country: string;
  name: string;
  year: number;
  region: Region;
  image: string;
  description: string;
}
