import { NextRequest, NextResponse } from 'next/server';

// Subscribes an email address to the Beehiiv/Mailchimp list via the configured API
export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email || typeof email !== 'string') {
    return NextResponse.json({ error: 'invalid email' }, { status: 400 });
  }

  const apiUrl = process.env.EMAIL_API_URL;
  const apiKey = process.env.EMAIL_API_KEY;

  if (!apiUrl || !apiKey) {
    // Return success in dev so the form is testable without credentials
    return NextResponse.json({ ok: true });
  }

  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'subscription failed' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
