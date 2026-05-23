import { NextRequest, NextResponse } from "next/server";
import { articles } from "@/lib/content";

export function GET(request: NextRequest) {
  const section = request.nextUrl.searchParams.get("section");
  const category = request.nextUrl.searchParams.get("category");

  const filtered = articles.filter((article) => {
    if (section && article.section !== section) {
      return false;
    }

    if (category && article.category !== category) {
      return false;
    }

    return true;
  });

  return NextResponse.json({ articles: filtered });
}
