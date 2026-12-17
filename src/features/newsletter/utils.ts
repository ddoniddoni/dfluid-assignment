const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** idle: 입력 전, valid / invalid: 입력값 검증 결과 */
export type EmailStatus = "idle" | "valid" | "invalid";

export function getEmailStatus(value: string): EmailStatus {
  const email = value.trim();

  if (email === "") return "idle";

  return EMAIL_PATTERN.test(email) ? "valid" : "invalid";
}
