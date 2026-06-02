import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(request) {
  try {
    const { name, phone, email, testRequired, message } = await request.json();

    // Validate essential inputs
    if (!name || !phone || !testRequired) {
      return NextResponse.json(
        { error: "Patient name, contact number, and clinical division selection are required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL || "support.starpathology@gmail.com";
    const senderName = process.env.BREVO_SENDER_NAME || "Star Pathology Web Portal";
    const receiverEmail = process.env.BREVO_RECEIVER_EMAIL || process.env.NEXT_PUBLIC_EMAIL_ADDRESS || "support.starpathology@gmail.com";

    if (!apiKey) {
      console.error("BREVO_API_KEY is not defined in environment variables.");
      return NextResponse.json(
        { error: "Email delivery service is currently misconfigured. Please try again later." },
        { status: 500 }
      );
    }

    // Persist to JSON database in the workspace
    const dbPath = path.join(process.cwd(), "data", "submissions.json");
    let submissions = [];
    try {
      const fileData = await fs.readFile(dbPath, "utf8");
      submissions = JSON.parse(fileData);
    } catch (error) {
      console.warn("Could not read submissions file, initializing new list...", error);
    }

    const newSubmission = {
      id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
      name,
      phone,
      email: email || "",
      testRequired,
      message: message || "",
      status: "Pending", // Pending, Confirmed, Issue
      createdAt: new Date().toISOString(),
      updates: [] // array of updates by pharmacist: { timestamp, status, note }
    };

    submissions.unshift(newSubmission); // Add to the top of the inbox
    await fs.writeFile(dbPath, JSON.stringify(submissions, null, 2), "utf8");

    // Dynamically build links to the direct response console using the request host headers
    const host = request.headers.get("host") || "localhost:3000";
    const protocol = host.startsWith("localhost") ? "http" : "https";
    
    // Construct search params to pass to the /respond page
    const baseUrl = `${protocol}://${host}/respond`;
    const getParams = (status) => new URLSearchParams({
      id: newSubmission.id,
      status,
      name: name || "",
      email: email || "",
      phone: phone || "",
      testRequired: testRequired || "",
      message: message || ""
    }).toString();

    const confirmLink = `${baseUrl}?${getParams("confirmed")}`;
    const rescheduleLink = `${baseUrl}?${getParams("delayed")}`;
    const declineLink = `${baseUrl}?${getParams("declined")}`;

    // Format WhatsApp Link
    let cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length === 10) {
      cleanPhone = "91" + cleanPhone;
    } else if (cleanPhone.length === 11 && cleanPhone.startsWith("0")) {
      cleanPhone = "91" + cleanPhone.slice(1);
    }
    const whatsappLink = `https://wa.me/${cleanPhone}`;

    // Build the email html body with professional medical look and feel (light theme clean design)
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Diagnostic Intake Form Submission</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #F8FAFC;
            color: #0F172A;
            margin: 0;
            padding: 0;
            -webkit-font-smoothing: antialiased;
          }
          .email-wrapper {
            width: 100%;
            background-color: #F8FAFC;
            padding: 40px 20px;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.02), 0 4px 6px -4px rgba(0, 0, 0, 0.02);
          }
          .header-banner {
            background: linear-gradient(135deg, #1E40AF 0%, #2563EB 100%);
            padding: 32px 24px;
            text-align: center;
          }
          .header-banner .logo-text {
            color: #FFFFFF;
            font-size: 22px;
            font-weight: 800;
            letter-spacing: 1px;
            margin: 0 0 8px 0;
          }
          .header-banner .subtitle {
            color: #93C5FD;
            font-size: 13px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            margin: 0;
          }
          .body-content {
            padding: 40px 32px;
          }
          .status-indicator {
            display: inline-flex;
            align-items: center;
            background-color: #EFF6FF;
            border: 1px solid #BFDBFE;
            color: #1E40AF;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            padding: 6px 12px;
            border-radius: 9999px;
            margin-bottom: 24px;
            letter-spacing: 0.5px;
          }
          .section-title {
            font-size: 13px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #64748B;
            margin-bottom: 16px;
            border-bottom: 1px solid #F1F5F9;
            padding-bottom: 8px;
          }
          .patient-card {
            background-color: #F8FAFC;
            border: 1px solid #F1F5F9;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 24px;
          }
          .grid-row {
            display: flex;
            margin-bottom: 12px;
            font-size: 14px;
          }
          .grid-row:last-child {
            margin-bottom: 0;
          }
          .grid-label {
            width: 35%;
            font-weight: 700;
            color: #475569;
          }
          .grid-value {
            width: 65%;
            color: #0F172A;
            font-weight: 500;
          }
          .grid-value.highlight {
            color: #2563EB;
            font-weight: 700;
          }
          .message-card {
            border-left: 4px solid #3B82F6;
            background-color: #EFF6FF;
            padding: 16px;
            border-radius: 0 12px 12px 0;
            font-size: 14px;
            color: #1E3A8A;
            line-height: 1.6;
            margin-bottom: 32px;
          }
          .btn-container {
            text-align: center;
            margin-bottom: 16px;
          }
          .action-btn {
            display: inline-block;
            background-color: #2563EB;
            color: #FFFFFF !important;
            font-size: 14px;
            font-weight: 700;
            text-decoration: none;
            padding: 14px 28px;
            border-radius: 10px;
            box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
          }
          .footer {
            background-color: #F8FAFC;
            padding: 24px;
            text-align: center;
            border-top: 1px solid #E2E8F0;
            font-size: 11px;
            color: #64748B;
          }
          .footer p {
            margin: 6px 0;
            line-height: 1.4;
          }
        </style>
      </head>
      <body>
        <div class="email-wrapper">
          <div class="container">
            <div class="header-banner">
              <h1 class="logo-text">STAR PATHOLOGY LABORATORY</h1>
              <p class="subtitle">Clinical Management System</p>
            </div>
            <div class="body-content">
              <div class="status-indicator">
                <span style="display: inline-block; width: 6px; height: 6px; background-color: #3B82F6; border-radius: 50%; margin-right: 8px;"></span>
                Pending Review
              </div>
              
              <h2 class="section-title">Patient Profile & Contact</h2>
              <div class="patient-card">
                <div class="grid-row">
                  <div class="grid-label">Patient Name</div>
                  <div class="grid-value" style="font-size: 15px; font-weight: 700; color: #0F172A;">${name}</div>
                </div>
                <div class="grid-row">
                  <div class="grid-label">Phone Number</div>
                  <div class="grid-value"><a href="tel:${phone}" style="color: #2563EB; text-decoration: none; font-weight: 700;">${phone}</a></div>
                </div>
                <div class="grid-row">
                  <div class="grid-label">Email Address</div>
                  <div class="grid-value">${email ? `<a href="mailto:${email}" style="color: #475569; text-decoration: none;">${email}</a>` : '<em style="color: #94A3B8;">Not provided</em>'}</div>
                </div>
              </div>

              <h2 class="section-title">Diagnostic Request</h2>
              <div class="patient-card">
                <div class="grid-row">
                  <div class="grid-label">Division</div>
                  <div class="grid-value highlight">${testRequired}</div>
                </div>
                <div class="grid-row">
                  <div class="grid-label">Received At</div>
                  <div class="grid-value">${new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}</div>
                </div>
              </div>

              ${message ? `
              <h2 class="section-title">Patient Instructions / Notes</h2>
              <div class="message-card">
                ${message}
              </div>
              ` : ""}

              <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px; text-align: center; margin-top: 24px; margin-bottom: 24px;">
                <h3 style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; color: #64748B; margin-top: 0; margin-bottom: 16px;">Quick Clinical Responses</h3>
                <div style="margin-bottom: 16px;">
                  <a href="${confirmLink}" target="_blank" style="background-color: #10B981; color: #ffffff !important; display: inline-block; font-size: 12px; font-weight: bold; text-decoration: none; padding: 12px 18px; border-radius: 8px; margin: 4px; box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);">CONFIRM BOOKING</a>
                  <a href="${rescheduleLink}" target="_blank" style="background-color: #D97706; color: #ffffff !important; display: inline-block; font-size: 12px; font-weight: bold; text-decoration: none; padding: 12px 18px; border-radius: 8px; margin: 4px; box-shadow: 0 2px 4px rgba(217, 119, 6, 0.2);">RESCHEDULE / LATER</a>
                  <a href="${declineLink}" target="_blank" style="background-color: #475569; color: #ffffff !important; display: inline-block; font-size: 12px; font-weight: bold; text-decoration: none; padding: 12px 18px; border-radius: 8px; margin: 4px; box-shadow: 0 2px 4px rgba(71, 85, 105, 0.2);">DECLINE BOOKING</a>
                </div>
                <p style="font-size: 12px; color: #64748B; margin: 0; font-family: inherit;">
                  Or contact patient directly via: <a href="${whatsappLink}" target="_blank" style="color: #25D366; font-weight: bold; text-decoration: none;">WhatsApp Chat</a>
                </p>
              </div>
            </div>
            <div class="footer">
              <p>This notification was automatically compiled and dispatched by the laboratory server.</p>
              <p>&copy; ${new Date().getFullYear()} Star Pathology Laboratory. All rights reserved.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    // Make request to Brevo API
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: senderName,
          email: senderEmail,
        },
        to: [
          {
            email: receiverEmail,
            name: "Star Pathology Laboratory Support",
          },
        ],
        replyTo: email ? {
          email: email,
          name: name,
        } : undefined,
        subject: `[New Intake] ${name} - ${testRequired}`,
        htmlContent: emailHtml,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Brevo API Error Response:", errorData);
      return NextResponse.json(
        { error: "Failed to dispatch email via Brevo service API.", details: errorData },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({ success: true, messageId: data.messageId, id: newSubmission.id });

  } catch (error) {
    console.error("Intake form route error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during form submission." },
      { status: 500 }
    );
  }
}
