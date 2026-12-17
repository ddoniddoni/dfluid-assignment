import Image from "next/image";

import type { Landmark } from "../types";

interface LandmarkCardProps {
  landmark: Landmark;
}

export function LandmarkCard({ landmark }: LandmarkCardProps) {
  const title = `${landmark.country}, ${landmark.name}`;

  return (
    <article className="landmark-card">
      <header className="landmark-card-header">
        <h3 className="landmark-card-title">{title}</h3>
        <span className="landmark-card-year">{landmark.year}</span>
      </header>
      <div className="landmark-card-image">
        <Image src={landmark.image} alt={title} fill sizes="(min-width: 1680px) 360px, 25vw" />
      </div>
      <p className="landmark-card-description">{landmark.description}</p>
    </article>
  );
}
