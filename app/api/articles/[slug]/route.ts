import { NextResponse } from "next/server";
import { getArticleBySlug } from "@/lib/content";

export function GET(_: Request, { params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }

  return NextResponse.json({ article });
}
