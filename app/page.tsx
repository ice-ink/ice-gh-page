import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-label="Home">
        <div className={styles.copy}>
          <p className={styles.boot}>sys.boot // ice v0.1</p>
          <h1 className={styles.brand}>ICE</h1>
          <p className={styles.headline}>
            Cold signals from a dark terminal.
          </p>
          <p className={styles.support}>
            Minimal notes, pixel chrome, and static pages that stay online.
          </p>
          <div className={styles.ctas}>
            <Link href="/blog" className={styles.primary}>
              open blog
            </Link>
            <span className={styles.cursor} aria-hidden="true" />
          </div>
        </div>

        <pre className={styles.screen} aria-hidden="true">
{`┌────────────────────┐
│  ICE TERMINAL  v1  │
├────────────────────┤
│  ░░██░░  FROST     │
│  ██░░██  CORE      │
│  ░░██░░  ONLINE    │
│                    │
│  temp: -12°C       │
│  link: stable      │
│  mode: static      │
└────────────────────┘`}
        </pre>
      </section>
    </div>
  );
}
