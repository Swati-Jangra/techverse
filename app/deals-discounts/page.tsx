import Link from "next/link";
import { deals, getSectionBySlug } from "@/lib/content";

export default function DealsDiscountsPage() {
  const section = getSectionBySlug("deals-discounts");

  return (
    <main className="container page-stack">
      <section className="page-hero">
        <p className="eyebrow">Deals & Discounts</p>
        <h1>{section?.title}</h1>
        <p>{section?.description}</p>
        <div className="tag-row">
          {section?.categories.map((category) => (
            <span key={category} className="tag">
              {category}
            </span>
          ))}
        </div>
      </section>
      <section className="content-grid">
        {deals.map((deal) => (
          <article key={deal.id} className="card panel">
            <p className="meta">
              <span>{deal.category}</span>
              <span>{deal.store}</span>
            </p>
            <h2>{deal.title}</h2>
            <p>{deal.savings}</p>
            <strong className="price">{deal.price}</strong>
            <Link href="/contact" className="text-link">
              Request deal coverage
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
