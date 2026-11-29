import Link from "next/link";
import { getPosts } from "@/lib/posts";
import styles from "./page.module.css";

export const metadata = {
  title: "Blog",
};

export default function BlogPage() {
  const posts = getPosts();

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <p className={styles.prompt}>&gt; ls ./blog</p>
        <h1 className={styles.title}>Blog</h1>
        <p className={styles.lead}>Transmissions, newest first.</p>
      </header>

      {posts.length === 0 ? (
        <p className={styles.empty}>No posts yet.</p>
      ) : (
        <ul className={styles.list}>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className={styles.row}>
                <span className={styles.date}>{post.date}</span>
                <span className={styles.postTitle}>{post.title}</span>
                <span className={styles.summary}>{post.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
