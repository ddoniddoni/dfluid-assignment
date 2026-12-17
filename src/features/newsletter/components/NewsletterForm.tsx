"use client";

import Image from "next/image";
import { useId, useState } from "react";

import { getEmailStatus } from "../utils";
import styles from "./NewsletterForm.module.scss";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const status = getEmailStatus(email);
  const isInvalid = status === "invalid";

  const inputId = useId();
  const errorId = useId();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status !== "valid") return;
    // 제출 이후 동작은 시안에 없으므로 별도로 정의한다
  };

  return (
    <form className={styles.form} noValidate onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor={inputId}>
        Subscribe to our newsletter
      </label>
      {/* 테두리 색은 data-status(idle | valid | invalid)로 스타일링한다 */}
      <div className={styles.field} data-status={status}>
        <input
          id={inputId}
          className={styles.input}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={isInvalid}
          aria-describedby={errorId}
        />
        <button className={styles.submit} type="submit" disabled={status !== "valid"}>
          <Image src="/images/icon-send.png" alt="Subscribe" width={32} height={32} />
        </button>
      </div>
      <p id={errorId} className={styles.error} aria-live="polite">
        {isInvalid ? "Please enter a valid email!" : ""}
      </p>
    </form>
  );
}
