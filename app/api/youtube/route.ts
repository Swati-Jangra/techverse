import { NextResponse } from "next/server";
import { videos } from "@/lib/content";

export function GET() {
  return NextResponse.json({ videos });
}
