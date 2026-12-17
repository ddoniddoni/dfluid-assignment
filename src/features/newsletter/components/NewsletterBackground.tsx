import styles from "./NewsletterBackground.module.scss";

/**
 * 배경 이미지 + 검정 50% 오버레이.
 * 이미지 API 연동과 "같은 브라우저에서 고정" 저장 방식(쿠키 / localStorage)은 결정 후 구현한다.
 */
export function NewsletterBackground() {
  return <div className={styles.background} aria-hidden="true" />;
}
