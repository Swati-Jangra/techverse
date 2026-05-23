import { NextResponse } from "next/server";
import { deals } from "@/lib/content";

export function GET() {
  return NextResponse.json({ deals });
}
