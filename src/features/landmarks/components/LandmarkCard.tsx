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
        <time className={styles.year} dateTime={String(landmark.year)}>
          {landmark.year}
        </time>
      </header>
      <div className={styles.image}>
        <Image src={landmark.image} alt={title} fill sizes="360px" />
      </div>
      <p className={styles.description}>{landmark.description}</p>
    </article>
  );
}
