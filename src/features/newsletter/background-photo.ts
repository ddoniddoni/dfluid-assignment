import { cookies } from "next/headers";

import type { BackgroundPhoto } from "./types";

const COOKIE_NAME = "newsletter-background";
const ONE_YEAR = 60 * 60 * 24 * 365;
const REQUEST_TIMEOUT = 5000;

const RANDOM_PHOTO_URL = `https://api.unsplash.com/photos/random?${new URLSearchParams({
  query: "aerial beach",
  orientation: "landscape",
  content_filter: "high",
})}`;

/** 쿠키는 사용자가 고칠 수 있으므로, Unsplash 주소가 맞는지 확인하고 쓴다. */
function isBackgroundPhoto(value: unknown): value is BackgroundPhoto {
  if (typeof value !== "object" || value === null) return false;

  const { src, photographer, photographerUrl } = value as Record<string, unknown>;

  return (
    typeof src === "string" &&
    src.startsWith("https://images.unsplash.com/") &&
    typeof photographer === "string" &&
    typeof photographerUrl === "string" &&
    photographerUrl.startsWith("https://unsplash.com/")
  );
}

/** 이 브라우저에 저장된 배경 사진. 없거나 값이 잘못됐으면 null */
export async function readBackgroundPhoto(): Promise<BackgroundPhoto | null> {
  const saved = (await cookies()).get(COOKIE_NAME)?.value;
  if (!saved) return null;

  try {
    const photo: unknown = JSON.parse(saved);
    return isBackgroundPhoto(photo) ? photo : null;
  } catch {
    return null;
  }
}

/** 쿠키를 쓸 수 있는 곳(라우트 핸들러)에서만 부른다. */
export async function saveBackgroundPhoto(photo: BackgroundPhoto) {
  (await cookies()).set(COOKIE_NAME, JSON.stringify(photo), {
    httpOnly: true,
    maxAge: ONE_YEAR,
    sameSite: "lax",
  });
}

/** Unsplash에서 사진 한 장을 무작위로 받는다. 실패하면(한도 초과, 시간 초과 등) null */
export async function fetchRandomPhoto(): Promise<BackgroundPhoto | null> {
  try {
    const response = await fetch(RANDOM_PHOTO_URL, {
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
        "Accept-Version": "v1",
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT),
    });

    if (!response.ok) {
      console.error(`Unsplash 요청 실패: ${response.status}`);
      return null;
    }

    const data = await response.json();
    const photo = {
      src: data.urls.raw,
      photographer: data.user.name,
      photographerUrl: data.user.links.html,
    };

    return isBackgroundPhoto(photo) ? photo : null;
  } catch (error) {
    console.error("Unsplash 요청 실패:", error);
    return null;
  }
}
