import Image from "next/image";

import type { Profile } from "../types";

interface ProfileCardProps {
  profile: Profile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <article className="profile-card">
      <Image
        className="profile-card-image"
        src={profile.image}
        alt=""
        width={108}
        height={108}
      />
      <h3 className="profile-card-title">{profile.title}</h3>
      <p className="profile-card-description">{profile.description}</p>
      <a className="profile-card-link" href={profile.href}>
        Learn more<span className="visually-hidden"> about {profile.title}</span>
      </a>
    </article>
  );
}
