import { NextResponse } from "next/server";
import { getFeaturedArticles } from "@/lib/content";

export function GET() {
  return NextResponse.json({ articles: getFeaturedArticles() });
}
