"use client";

import { useEffect, useState } from "react";

import type { BackgroundPhoto } from "../types";
import { BackgroundView } from "./BackgroundView";

let request: Promise<BackgroundPhoto | null> | undefined;

async function requestPhoto(): Promise<BackgroundPhoto | null> {
  try {
    const response = await fetch("/api/newsletter-background", { method: "POST" });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export function BackgroundLoader() {
  const [photo, setPhoto] = useState<BackgroundPhoto | null>(null);

  useEffect(() => {
    request ??= requestPhoto();
    request.then(setPhoto);
  }, []);

  return <BackgroundView photo={photo} fadeIn />;
}
