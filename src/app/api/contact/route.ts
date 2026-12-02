import { NextResponse } from 'next/server';
import { metric } from '@vercel/functions';

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // Silent anti-spam honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req: Request) {
  const startedAt = performance.now();
  let outcome = 'error';

  try {
    const body = (await req.json()) as ContactPayload;
    const honeypot = (body.website ?? '').trim();
    if (honeypot) {
      outcome = 'honeypot_blocked';
      metric('contact.inquiry', 1, { outcome });
      return NextResponse.json(
        { ok: false, delivered: false, message: 'Submission rejected.' },
        { status: 400 }
      );
    }

    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const subject = (body.subject ?? '').trim();
    const message = (body.message ?? '').trim();

    if (!name || name.length > 120 || !EMAIL_REGEX.test(email) || !message || message.length > 5000) {
      outcome = 'validation_error';
      metric('contact.inquiry', 1, { outcome });
      return NextResponse.json(
        { ok: false, delivered: false, message: 'Please provide a valid name, email address, and message.' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      outcome = 'unconfigured';
      metric('contact.inquiry', 1, { outcome });
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          delivered: false,
          message: 'Direct email delivery is not configured yet (RESEND_API_KEY missing). Using direct mailto/WhatsApp fallback.',
        },
        { status: 503 }
      );
    }

    const fromAddress = process.env.CONTACT_FROM_EMAIL || 'Portfolio Inquiry <onboarding@resend.dev>';
    const toAddress = process.env.CONTACT_TO_EMAIL || 'adityamoitra86@gmail.com';
    const mailSubject = subject ? `[Portfolio] ${subject}` : `[Portfolio] Inquiry from ${name}`;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [toAddress],
        reply_to: email,
        subject: mailSubject,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #e5e7eb">
            <h2 style="margin:0 0 12px;color:#E50914">New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject || 'Direct Portfolio Inquiry')}</p>
            <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0"/>
            <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(message)}</p>
          </div>
        `,
      }),
    });

    if (!resendResponse.ok) {
      outcome = 'provider_error';
      metric('contact.inquiry', 1, { outcome });
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          delivered: false,
          message: 'Email provider rejected the delivery attempt. Please use direct email or WhatsApp below.',
        },
        { status: 502 }
      );
    }

    const data = (await resendResponse.json()) as { id?: string };
    outcome = 'delivered';
    metric('contact.inquiry', 1, { outcome });
    return NextResponse.json({
      ok: true,
      configured: true,
      delivered: true,
      id: data.id ?? null,
    });
  } catch {
    outcome = 'error';
    metric('contact.inquiry', 1, { outcome });
    return NextResponse.json(
      { ok: false, delivered: false, message: 'Unable to dispatch message right now. Please use direct email or WhatsApp.' },
      { status: 500 }
    );
  } finally {
    metric('contact.duration_ms', performance.now() - startedAt, { outcome });
  }
}
