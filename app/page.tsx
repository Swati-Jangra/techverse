import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SearchPanel } from "@/components/SearchPanel";
import { communityPosts, deals, getFeaturedArticles, getLatestArticles, getTrendingArticles, navSections, videos } from "@/lib/content";
import { formatDate } from "@/lib/format";

export default function HomePage() {
  const featured = getFeaturedArticles();
  const spotlight = featured[0];
  const latest = getLatestArticles(5);
  const trending = getTrendingArticles(4);
  const latestVideo = videos[0];
  const sectionCards = navSections.filter((item) => item.slug).slice(0, 6);
  const quickReads = latest.slice(1, 4);

  return (
    <main className="container page-stack home-page">
      <section className="front-page-grid">
        <div className="lead-story card">
          <div className="lead-story-media">
            <Image src={spotlight.image} alt={spotlight.title} fill priority sizes="(max-width: 1080px) 100vw, 60vw" />
          </div>
          <div className="lead-story-overlay">
            <p className="eyebrow">Lead Story</p>
            <h1>{spotlight.title}</h1>
            <p>{spotlight.excerpt}</p>
            <div className="meta">
              <span>{spotlight.author}</span>
              <span>{formatDate(spotlight.publishedAt)}</span>
              <span>{spotlight.readTime}</span>
            </div>
            <div className="hero-actions">
              <Link href={`/article/${spotlight.slug}`} className="button button-primary">
                Read Feature
              </Link>
              <Link href="/news-updates" className="button button-secondary">
                Browse News
              </Link>
            </div>
          </div>
        </div>

        <aside className="front-sidebar">
          <div className="card sidebar-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Newsline</p>
                <h2>Fresh right now</h2>
              </div>
            </div>
            <div className="mini-list">
              {latest.slice(0, 3).map((article) => (
                <Link key={article.slug} href={`/article/${article.slug}`} className="mini-story">
                  <span>{article.category}</span>
                  <strong>{article.title}</strong>
                  <p>{article.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="card sidebar-panel compact-video">
            <p className="eyebrow">Video Highlight</p>
            <h2>{latestVideo.title}</h2>
            <p>{latestVideo.description}</p>
            <div className="card-footer">
              <span>{latestVideo.duration}</span>
              <span>{latestVideo.views}</span>
            </div>
            <Link href="/youtube-channel" className="text-link">
              Watch channel coverage
            </Link>
          </div>
        </aside>
      </section>

      <section className="quick-strip">
        {quickReads.map((article) => (
          <Link key={article.slug} href={`/article/${article.slug}`} className="quick-card card">
            <p className="eyebrow">{article.category}</p>
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
          </Link>
        ))}
      </section>

      <section className="editorial-layout">
        <div className="card editorial-feature">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Editor’s Briefing</p>
              <h2>What changed this week in tech</h2>
            </div>
            <Link href="/news-updates" className="text-link">
              Open news desk
            </Link>
          </div>
          <div className="mini-list">
            {latest.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="mini-story">
                <span>{article.category}</span>
                <strong>{article.title}</strong>
                <p>{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="card editorial-side">
          <p className="eyebrow">Trending Now</p>
          <h2>Stories readers keep opening</h2>
          <div className="mini-list">
            {trending.map((article, index) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="trend-item">
                <b>0{index + 1}</b>
                <div>
                  <strong>{article.title}</strong>
                  <p>{article.category}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SearchPanel />

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Core Coverage</p>
            <h2>Explore the TechVerse ecosystem</h2>
          </div>
        </div>
        <div className="section-mosaic">
          {sectionCards.map((section) => (
            <Link key={section.slug} href={`/${section.slug}`} className="mosaic-card card">
              <div className="mosaic-media">
                <Image src={section.image} alt={section.title} fill sizes="(max-width: 1080px) 100vw, 33vw" />
              </div>
              <div className="mosaic-copy">
                <h3>{section.title}</h3>
                <p>{section.description}</p>
                <span>{section.categories.length} subcategories</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured Reads</p>
            <h2>News, reviews, guides, and comparisons with real context</h2>
          </div>
        </div>
        <div className="content-grid">
          {featured.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className="video-spotlight card">
        <div className="video-frame">
          <Image src={latestVideo.thumbnail} alt={latestVideo.title} fill sizes="(max-width: 1080px) 100vw, 50vw" />
        </div>
        <div className="video-copy">
          <p className="eyebrow">YouTube Spotlight</p>
          <h2>{latestVideo.title}</h2>
          <p>{latestVideo.description}</p>
          <p className="meta">
            <span>{latestVideo.category}</span>
            <span>{latestVideo.duration}</span>
            <span>{latestVideo.views}</span>
          </p>
          <Link href="/youtube-channel" className="button button-primary">
            Open video hub
          </Link>
        </div>
      </section>

      <section className="three-up">
        <div className="card panel">
          <p className="eyebrow">Deals & Discounts</p>
          <h2>Today’s deal radar</h2>
          <div className="mini-list">
            {deals.map((deal) => (
              <div key={deal.id} className="mini-item">
                <strong>{deal.title}</strong>
                <p>{deal.store} · {deal.savings} · {deal.price}</p>
                <span>{deal.expiresAt}</span>
              </div>
            ))}
          </div>
          <Link href="/deals-discounts" className="text-link">
            Browse all deal categories
          </Link>
        </div>

        <div className="card panel">
          <p className="eyebrow">YouTube Channel</p>
          <h2>Visual-first coverage</h2>
          <div className="mini-list">
            {videos.map((video) => (
              <div key={video.id} className="mini-item">
                <strong>{video.title}</strong>
                <p>{video.category} · {video.duration}</p>
              </div>
            ))}
          </div>
          <Link href="/youtube-channel" className="text-link">
            See latest videos
          </Link>
        </div>

        <div className="card panel">
          <p className="eyebrow">Community</p>
          <h2>Reader-driven discussions</h2>
          <div className="mini-list">
            {communityPosts.map((post) => (
              <div key={post.id} className="mini-item">
                <strong>{post.title}</strong>
                <p>{post.category} · {post.replies} replies · {post.likes} likes</p>
              </div>
            ))}
          </div>
          <Link href="/community" className="text-link">
            Join the discussion
          </Link>
        </div>
      </section>

      <section className="newsletter-shell card">
        <div>
          <p className="eyebrow">Daily Tech Briefing</p>
          <h2>A sharper inbox for people who actually buy and use tech</h2>
          <p>
            Subscribe for fast summaries on AI tools, product reviews, deal alerts,
            and creator hardware worth paying attention to.
          </p>
        </div>
        <NewsletterForm />
      </section>
    </main>
  );
}
