import { Suspense } from "react";

import { ProfileList, ProfileListFallback } from "./ProfileList";
import styles from "./ProfileSection.module.scss";

export function ProfileSection() {
  return (
    <section className={styles.section} aria-labelledby="profile-section-title">
      <div className="container">
        <h2 id="profile-section-title" className={`section-title ${styles.title}`}>
          Snap photos and share like never before
        </h2>
        {/* 순서는 요청마다 바뀌므로 목록만 동적으로 렌더링한다 */}
        <Suspense fallback={<ProfileListFallback />}>
          <ProfileList />
        </Suspense>
      </div>
    </section>
  );
}
