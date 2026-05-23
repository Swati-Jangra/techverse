import { NextRequest, NextResponse } from "next/server";
import { articles, navSections } from "@/lib/content";

export function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ sections: navSections });
  }

  return NextResponse.json({
    section: navSections.find((item) => item.slug === slug) ?? null,
    articles: articles.filter((item) => item.section === slug)
  });
}
