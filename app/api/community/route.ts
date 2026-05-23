import { NextRequest, NextResponse } from "next/server";
import { addCommunityPost, getCommunityFeed } from "@/lib/store";

export function GET() {
  return NextResponse.json({ posts: getCommunityFeed() });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const title = String(body.title ?? "").trim();
  const author = String(body.author ?? "").trim();
  const category = String(body.category ?? "Q&A").trim();
  const excerpt = String(body.excerpt ?? "").trim();

  if (!title || !author || !excerpt) {
    return NextResponse.json({ error: "Title, author, and description are required." }, { status: 400 });
  }

  const post = addCommunityPost({
    id: `post-${Date.now()}`,
    title,
    author,
    replies: 0,
    likes: 0,
    category,
    excerpt
  });

  return NextResponse.json({ post }, { status: 201 });
}
