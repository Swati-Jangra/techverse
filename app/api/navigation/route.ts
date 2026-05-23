import { NextResponse } from "next/server";
import { navSections } from "@/lib/content";

export function GET() {
  return NextResponse.json({ sections: navSections });
}
