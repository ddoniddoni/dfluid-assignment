import { LandmarkSection } from "@/features/landmarks";
import { NewsletterSection } from "@/features/newsletter";
import { ProfileSection } from "@/features/profiles";

export default function Home() {
  return (
    <main>
      <ProfileSection />
      <NewsletterSection />
      <LandmarkSection />
    </main>
  );
}
