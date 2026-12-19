"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { useState } from "react";

import type { BackgroundPhoto } from "../types";
import styles from "./NewsletterBackground.module.scss";

const UNSPLASH_REFERRAL = "?utm_source=landing_page_demo&utm_medium=referral";

/** Unsplash는 사진을 자기 주소 그대로 쓰도록 요구하므로, 크기 조절도 Unsplash CDN에 맡긴다. */
function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  return url.href;
}

interface BackgroundViewProps {
  photo: BackgroundPhoto | null;
  /** 사진을 다 받은 뒤 서서히 나타나게 한다 */
  fadeIn?: boolean;
}

export function BackgroundView({ photo, fadeIn = false }: BackgroundViewProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      <div className={styles.background} aria-hidden="true">
        {photo && (
          <Image
            className={styles.image}
            data-loading={(fadeIn && !isLoaded) || undefined}
            onLoad={() => setIsLoaded(true)}
            loader={unsplashLoader}
            src={photo.src}
            alt=""
            fill
            // 모바일은 섹션이 세로로 길어, 가로 사진이 화면 폭보다 크게 확대된다
            sizes="(max-width: 767px) 300vw, 100vw"
          />
        )}
      </div>
      {photo && (
        <p className={styles.credit}>
          Photo by <a href={photo.photographerUrl + UNSPLASH_REFERRAL}>{photo.photographer}</a> on{" "}
          <a href={`https://unsplash.com/${UNSPLASH_REFERRAL}`}>Unsplash</a>
        </p>
      )}
    </>
  );
}
