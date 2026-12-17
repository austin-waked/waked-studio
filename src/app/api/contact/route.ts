import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  services?: string[];
  budget?: string;
  message?: string;
  lang?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const message = (body.message || "").trim();

    if (!name || !email || !email.includes("@") || !message) {
      return NextResponse.json(
        { ok: false, error: "Invalid inquiry fields." },
        { status: 400 }
      );
    }

    const inquiry = {
      name,
      email,
      company: (body.company || "").trim(),
      services: Array.isArray(body.services) ? body.services : [],
      budget: body.budget || "Not specified",
      message,
      lang: body.lang || "en",
      receivedAt: new Date().toISOString(),
    };

    // Optional Resend email delivery when RESEND_API_KEY is configured in Vercel env vars
    const resendKey = process.env.RESEND_API_KEY;
    const notifyTo = process.env.CONTACT_TO_EMAIL || "austinwaked@gmail.com";

    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "WAKED Studio <onboarding@resend.dev>",
          to: [notifyTo],
          reply_to: email,
          subject: `New WAKED® Brief: ${name} (${inquiry.budget})`,
          text: [
            `Name: ${inquiry.name}`,
            `Email: ${inquiry.email}`,
            `Company: ${inquiry.company || "-"}`,
            `Services: ${inquiry.services.join(", ") || "-"}`,
            `Budget: ${inquiry.budget}`,
            ``,
            `Message:`,
            inquiry.message,
          ].join("\n"),
        }),
      });
    }

    // Optional webhook (e.g. Make / n8n / Slack / Telegram bot)
    if (process.env.CONTACT_WEBHOOK_URL) {
      await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
    }

    console.info("[WAKED_BRIEF_RECEIVED]", JSON.stringify(inquiry));

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to process brief." },
      { status: 500 }
    );
  }
}
