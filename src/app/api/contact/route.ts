import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
  enquiry?: string;
  website?: string; // honeypot
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "The form data couldn't be read." }, { status: 400 });
  }

  // Bots fill the hidden field; pretend it worked.
  if (body.website) return NextResponse.json({ ok: true });

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "Name, email and message are all needed." }, { status: 400 });
  }
  if (!isEmail(email)) {
    return NextResponse.json({ ok: false, error: "That email address doesn't look right." }, { status: 400 });
  }
  if (message.length > 5000) {
    return NextResponse.json({ ok: false, error: "Keep the message under 5,000 characters." }, { status: 400 });
  }

  const subject = `[nextTide] ${body.enquiry === "role" ? "Hiring enquiry" : "Project enquiry"} from ${name}`;
  const text = `${message}\n\n— ${name} <${email}>${body.company ? `\n${body.company}` : ""}`;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    // Not configured yet: log so you can see submissions in dev.
    console.log("Contact form submission (email not configured):\n", subject, "\n", text);
    return NextResponse.json({ ok: true });
  }

  // Sends via Resend's REST API (no SDK needed). Verify your domain in Resend first.
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "nextTide website <website@nexttide.digital>", // TODO: a verified sender
      to: [to],
      reply_to: email,
      subject,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ ok: false, error: "The message couldn't be sent right now." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
