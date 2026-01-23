// Test script for Brevo SMTP email sending
const nodemailer = require('nodemailer');
require('dotenv').config({ path: '.env.local' });

const BREVO_SMTP_KEY = process.env.BREVO_SMTP_KEY;
// For Brevo SMTP, use your Brevo account email as the login
// You can also set BREVO_SMTP_LOGIN in .env.local
const BREVO_SMTP_LOGIN = process.env.BREVO_SMTP_LOGIN;

if (!BREVO_SMTP_KEY) {
  console.error('[ERROR] BREVO_SMTP_KEY not found in environment variables');
  process.exit(1);
}

if (!BREVO_SMTP_LOGIN) {
  console.error('[ERROR] BREVO_SMTP_LOGIN not found in environment variables');
  console.error('        Please add BREVO_SMTP_LOGIN=your-brevo-account-email@example.com to .env.local');
  process.exit(1);
}

console.log('[INFO] Setting up Brevo SMTP transporter...');
console.log(`       Login: ${BREVO_SMTP_LOGIN}`);

const transporter = nodemailer.createTransport({
  host: 'smtp-relay.brevo.com',
  port: 587,
  secure: false,
  auth: {
    user: BREVO_SMTP_LOGIN,
    pass: BREVO_SMTP_KEY,
  },
});

const mailOptions = {
  from: 'Next Zen AI Strategix <noreply@nextzenaistrategix.com>',
  to: 'info@nextzenaistrategix.com',
  replyTo: 'test@example.com',
  subject: 'Test Email - Contact Form',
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
                    Test Email - Contact Form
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
                        <p style="margin: 0; font-size: 16px; color: #333333; font-weight: 500;">Test User</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 15px 0; border-bottom: 1px solid #eaeaea;">
                        <p style="margin: 0 0 5px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">Email</p>
                        <p style="margin: 0; font-size: 16px;">
                          <a href="mailto:test@example.com" style="color: #000000; text-decoration: none; border-bottom: 1px solid #D4FF00;">test@example.com</a>
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 15px 0; border-bottom: 1px solid #eaeaea;">
                        <p style="margin: 0 0 5px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">Interest Area</p>
                        <p style="margin: 0; font-size: 16px; color: #333333; font-weight: 500;">AI Strategy & Consulting</p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Message -->
                  <div style="margin-bottom: 30px;">
                    <p style="margin: 0 0 10px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999999; font-weight: 600;">Message</p>
                    <div style="background-color: #f8f8f8; border-left: 3px solid #D4FF00; padding: 20px; border-radius: 0 4px 4px 0;">
                      <p style="margin: 0; font-size: 15px; color: #333333; line-height: 1.6; white-space: pre-wrap;">This is a test email to verify the Brevo SMTP integration is working correctly.</p>
                    </div>
                  </div>
                  
                  <!-- Reply Button -->
                  <table role="presentation" style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td align="center">
                        <a href="mailto:test@example.com" style="display: inline-block; background-color: #000000; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 4px; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
                          Reply to Test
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

async function testEmail() {
  try {
    console.log('[INFO] Sending test email...');
    console.log(`       From: ${mailOptions.from}`);
    console.log(`       To: ${mailOptions.to}`);

    const info = await transporter.sendMail(mailOptions);

    console.log('[SUCCESS] Email sent successfully!');
    console.log(`          Message ID: ${info.messageId}`);
    console.log(`          Response: ${info.response}`);
  } catch (error) {
    console.error('[ERROR] Failed to send email:');
    console.error(error);
    process.exit(1);
  }
}

testEmail();
