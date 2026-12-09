import { NextResponse } from "next/server";

type Body = { name?: string; email?: string; message?: string; website?: string };

export async function POST(req: Request) {
  let data: Body;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Hidden "website" field: real people leave it empty, bots fill it.
  if (data.website) return NextResponse.json({ ok: true });

  const name = (data.name ?? "").trim().slice(0, 100);
  const email = (data.email ?? "").trim().slice(0, 200);
  const message = (data.message ?? "").trim().slice(0, 3000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return NextResponse.json({ error: "Please fill in all fields correctly." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    return NextResponse.json({ error: "Contact form is not configured yet." }, { status: 500 });
  }

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `New portfolio message from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });
  } catch (err) {
    console.error("[contact] could not reach Resend:", err);
    return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 502 });
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("[contact] Resend returned", res.status, detail.slice(0, 500));
    return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}