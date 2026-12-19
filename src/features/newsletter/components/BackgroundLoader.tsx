"use client";

import { useEffect, useState } from "react";

import type { BackgroundPhoto } from "../types";
import { BackgroundView } from "./BackgroundView";

// 개발 모드에서 effect가 두 번 실행돼도 요청은 한 번만 보내도록 컴포넌트 밖에 둔다
let request: Promise<BackgroundPhoto | null> | undefined;

async function requestPhoto(): Promise<BackgroundPhoto | null> {
  try {
    const response = await fetch("/api/newsletter-background", { method: "POST" });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

/** 첫 방문용. 사진을 받지 못하면 어두운 바탕색을 그대로 둔다. */
export function BackgroundLoader() {
  const [photo, setPhoto] = useState<BackgroundPhoto | null>(null);

  useEffect(() => {
    request ??= requestPhoto();
    request.then(setPhoto);
  }, []);

  return <BackgroundView photo={photo} fadeIn />;
}
