import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

/** Escape text so user input can't inject markup into the HTML email. */
function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/** Read a field as a trimmed string, capped to a maximum length. */
function field(body: Record<string, unknown>, key: string, max: number): string {
    const v = body[key];
    return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

/**
 * Best-effort rate limit: 5 messages per visitor per 10 minutes. In-memory, so
 * it resets when the serverless instance recycles — enough to stop casual floods.
 */
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) hits.clear(); // keep memory bounded
    return recent.length > RATE_LIMIT;
}

/** Humans take a few seconds to fill the form; bots submit instantly. */
const MIN_FILL_MS = 3000;

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;

export async function POST(req: Request) {
    try {
        let body: Record<string, unknown>;
        try {
            const parsed = await req.json();
            body = parsed && typeof parsed === 'object' ? parsed : {};
        } catch {
            return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
        }

        const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
        if (rateLimited(ip)) {
            return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 });
        }

        // Spam traps: honeypot filled, or submitted faster than a person could type.
        // Reply OK so bots don't learn they were caught, but send nothing.
        const honeypot = typeof body.website === 'string' && body.website.trim() !== '';
        const elapsed = typeof body.elapsedMs === 'number' ? body.elapsedMs : 0;
        if (honeypot || elapsed < MIN_FILL_MS) {
            return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
        }

        // Same rules as the form, enforced server-side
        const raw = {
            name: field(body, 'name', 100),
            email: field(body, 'email', 254),
            company: field(body, 'company', 150),
            phone: field(body, 'phone', 40),
            service: field(body, 'service', 80),
            message: field(body, 'message', 5000),
        };
        if (!raw.name || !raw.service || raw.message.length < 5 || !EMAIL_RE.test(raw.email)) {
            return NextResponse.json({ error: 'Please fill in all required fields correctly' }, { status: 400 });
        }

        // Escaped copies for the HTML body
        const name = escapeHtml(raw.name);
        const email = escapeHtml(raw.email);
        const company = escapeHtml(raw.company);
        const phone = escapeHtml(raw.phone);
        const service = escapeHtml(raw.service);
        const message = escapeHtml(raw.message);

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        });

        const mailOptions = {
            from: process.env.GMAIL_USER,
            to: process.env.GMAIL_USER, // Sending to yourself
            replyTo: raw.email,
            subject: `New Contact Form Submission - Synapse Digital`,
            text: [
                `Name: ${raw.name}`,
                `Email: ${raw.email}`,
                `Company: ${raw.company || 'Not provided'}`,
                `Phone: ${raw.phone || 'Not provided'}`,
                `Service: ${raw.service}`,
                '',
                raw.message,
            ].join("\n"),
            html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #E2E8F0; background-color: #0F172A; margin: 0; padding: 0; }
              .container { max-width: 600px; margin: 0 auto; background-color: #1E293B; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
              .header { background-color: #0F172A; padding: 32px 24px; text-align: center; border-bottom: 2px solid #00C2FF; }
              .header h1 { margin: 0; color: #FFFFFF; font-size: 24px; font-weight: 700; }
              .header span { color: #00C2FF; }
              .content { padding: 32px 24px; }
              .field { margin-bottom: 24px; }
              .field-label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #94A3B8; font-weight: 600; margin-bottom: 4px; }
              .field-value { font-size: 16px; color: #F8FAFC; font-weight: 500; }
              .message-box { background-color: #0F172A; border-radius: 8px; padding: 20px; border: 1px solid #334155; margin-top: 8px; }
              .footer { background-color: #0F172A; padding: 24px; text-align: center; font-size: 12px; color: #64748B; border-top: 1px solid #334155; }
              .highlight { color: #00C2FF; }
            </style>
          </head>
          <body>
            <div style="padding: 20px;">
              <div class="container">
                <div class="header">
                  <h1>Synapse <span>Digital</span></h1>
                </div>
                
                <div class="content">
                  <div style="margin-bottom: 32px; text-align: center;">
                    <h2 style="margin: 0; color: #F8FAFC; font-size: 20px;">New Inquiry Received</h2>
                    <p style="margin: 8px 0 0; color: #94A3B8;">A new contact form submission has arrived.</p>
                  </div>

                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                    <div class="field">
                      <div class="field-label">Name</div>
                      <div class="field-value">${name}</div>
                    </div>
                    <div class="field">
                      <div class="field-label">Email</div>
                      <div class="field-value"><a href="mailto:${encodeURIComponent(raw.email)}" style="color: #00C2FF; text-decoration: none;">${email}</a></div>
                    </div>
                  </div>

                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                    <div class="field">
                      <div class="field-label">Company</div>
                      <div class="field-value">${company || '<span style="color: #64748B;">Not provided</span>'}</div>
                    </div>
                    <div class="field">
                      <div class="field-label">Phone</div>
                      <div class="field-value">${phone || '<span style="color: #64748B;">Not provided</span>'}</div>
                    </div>
                  </div>

                  <div class="field">
                    <div class="field-label">Service Interest</div>
                    <div class="field-value" style="color: #00C2FF;">${service}</div>
                  </div>

                  <div class="field">
                    <div class="field-label">Message</div>
                    <div class="message-box">
                      <div class="field-value" style="white-space: pre-wrap;">${message}</div>
                    </div>
                  </div>
                </div>

                <div class="footer">
                  <p>&copy; ${new Date().getFullYear()} Synapse Digital. All rights reserved.</p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }
}
