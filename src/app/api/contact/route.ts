import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { getServiceSupabase } from "@/lib/supabase";

// Escape user input before putting it into the email HTML
const esc = (value: unknown) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Initialize Brevo SMTP transporter
const getTransporter = () => {
  return nodemailer.createTransport({
    host: "smtp-relay.brevo.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.BREVO_SMTP_LOGIN,
      pass: process.env.BREVO_SMTP_KEY,
    },
  });
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, company, interest, message, smsOptIn, recaptchaToken } = body;

    // Verify reCAPTCHA token
    if (!recaptchaToken) {
      return NextResponse.json(
        { error: "reCAPTCHA verification is required" },
        { status: 400 }
      );
    }

    const isHuman = await verifyRecaptcha(recaptchaToken, 0.5);
    if (!isHuman) {
      return NextResponse.json(
        { error: "reCAPTCHA verification failed. Please try again." },
        { status: 400 }
      );
    }

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Save the submission (server-side, after captcha)
    const { error: dbError } = await getServiceSupabase().from("contact_submissions").insert({
      name,
      email,
      phone: phone || null,
      interest,
      details: message,
      sms_opt_in: !!smsOptIn,
    });
    if (dbError) {
      console.error("Contact insert error:", dbError);
      return NextResponse.json(
        { error: "There was an error sending your message. Please try again." },
        { status: 500 }
      );
    }

    // Send email to info@nextzenaistrategix.com using Brevo SMTP
    const transporter = getTransporter();
    const mailOptions = {
      from: "Next Zen AI Strategix <noreply@nextzenaistrategix.com>",
      to: "info@nextzenaistrategix.com",
      replyTo: email,
      subject: `New Contact Form Submission: ${interest || "General Inquiry"}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          <table role="presentation" style="width: 100%; border-collapse: collapse;">
            <tr>
              <td align="center" style="padding: 40px 20px;">
                <table role="presentation" style="width: 100%; max-width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background-color: #000000; padding: 30px 40px; text-align: center;">
                      <h1 style="margin: 0; color: #D4FF00; font-size: 24px; font-weight: 700; letter-spacing: 1px;">
                        NEXT ZEN AI STRATEGIX
                      </h1>
                      <p style="margin: 8px 0 0 0; color: #888888; font-size: 12px; text-transform: uppercase; letter-spacing: 2px;">
                        New Contact Form Submission
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 40px;">
                      
                      <!-- Contact Details -->
                      <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                        <tr>
                          <td style="padding: 15px 0; border-bottom: 1px solid #eaeaea;">
                            <p style="margin: 0 0 5px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">Name</p>
                            <p style="margin: 0; font-size: 16px; color: #333333; font-weight: 500;">${esc(name)}</p>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding: 15px 0; border-bottom: 1px solid #eaeaea;">
                            <p style="margin: 0 0 5px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">Email</p>
                            <p style="margin: 0; font-size: 16px;">
                              <a href="mailto:${esc(email)}" style="color: #000000; text-decoration: none; border-bottom: 1px solid #D4FF00;">${esc(email)}</a>
                            </p>
                          </td>
                        </tr>
                        ${phone ? `
                        <tr>
                          <td style="padding: 15px 0; border-bottom: 1px solid #eaeaea;">
                            <p style="margin: 0 0 5px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">Phone</p>
                            <p style="margin: 0; font-size: 16px; color: #333333; font-weight: 500;">${esc(phone)}${smsOptIn ? ' <span style="color: #D4FF00; font-weight: 600;">✓ SMS Opt-In</span>' : ''}</p>
                          </td>
                        </tr>
                        ` : ''}
                        ${!phone && smsOptIn ? `
                        <tr>
                          <td style="padding: 15px 0; border-bottom: 1px solid #eaeaea;">
                            <p style="margin: 0 0 5px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">SMS Opt-In</p>
                            <p style="margin: 0; font-size: 16px; color: #FFA500; font-weight: 600;">⚠️ Agreed to SMS but no phone provided</p>
                          </td>
                        </tr>
                        ` : ''}
                        ${company ? `
                        <tr>
                          <td style="padding: 15px 0; border-bottom: 1px solid #eaeaea;">
                            <p style="margin: 0 0 5px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">Company</p>
                            <p style="margin: 0; font-size: 16px; color: #333333; font-weight: 500;">${esc(company)}</p>
                          </td>
                        </tr>
                        ` : ''}
                        <tr>
                          <td style="padding: 15px 0; border-bottom: 1px solid #eaeaea;">
                            <p style="margin: 0 0 5px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">Interest Area</p>
                            <p style="margin: 0; font-size: 16px; color: #333333; font-weight: 500;">${esc(interest || "Not specified")}</p>
                          </td>
                        </tr>
                      </table>
                      
                      <!-- Message -->
                      <div style="margin-bottom: 30px;">
                        <p style="margin: 0 0 10px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">Message</p>
                        <div style="background-color: #f8f8f8; border-left: 3px solid #D4FF00; padding: 20px; border-radius: 0 4px 4px 0;">
                          <p style="margin: 0; font-size: 15px; color: #333333; line-height: 1.6; white-space: pre-wrap;">${esc(message)}</p>
                        </div>
                      </div>
                      
                      <!-- Reply Button -->
                      <table role="presentation" style="width: 100%; border-collapse: collapse;">
                        <tr>
                          <td align="center">
                            <a href="mailto:${esc(email)}" style="display: inline-block; background-color: #000000; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 4px; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
                              Reply to ${esc(name.split(' ')[0])}
                            </a>
                          </td>
                        </tr>
                      </table>
                      
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #fafafa; padding: 25px 40px; border-top: 1px solid #eaeaea;">
                      <table role="presentation" style="width: 100%; border-collapse: collapse;">
                        <tr>
                          <td>
                            <p style="margin: 0; font-size: 12px; color: #999999;">
                              Submitted on ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' })}
                            </p>
                            <p style="margin: 4px 0 0 0; font-size: 12px; color: #999999;">
                              ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'America/New_York' })} ET
                            </p>
                          </td>
                          <td align="right">
                            <p style="margin: 0; font-size: 11px; color: #bbbbbb;">
                              Next Zen AI Strategix
                            </p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
    } catch (mailError) {
      console.error("Contact email failed (submission was saved):", mailError);
    }

    console.log("Contact form submission sent:", {
      name,
      email,
      phone,
      company,
      interest,
      smsOptIn,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for your message. We will get back to you soon!"
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your request" },
      { status: 500 }
    );
  }
}

