import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const { status, note } = await request.json();

    if (!status || !note) {
      return NextResponse.json(
        { error: "Status selection and custom note text are required." },
        { status: 400 }
      );
    }

    const dbPath = path.join(process.cwd(), "data", "submissions.json");
    let submissions = [];
    
    try {
      const fileData = await fs.readFile(dbPath, "utf8");
      submissions = JSON.parse(fileData);
    } catch (error) {
      return NextResponse.json(
        { error: "Submissions database could not be loaded." },
        { status: 500 }
      );
    }

    const submissionIndex = submissions.findIndex((s) => s.id === id);
    if (submissionIndex === -1) {
      return NextResponse.json(
        { error: "Diagnostic intake record not found." },
        { status: 404 }
      );
    }

    const submission = submissions[submissionIndex];
    
    // Append to update log
    const updateRecord = {
      timestamp: new Date().toISOString(),
      status,
      note
    };
    
    submission.status = status;
    submission.updates.push(updateRecord);
    
    // Save database
    await fs.writeFile(dbPath, JSON.stringify(submissions, null, 2), "utf8");

    // If the patient has provided an email address, send them an email
    let emailSent = false;
    let emailStatus = "No patient email provided";

    if (submission.email && submission.email.trim()) {
      const apiKey = process.env.BREVO_API_KEY;
      const senderEmail = process.env.BREVO_SENDER_EMAIL || "support.starpathology@gmail.com";
      const senderName = process.env.BREVO_SENDER_NAME || "Star Pathology Support";

      if (!apiKey) {
        console.error("BREVO_API_KEY is not defined in environment variables.");
        return NextResponse.json(
          { 
            success: true, 
            message: "Status updated in database, but patient email could not be sent due to missing API Key.",
            submission
          }
        );
      }

      // Design the patient-facing update email
      const patientEmailHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Star Pathology - Diagnostic Intake Update</title>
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
              font-size: 20px;
              font-weight: 800;
              letter-spacing: 1px;
              margin: 0 0 4px 0;
            }
            .header-banner .subtitle {
              color: #93C5FD;
              font-size: 11px;
              font-weight: 700;
              text-transform: uppercase;
              letter-spacing: 1.5px;
              margin: 0;
            }
            .body-content {
              padding: 40px 32px;
            }
            .status-header {
              text-align: center;
              margin-bottom: 32px;
            }
            .status-badge {
              display: inline-block;
              font-size: 12px;
              font-weight: 800;
              text-transform: uppercase;
              padding: 8px 18px;
              border-radius: 9999px;
              letter-spacing: 1.5px;
              margin-bottom: 12px;
            }
            .status-badge.confirmed {
              background-color: #DCFCE7;
              color: #15803D;
              border: 1px solid #BBF7D0;
            }
            .status-badge.issue {
              background-color: #FEF3C7;
              color: #B45309;
              border: 1px solid #FDE68A;
            }
            .status-title {
              font-size: 18px;
              font-weight: 800;
              color: #1E293B;
              margin: 0;
            }
            .pharmacist-message {
              background-color: #F8FAFC;
              border: 1px solid #E2E8F0;
              border-radius: 12px;
              padding: 24px;
              margin-bottom: 32px;
              position: relative;
            }
            .pharmacist-label {
              font-size: 11px;
              font-weight: 800;
              text-transform: uppercase;
              letter-spacing: 1px;
              color: #64748B;
              margin-bottom: 12px;
              display: block;
            }
            .pharmacist-text {
              font-size: 14px;
              color: #334155;
              line-height: 1.6;
              margin: 0;
              white-space: pre-wrap;
            }
            .summary-card {
              background-color: #FFFFFF;
              border: 1px solid #E2E8F0;
              border-radius: 12px;
              padding: 20px;
              margin-bottom: 24px;
            }
            .section-title {
              font-size: 11px;
              font-weight: 800;
              text-transform: uppercase;
              letter-spacing: 1px;
              color: #64748B;
              margin-bottom: 12px;
              border-bottom: 1px solid #F1F5F9;
              padding-bottom: 6px;
            }
            .grid-row {
              display: flex;
              margin-bottom: 10px;
              font-size: 13px;
            }
            .grid-row:last-child {
              margin-bottom: 0;
            }
            .grid-label {
              width: 35%;
              font-weight: 700;
              color: #64748B;
            }
            .grid-value {
              width: 65%;
              color: #0F172A;
              font-weight: 600;
            }
            .support-box {
              text-align: center;
              background-color: #EFF6FF;
              border: 1px solid #BFDBFE;
              border-radius: 12px;
              padding: 20px;
              font-size: 13px;
              color: #1E40AF;
              margin-bottom: 8px;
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
                <p class="subtitle">Diagnostic Response Center center</p>
              </div>
              <div class="body-content">
                <div class="status-header">
                  ${status === "Confirmed" ? `
                    <div class="status-badge confirmed">Appointment Confirmed</div>
                    <h2 class="status-title">Your Clinical Request is Scheduled</h2>
                  ` : `
                    <div class="status-badge issue">Action Required</div>
                    <h2 class="status-title">Update on Your Diagnostic Intake</h2>
                  `}
                </div>

                <div class="pharmacist-message">
                  <span class="pharmacist-label">Message from Clinical Pharmacist</span>
                  <p class="pharmacist-text">${note}</p>
                </div>

                <h3 class="section-title">Diagnostic Request Summary</h3>
                <div class="summary-card">
                  <div class="grid-row">
                    <div class="grid-label">Patient Name</div>
                    <div class="grid-value">${submission.name}</div>
                  </div>
                  <div class="grid-row">
                    <div class="grid-label">Division</div>
                    <div class="grid-value" style="color: #2563EB;">${submission.testRequired}</div>
                  </div>
                  <div class="grid-row">
                    <div class="grid-label">Reference ID</div>
                    <div class="grid-value" style="font-family: monospace; color: #475569;">${submission.id}</div>
                  </div>
                </div>

                <div class="support-box">
                  Need immediate help? Call our support desk at <a href="tel:8097155142" style="color: #2563EB; font-weight: 700; text-decoration: none;">8097155142</a>.
                </div>
              </div>
              <div class="footer">
                <p>Star Pathology Laboratory, Shilphata, Maharashtra 400612</p>
                <p>This is a transaction message. Please do not reply directly to this automated email.</p>
                <p>&copy; ${new Date().getFullYear()} Star Pathology Laboratory. All rights reserved.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `;

      // Dispatch via Brevo API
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
              email: submission.email,
              name: submission.name,
            },
          ],
          subject: status === "Confirmed" 
            ? `Star Pathology - Confirmed Booking for ${submission.name}`
            : `Star Pathology - Action Required for ${submission.name}`,
          htmlContent: patientEmailHtml,
        }),
      });

      if (response.ok) {
        emailSent = true;
        emailStatus = "Sent successfully";
      } else {
        const errData = await response.json();
        console.error("Brevo API patient email dispatch failed:", errData);
        emailStatus = `Failed: ${JSON.stringify(errData)}`;
      }
    }

    return NextResponse.json({
      success: true,
      message: "Status updated successfully.",
      emailSent,
      emailStatus,
      submission
    });

  } catch (error) {
    console.error("Failed to respond to submission:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
