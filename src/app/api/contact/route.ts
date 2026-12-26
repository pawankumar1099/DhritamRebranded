import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !EMAIL_RE.test(email) || !message) {
      return NextResponse.json(
        { ok: false, message: "Name, valid email, and message are required." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Contact enquiry validated (prototype intake endpoint).",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
