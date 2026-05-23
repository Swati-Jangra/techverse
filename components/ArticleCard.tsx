import Image from "next/image";
import Link from "next/link";
import { Article } from "@/lib/types";
import { formatDate } from "@/lib/format";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="article-card card">
      <div className="media-wrap">
        <Image src={article.image} alt={article.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="article-copy">
        <p className="meta">
          <span>{article.category}</span>
          <span>{formatDate(article.publishedAt)}</span>
        </p>
        <h3>
          <Link href={`/article/${article.slug}`}>{article.title}</Link>
        </h3>
        <p>{article.excerpt}</p>
        <div className="card-footer">
          <span>{article.author}</span>
          <span>{article.readTime}</span>
        </div>
      </div>
    </article>
  );
}
