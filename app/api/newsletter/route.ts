import { NextRequest, NextResponse } from "next/server";
import { addNewsletterSubscription } from "@/lib/store";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const email = String(body.email ?? "").trim();

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  return NextResponse.json(addNewsletterSubscription(email), { status: 201 });
}
