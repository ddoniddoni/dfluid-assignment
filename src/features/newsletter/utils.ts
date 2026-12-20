const EMAIL_PATTERN =
  /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9](?:[A-Za-z0-9\-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

export type EmailStatus = "idle" | "valid" | "invalid";

export function getEmailStatus(value: string): EmailStatus {
  const email = value.trim();

  if (email === "") return "idle";

  return EMAIL_PATTERN.test(email) ? "valid" : "invalid";
}
