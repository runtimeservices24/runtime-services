import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { fullName, email, projectType, budget, message } = await req.json();

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Name, Email, Message)." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL || "runtimeservices24@gmail.com";

    if (!apiKey) {
      console.warn("RESEND_API_KEY is missing in environment variables (.env.local)");
      return NextResponse.json(
        {
          error:
            "RESEND_API_KEY is not configured in .env.local. Please add your Resend API key to start receiving emails.",
        },
        { status: 500 }
      );
    }

    // Send email using Resend REST API (no extra npm packages required)
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "Runtime Services Contact <onboarding@resend.dev>",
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
                <td style="padding: 10px 0; color: #f8fafc; font-size: 15px; font-weight: 600;">${fullName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94a3b8; font-size: 13px; font-weight: 600; text-transform: uppercase;">Client Email</td>
                <td style="padding: 10px 0; font-size: 15px;">
                  <a href="mailto:${email}" style="color: #60a5fa; text-decoration: none; font-weight: 500;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94a3b8; font-size: 13px; font-weight: 600; text-transform: uppercase;">Project Type</td>
                <td style="padding: 10px 0; font-size: 15px;">
                  <span style="display: inline-block; background: rgba(99, 102, 241, 0.15); color: #a5b4fc; padding: 3px 10px; border-radius: 6px; font-size: 13px; font-weight: 600; border: 1px solid rgba(99, 102, 241, 0.3);">
                    ${projectType || "General Inquiry"}
                  </span>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94a3b8; font-size: 13px; font-weight: 600; text-transform: uppercase;">Budget Range</td>
                <td style="padding: 10px 0; color: #f8fafc; font-size: 15px;">${budget || "Not specified"}</td>
              </tr>
            </table>

            <div style="background: #0f1426; padding: 18px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.06); border-left: 4px solid #6366f1;">
              <p style="margin: 0 0 8px 0; color: #94a3b8; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Message Details:</p>
              <p style="margin: 0; color: #e2e8f0; font-size: 14px; line-height: 1.65; white-space: pre-wrap;">${message}</p>
            </div>

            <div style="margin-top: 28px; padding-top: 18px; border-top: 1px solid rgba(255, 255, 255, 0.08); font-size: 12px; color: #64748b; text-align: center;">
              This notification was generated from the contact form at Runtime Services.<br />
              Hit <strong>Reply</strong> to respond directly to <strong>${email}</strong>.
            </div>
          </div>
        `,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Resend API error:", data);
      return NextResponse.json(
        { error: data.message || "Failed to send email through provider." },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true, id: data.id });
  } catch (err: any) {
    console.error("Contact API route unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your request." },
      { status: 500 }
    );
  }
}
