import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container page-stack narrow-page">
      <section className="page-hero card">
        <p className="eyebrow">404</p>
        <h1>That page is not in this timeline.</h1>
        <p>
          The content may have moved, or the link might be incomplete. Head back
          to the homepage and continue exploring TechVerse.
        </p>
        <div className="hero-actions">
          <Link href="/" className="button button-primary">
            Go Home
          </Link>
        </div>
      </section>
    </main>
  );
}
