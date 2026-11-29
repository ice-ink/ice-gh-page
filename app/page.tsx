import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <p className={styles.brand}>ICE</p>
          <h1>Static site on GitHub Pages</h1>
          <p>
            Built with Next.js static export and deployed via GitHub Actions.
          </p>
        </div>
      </main>
    </div>
  );
}
