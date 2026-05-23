import { NextResponse } from "next/server";
import { communityPosts, deals, getFeaturedArticles, navSections, videos } from "@/lib/content";

export function GET() {
  return NextResponse.json({
    featured: getFeaturedArticles(),
    sections: navSections.filter((item) => item.slug),
    deals,
    videos,
    community: communityPosts
  });
}
