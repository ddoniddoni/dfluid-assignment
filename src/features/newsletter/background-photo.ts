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

export async function saveBackgroundPhoto(photo: BackgroundPhoto) {
  (await cookies()).set(COOKIE_NAME, JSON.stringify(photo), {
    httpOnly: true,
    maxAge: ONE_YEAR,
    sameSite: "lax",
  });
}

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
