import Link from "next/link";
import { navSections } from "@/lib/content";

export function Header() {
  const primaryLinks = navSections.filter((item) => item.slug);

  return (
    <header className="site-header">
      <div className="container shell">
        <Link href="/" className="brand">
          <span className="brand-mark">TV</span>
          <span>
            <strong>TechVerse</strong>
            <small>News, reviews, tools, and smart buying advice</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Primary">
          {primaryLinks.map((item) => (
            <Link key={item.slug} href={`/${item.slug}`}>
              {item.title}
            </Link>
          ))}
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
