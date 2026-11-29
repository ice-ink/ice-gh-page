import Link from "next/link";
import styles from "./SiteNav.module.css";

export default function SiteNav() {
  return (
    <nav className={styles.nav} aria-label="Primary">
      <Link href="/" className={styles.brand}>
        ICE
      </Link>
      <div className={styles.links}>
        <span className={styles.prompt} aria-hidden="true">
          &gt;
        </span>
        <Link href="/">home</Link>
        <Link href="/blog">blog</Link>
      </div>
    </nav>
  );
}
