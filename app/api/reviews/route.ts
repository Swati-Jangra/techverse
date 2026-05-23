import { NextResponse } from "next/server";
import { articles } from "@/lib/content";

export function GET() {
  return NextResponse.json({
    reviews: articles.filter((article) => article.section === "product-reviews")
  });
}
