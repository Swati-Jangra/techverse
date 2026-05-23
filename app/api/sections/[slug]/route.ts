import { NextResponse } from "next/server";
import { getArticlesBySection, getSectionBySlug } from "@/lib/content";

export function GET(_: Request, { params }: { params: { slug: string } }) {
  const section = getSectionBySlug(params.slug);

  if (!section) {
    return NextResponse.json({ error: "Section not found" }, { status: 404 });
  }

  return NextResponse.json({
    section,
    articles: getArticlesBySection(params.slug)
  });
}
