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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Only these are echoed back in the auto-reply (must match the form's options)
const KNOWN_PROJECT_TYPES = [
  "Website Development",
  "Mobile App Development",
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Vendor Credit Solutions",
  "Custom Software / Other",
];

const WHATSAPP_URL = "https://wa.me/923172891792";

interface AutoReplyInput {
  apiKey: string;
  fromEmail: string;
  adminEmail: string;
  fullName: unknown;
  email: unknown;
  projectType: unknown;
}

// Confirmation email to the person who submitted the form.
// Deliberately echoes only a short first name and a known project type (never the
// free-text message), so the form can't be abused to send arbitrary text to others.
async function sendClientAutoReply({
  apiKey,
  fromEmail,
  adminEmail,
  fullName,
  email,
  projectType,
}: AutoReplyInput) {
  if (typeof email !== "string" || !EMAIL_RE.test(email)) return;

  const firstName = escapeHtml(String(fullName).trim().split(/\s+/)[0].slice(0, 30));
  const projectLine =
    typeof projectType === "string" && KNOWN_PROJECT_TYPES.includes(projectType)
      ? ` about <strong>${escapeHtml(projectType)}</strong>`
      : "";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [email],
        reply_to: adminEmail,
        subject: "We've received your message | Runtime Services",
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 580px; margin: 0 auto; padding: 32px 28px; background: #ffffff; color: #1e293b; border-radius: 16px; border: 1px solid #e2e8f0;">
            <div style="margin-bottom: 24px;">
              <span style="font-size: 18px; font-weight: 800; color: #0f172a;">Runtime</span>
              <span style="font-size: 18px; font-weight: 800; color: #2ebd59;">Services</span>
            </div>

            <h1 style="font-size: 22px; font-weight: 800; color: #0f172a; margin: 0 0 16px 0;">Thanks for reaching out, ${firstName}!</h1>

            <p style="font-size: 15px; line-height: 1.65; color: #334155; margin: 0 0 24px 0;">
              We've received your inquiry${projectLine}. A member of our team will read it and get back to you within <strong>24 hours</strong>.
            </p>

            <div style="background: #f5f6ff; border: 1px solid #e0e3fb; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
              <p style="margin: 0 0 12px 0; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #4f46e5;">What happens next</p>
              <p style="margin: 0 0 8px 0; font-size: 14px; color: #334155;"><strong style="color: #4f46e5;">1.</strong> We reply within 24 hours</p>
              <p style="margin: 0 0 8px 0; font-size: 14px; color: #334155;"><strong style="color: #4f46e5;">2.</strong> Free discovery call to discuss your goals</p>
              <p style="margin: 0; font-size: 14px; color: #334155;"><strong style="color: #4f46e5;">3.</strong> A clear proposal and timeline, with no obligation</p>
            </div>

            <p style="font-size: 15px; line-height: 1.65; color: #334155; margin: 0 0 24px 0;">
              Need a faster answer? Message us on
              <a href="${WHATSAPP_URL}" style="color: #16a34a; font-weight: 600; text-decoration: none;">WhatsApp</a>
              or simply reply to this email.
            </p>

            <p style="font-size: 15px; color: #334155; margin: 0;">
              Best regards,<br />
              <strong>The Runtime Services Team</strong><br />
              <a href="https://www.runtimeservices.online" style="color: #4f46e5; text-decoration: none;">runtimeservices.online</a>
            </p>

            <div style="margin-top: 28px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8;">
              You're receiving this because you submitted the contact form on runtimeservices.online. If this wasn't you, you can safely ignore this email.
            </div>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      console.error("Auto-reply failed:", res.status, await res.json().catch(() => null));
    }
  } catch (err: unknown) {
    console.error("Auto-reply unexpected error:", err);
  }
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
    const defaultFrom = "Runtime Services Contact <onboarding@resend.dev>";
    const configuredFrom = process.env.CONTACT_FROM_EMAIL;
    let fromEmail = configuredFrom || defaultFrom;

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

    const emailHtml = `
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
    `;

    const sendLeadEmail = async (sender: string) => {
      return fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          from: sender,
          to: [adminEmail],
          reply_to: email,
          subject: `New Lead: [${projectType || "General Inquiry"}] from ${fullName}`,
          html: emailHtml,
        }),
      });
    };

    // Send email using Resend REST API (no extra npm packages required)
    let response = await sendLeadEmail(fromEmail);
    let data = await response.json();

    // If configured domain failed (e.g. 403 Forbidden because custom domain is not yet verified in Resend),
    // automatically fallback to Resend's default verified sandbox domain so the lead is never lost.
    if (!response.ok && fromEmail !== defaultFrom) {
      console.warn(
        `Failed to send from '${fromEmail}' (${response.status}). Retrying with fallback '${defaultFrom}'...`,
        data
      );
      fromEmail = defaultFrom;
      response = await sendLeadEmail(defaultFrom);
      data = await response.json();
    }

    if (!response.ok) {
      console.error("Resend API error:", response.status, data);
      return NextResponse.json({ error: SEND_FAILED_MESSAGE }, { status: 502 });
    }

    // Lead is delivered; now confirm receipt to the client if using a custom verified domain.
    // Note: Resend's sandbox domain (onboarding@resend.dev) restricts delivery to account owner only.
    if (!fromEmail.includes("resend.dev")) {
      await sendClientAutoReply({ apiKey, fromEmail, adminEmail, fullName, email, projectType });
    }

    return NextResponse.json({ success: true, id: data.id });
  } catch (err: unknown) {
    console.error("Contact API route unexpected error:", err);
    return NextResponse.json({ error: SEND_FAILED_MESSAGE }, { status: 500 });
  }
}
