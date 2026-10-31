import { NextResponse } from "next/server";

// Escape user input before inserting it into the email HTML to prevent HTML injection
function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Shown to visitors whenever sending fails; the real cause is logged server-side only
const SEND_FAILED_MESSAGE =
  "We couldn't send your message right now. Please email us directly at runtimeservices24@gmail.com.";

// Basic per-IP rate limit. Kept in server memory, so it applies per server
// instance: it slows down repeated spam but is not a hard global limit.
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (recentSubmissions.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX) {
    recentSubmissions.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  recentSubmissions.set(ip, timestamps);

  // Drop stale entries so the map can't grow forever
  if (recentSubmissions.size > 1000) {
    for (const [key, times] of recentSubmissions) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        recentSubmissions.delete(key);
      }
    }
  }

  return false;
}

export async function POST(req: Request) {
  try {
    const { fullName, email, projectType, budget, message, website } =
      await req.json();

    // Honeypot: "website" is a hidden field real visitors never see or fill in.
    // Bots that fill it get a fake success so they don't retry.
    if (website) {
      return NextResponse.json({ success: true });
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "You've sent several messages in a short time. Please wait a few minutes and try again, or message us on WhatsApp.",
        },
        { status: 429 }
      );
    }

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Name, Email, Message)." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL || "runtimeservices24@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Runtime Services Contact <contact@runtimeservices.online>";

    if (!apiKey) {
      console.error("RESEND_API_KEY is not set in environment variables");
      return NextResponse.json({ error: SEND_FAILED_MESSAGE }, { status: 500 });
    }

    const safe = {
      fullName: escapeHtml(fullName),
      email: escapeHtml(email),
      projectType: escapeHtml(projectType || "General Inquiry"),
      budget: escapeHtml(budget || "Not specified"),
      message: escapeHtml(message),
    };

    // Send email using Resend REST API (no extra npm packages required)
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [adminEmail],
        reply_to: email,
        subject: `New Lead: [${projectType || "General Inquiry"}] from ${fullName}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 28px; background: #070913; color: #f1f5f9; border-radius: 16px; border: 1px solid rgba(99, 102, 241, 0.2);">
            <div style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
              <span style="font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: #6366f1;">Runtime Services</span>
              <h1 style="color: #ffffff; font-size: 22px; font-weight: 800; margin: 8px 0 0 0;">New Project Inquiry</h1>
            </div>

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr>
                <td style="padding: 10px 0; color: #94a3b8; font-size: 13px; font-weight: 600; text-transform: uppercase; width: 140px;">Client Name</td>
                <td style="padding: 10px 0; color: #f8fafc; font-size: 15px; font-weight: 600;">${safe.fullName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94a3b8; font-size: 13px; font-weight: 600; text-transform: uppercase;">Client Email</td>
                <td style="padding: 10px 0; font-size: 15px;">
                  <a href="mailto:${safe.email}" style="color: #60a5fa; text-decoration: none; font-weight: 500;">${safe.email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94a3b8; font-size: 13px; font-weight: 600; text-transform: uppercase;">Project Type</td>
                <td style="padding: 10px 0; font-size: 15px;">
                  <span style="display: inline-block; background: rgba(99, 102, 241, 0.15); color: #a5b4fc; padding: 3px 10px; border-radius: 6px; font-size: 13px; font-weight: 600; border: 1px solid rgba(99, 102, 241, 0.3);">
                    ${safe.projectType}
                  </span>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94a3b8; font-size: 13px; font-weight: 600; text-transform: uppercase;">Budget Range</td>
                <td style="padding: 10px 0; color: #f8fafc; font-size: 15px;">${safe.budget}</td>
              </tr>
            </table>

            <div style="background: #0f1426; padding: 18px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.06); border-left: 4px solid #6366f1;">
              <p style="margin: 0 0 8px 0; color: #94a3b8; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Message Details:</p>
              <p style="margin: 0; color: #e2e8f0; font-size: 14px; line-height: 1.65; white-space: pre-wrap;">${safe.message}</p>
            </div>

            <div style="margin-top: 28px; padding-top: 18px; border-top: 1px solid rgba(255, 255, 255, 0.08); font-size: 12px; color: #64748b; text-align: center;">
              This notification was generated from the contact form at Runtime Services.<br />
              Hit <strong>Reply</strong> to respond directly to <strong>${safe.email}</strong>.
            </div>
          </div>
        `,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Resend API error:", response.status, data);
      return NextResponse.json({ error: SEND_FAILED_MESSAGE }, { status: 502 });
    }

    return NextResponse.json({ success: true, id: data.id });
  } catch (err: unknown) {
    console.error("Contact API route unexpected error:", err);
    return NextResponse.json({ error: SEND_FAILED_MESSAGE }, { status: 500 });
  }
}
