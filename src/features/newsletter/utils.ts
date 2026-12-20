// 폼 검증 라이브러리 Zod의 기본 이메일 규칙. 영문 주소만 받고, 도메인은 영문 두 글자 이상으로 끝나야 한다
const EMAIL_PATTERN =
  /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;

/** idle: 입력 전, valid / invalid: 입력값 검증 결과 */
export type EmailStatus = "idle" | "valid" | "invalid";

export function getEmailStatus(value: string): EmailStatus {
  const email = value.trim();

  if (email === "") return "idle";

  return EMAIL_PATTERN.test(email) ? "valid" : "invalid";
}
