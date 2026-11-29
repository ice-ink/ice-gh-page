import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPostSlugs } from "@/lib/posts";
import styles from "./page.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  try {
    const post = await getPost(slug);
    return {
      title: post.title,
      description: post.summary,
    };
  } catch {
    return { title: "Not found" };
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  let post;
  try {
    post = await getPost(slug);
  } catch {
    notFound();
  }

  return (
    <main className={styles.main}>
      <p className={styles.back}>
        <Link href="/blog">&lt; blog</Link>
      </p>
      <header className={styles.header}>
        <p className={styles.date}>{post.date}</p>
        <h1 className={styles.title}>{post.title}</h1>
        {post.summary ? <p className={styles.summary}>{post.summary}</p> : null}
      </header>
      <article
        className={styles.article}
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </main>
  );
}
