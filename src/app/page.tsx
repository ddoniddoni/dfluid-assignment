import { LandmarkSection } from "@/features/landmarks";
import { NewsletterSection } from "@/features/newsletter";
import { ProfileSection } from "@/features/profiles";

export default function Home() {
  return (
    <main>
      <h1 className="visually-hidden">Photos, newsletter and landmarks</h1>
      <ProfileSection />
      <NewsletterSection />
      <LandmarkSection />
    </main>
  );
}
