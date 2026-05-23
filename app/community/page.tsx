import { CommunityForm } from "@/components/CommunityForm";
import { getSectionBySlug } from "@/lib/content";
import { getCommunityFeed } from "@/lib/store";

export default function CommunityPage() {
  const section = getSectionBySlug("community");
  const posts = getCommunityFeed();

  return (
    <main className="container page-stack">
      <section className="page-hero">
        <p className="eyebrow">Community</p>
        <h1>{section?.title}</h1>
        <p>{section?.description}</p>
      </section>
      <CommunityForm />
      <section className="content-grid">
        {posts.map((post) => (
          <article key={post.id} className="card panel">
            <p className="meta">
              <span>{post.category}</span>
              <span>{post.replies} replies</span>
            </p>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <div className="card-footer">
              <span className="author-label">by {post.author}</span>
              <span>{post.likes ?? 0} likes</span>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
