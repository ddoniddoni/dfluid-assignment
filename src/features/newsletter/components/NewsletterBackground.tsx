import { Suspense } from "react";

import { readBackgroundPhoto } from "../background-photo";
import { BackgroundLoader } from "./BackgroundLoader";
import { BackgroundView } from "./BackgroundView";

export function NewsletterBackground() {
  return (
    <Suspense fallback={<BackgroundView photo={null} />}>
      <SavedBackground />
    </Suspense>
  );
}

async function SavedBackground() {
  const photo = await readBackgroundPhoto();

  return photo ? <BackgroundView photo={photo} /> : <BackgroundLoader />;
}
