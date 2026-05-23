import { NextRequest, NextResponse } from "next/server";
import { searchAll } from "@/lib/content";

export function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  return NextResponse.json({ query, results: searchAll(query) });
}
