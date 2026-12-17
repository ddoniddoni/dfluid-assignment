import Image from "next/image";

import type { Landmark } from "../types";
import styles from "./LandmarkCard.module.scss";

interface LandmarkCardProps {
  landmark: Landmark;
}

export function LandmarkCard({ landmark }: LandmarkCardProps) {
  const title = `${landmark.country}, ${landmark.name}`;

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.year}>{landmark.year}</span>
      </header>
      <div className={styles.image}>
        <Image src={landmark.image} alt={title} fill sizes="(min-width: 1680px) 360px, 25vw" />
      </div>
      <p className={styles.description}>{landmark.description}</p>
    </article>
  );
}
