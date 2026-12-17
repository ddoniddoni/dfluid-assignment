import { LANDMARKS } from "../data";
import { LandmarkExplorer } from "./LandmarkExplorer";
import styles from "./LandmarkSection.module.scss";

export function LandmarkSection() {
  return (
    <section className={styles.section} aria-labelledby="landmark-section-title">
      <div className="container">
        <h2 id="landmark-section-title" className="section-title">
          Duis tincidunt ut ligula vitae mollis.
        </h2>
        <LandmarkExplorer landmarks={LANDMARKS} />
      </div>
    </section>
  );
}
