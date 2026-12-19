import { Suspense } from "react";

import { readBackgroundPhoto } from "../background-photo";
import { BackgroundLoader } from "./BackgroundLoader";
import { BackgroundView } from "./BackgroundView";

/**
 * 같은 브라우저에서는 항상 같은 사진을 보여 준다.
 * - 다시 방문: 쿠키에 저장된 사진을 서버에서 바로 그린다
 * - 첫 방문: 서버 컴포넌트는 쿠키를 쓸 수 없어, 클라이언트가 API를 불러 사진을 정한다
 */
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
