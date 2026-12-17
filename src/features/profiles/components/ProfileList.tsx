import { io } from "next/cache";

import { shuffle } from "@/lib/shuffle";

import { PROFILES } from "../data";
import { ProfileCard } from "./ProfileCard";

export async function ProfileList() {
  // 프리렌더 결과에 순서가 굳지 않도록, 요청 시점에 섞는다
  await io();
  const profiles = shuffle(PROFILES);

  return (
    <ul className="profile-list">
      {profiles.map((profile) => (
        <li key={profile.id}>
          <ProfileCard profile={profile} />
        </li>
      ))}
    </ul>
  );
}

export function ProfileListFallback() {
  return (
    <ul className="profile-list" aria-hidden="true">
      {PROFILES.map((profile) => (
        <li key={profile.id} className="profile-card is-placeholder" />
      ))}
    </ul>
  );
}
