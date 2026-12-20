export type Region = "asia" | "europe" | "america" | "oceania";

export type RegionFilter = "all" | Region;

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
