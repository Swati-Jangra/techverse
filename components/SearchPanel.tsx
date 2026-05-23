"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type SearchResult = {
  type: "article" | "video";
  slug?: string;
  id?: string;
  title: string;
  excerpt?: string;
  description?: string;
  category: string;
};

export function SearchPanel() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function runSearch() {
      if (!query.trim()) {
        setResults([]);
        return;
      }

      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
        signal: controller.signal
      });
      const payload = await response.json();
      setResults(payload.results);
    }

    const timeout = setTimeout(runSearch, 250);

    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, [query]);

  return (
    <section className="search-panel card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Smart Search</p>
          <h2>Find stories, videos, and guides fast</h2>
        </div>
      </div>
      <input
        className="search-input"
        type="search"
        placeholder="Search AI tools, laptops, Android tips..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {results.length > 0 && (
        <div className="search-results">
          {results.map((result) => (
            <Link
              key={result.slug ?? result.id}
              href={result.type === "article" && result.slug ? `/article/${result.slug}` : "/youtube-channel"}
              className="search-result"
            >
              <span>{result.type}</span>
              <strong>{result.title}</strong>
              <p>{result.excerpt ?? result.description}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
