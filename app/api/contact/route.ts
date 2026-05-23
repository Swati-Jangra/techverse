import { NextRequest, NextResponse } from "next/server";
import { addContactMessage } from "@/lib/store";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const topic = String(body.topic ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email.includes("@") || !topic || !message) {
    return NextResponse.json({ error: "Please fill in all contact form fields." }, { status: 400 });
  }

  return NextResponse.json(
    addContactMessage({
      name,
      email,
      topic,
      message,
      createdAt: new Date().toISOString()
    }),
    { status: 201 }
  );
}
