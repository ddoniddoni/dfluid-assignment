import { LandmarkSection } from "@/features/landmarks";
import { NewsletterSection } from "@/features/newsletter";
import { ProfileSection } from "@/features/profiles";

export default function Home() {
  return (
    <main>
      {/* 시안에 보이는 페이지 제목이 없어 h1은 화면에서만 숨긴다 (h1 → 섹션 h2 → 카드 h3) */}
      <h1 className="visually-hidden">Photos, newsletter and landmarks</h1>
      <ProfileSection />
      <NewsletterSection />
      <LandmarkSection />
    </main>
  );
}
