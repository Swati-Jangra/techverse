import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>TechVerse</h3>
          <p>
            Technology journalism with a practical lens across AI, hardware,
            software, and creator-focused buying advice.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/news-updates">News & Updates</Link>
          <Link href="/product-reviews">Product Reviews</Link>
          <Link href="/software-hub">Software Hub</Link>
          <Link href="/youtube-channel">YouTube Channel</Link>
        </div>
        <div>
          <h4>Help</h4>
          <Link href="/buying-guides">Buying Guides</Link>
          <Link href="/tutorials-how-to">Tutorials & How-To</Link>
          <Link href="/community">Community</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
