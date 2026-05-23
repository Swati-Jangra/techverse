import Image from "next/image";
import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/content";
import { formatDate } from "@/lib/format";

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="container article-page">
      <article className="article-layout">
        <header className="page-hero">
          <p className="eyebrow">{article.category}</p>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
          <p className="meta">
            <span>{article.author}</span>
            <span>{formatDate(article.publishedAt)}</span>
            <span>{article.readTime}</span>
          </p>
        </header>

        <div className="article-banner">
          <Image src={article.image} alt={article.title} fill priority sizes="100vw" />
        </div>

        <div className="article-body">
          <aside className="key-points card">
            <h2>Key takeaways</h2>
            <ul>
              {article.keyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </aside>

          <div className="article-prose card">
            {article.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
