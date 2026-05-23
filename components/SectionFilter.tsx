"use client";

import { useMemo, useState } from "react";
import { Article } from "@/lib/types";
import { ArticleCard } from "@/components/ArticleCard";

type SectionFilterProps = {
  categories: string[];
  articles: Article[];
};

export function SectionFilter({ categories, articles }: SectionFilterProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") {
      return articles;
    }

    return articles.filter((article) => article.category === activeCategory);
  }, [activeCategory, articles]);

  return (
    <section className="page-stack-inner">
      <div className="filter-row">
        {["All", ...categories].map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-chip ${activeCategory === category ? "active" : ""}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="content-grid">
        {filtered.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}
