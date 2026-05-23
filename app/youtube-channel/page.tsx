import Image from "next/image";
import { getSectionBySlug, videos } from "@/lib/content";
import { formatDate } from "@/lib/format";

export default function YouTubeChannelPage() {
  const section = getSectionBySlug("youtube-channel");

  return (
    <main className="container page-stack">
      <section className="page-hero">
        <p className="eyebrow">YouTube Channel</p>
        <h1>{section?.title}</h1>
        <p>{section?.description}</p>
      </section>
      <section className="content-grid">
        {videos.map((video) => (
          <article key={video.id} className="article-card card">
            <div className="media-wrap">
              <Image src={video.thumbnail} alt={video.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
            <div className="article-copy">
              <p className="meta">
                <span>{video.category}</span>
                <span>{formatDate(video.publishedAt)}</span>
              </p>
              <h2>{video.title}</h2>
              <p>{video.description}</p>
              <div className="card-footer">
                <span className="duration">{video.duration}</span>
                <span>{video.views}</span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
