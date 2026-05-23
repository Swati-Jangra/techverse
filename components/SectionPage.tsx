import { notFound } from "next/navigation";
import { getArticlesBySection, getSectionBySlug } from "@/lib/content";
import Image from "next/image";
import { SectionFilter } from "@/components/SectionFilter";

export function SectionPage({ slug }: { slug: string }) {
  const section = getSectionBySlug(slug);
  const sectionArticles = getArticlesBySection(slug);

  if (!section) {
    notFound();
  }

  return (
    <main className="container page-stack">
      <section className="section-hero card">
        <div className="section-hero-copy">
          <p className="eyebrow">TechVerse Section</p>
          <h1>{section.title}</h1>
          <p>{section.description}</p>
          <div className="tag-row">
            {section.categories.map((category) => (
              <span key={category} className="tag">
                {category}
              </span>
            ))}
          </div>
        </div>
        <div className="section-hero-image">
          <Image src={section.image} alt={section.title} fill sizes="(max-width: 1080px) 100vw, 40vw" />
        </div>
      </section>

      {sectionArticles.length > 0 ? (
        <SectionFilter categories={section.categories} articles={sectionArticles} />
      ) : (
        <section className="content-grid">
          <div className="empty-state card">
            <h2>Fresh coverage is coming here soon.</h2>
            <p>
              The page structure and API are ready. You can expand this section by
              adding more content entries in <code>/lib/content.ts</code>.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
