import Image from "next/image";

import type { Profile } from "../types";
import styles from "./ProfileCard.module.scss";

interface ProfileCardProps {
  profile: Profile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <article className={styles.card}>
      <Image className={styles.image} src={profile.image} alt="" width={108} height={108} />
      <h3 className={styles.title}>{profile.title}</h3>
      <p className={styles.description}>{profile.description}</p>
      <a className={styles.link} href={profile.href}>
        Learn more<span className="visually-hidden"> about {profile.title}</span>
      </a>
    </article>
  );
}
