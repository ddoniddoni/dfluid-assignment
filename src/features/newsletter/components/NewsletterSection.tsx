import { NewsletterBackground } from "./NewsletterBackground";
import { NewsletterForm } from "./NewsletterForm";
import styles from "./NewsletterSection.module.scss";

export function NewsletterSection() {
  return (
    <section className={styles.section} aria-labelledby="newsletter-section-title">
      <NewsletterBackground />
      <div className={`${styles.content} container`}>
        <h2 id="newsletter-section-title" className={styles.title}>
          Sed ut perspiciatis unde omnis
        </h2>
        <p className={styles.description}>
          There are many variations of passages of Lorem Ipsum available, but the
          majority have suffered alteration in some form, by injected humour, or
          randomised words which don&apos;t look even slightly believable. If you are
          going to use a passage of Lorem Ipsum, you need to be sure there isn&apos;t
          anything embarrassing hidden in the middle of text. All the Lorem Ipsum
          generators on the Internet tend to repeat predefined chunks as necessary.
        </p>
        <hr className={styles.divider} />
        <p className={styles.caption}>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
          doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore.
        </p>
        <NewsletterForm />
      </div>
    </section>
  );
}
