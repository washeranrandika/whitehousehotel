import nodemailer from "nodemailer";

const emailColors = {
  primary: "#000000",
  secondary: "#FFFFFF",
  tertiary: "#555555",
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

interface ContactData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  eventType?: string;
  eventDate?: string;
}

/**
 * Sends an automated branded Thank-You Email to the user who submitted the contact form.
 */
export async function sendThankYouEmail(data: ContactData) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn("EMAIL_USER or EMAIL_PASS not set in environment. Skipping thank-you email dispatch.");
    return;
  }

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "White House Hotel & Restaurant";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Thank you for contacting White House Hotel</title>
      <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: ${emailColors.secondary}; margin: 0; padding: 20px; color: ${emailColors.tertiary}; }
        .container { max-width: 600px; margin: 0 auto; background: ${emailColors.secondary}; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid ${emailColors.secondary}; }
        .header { background-color: ${emailColors.primary}; color: ${emailColors.secondary}; text-align: center; padding: 30px 20px; }
        .header h1 { margin: 0; font-size: 24px; letter-spacing: 1px; font-weight: 700; color: ${emailColors.secondary}; }
        .header p { margin: 5px 0 0 0; font-size: 13px; color: ${emailColors.secondary}; text-transform: uppercase; tracking: 2px; }
        .content { padding: 30px 25px; line-height: 1.6; }
        .greeting { font-size: 18px; font-weight: 600; color: ${emailColors.primary}; margin-bottom: 15px; }
        .message-box { background: ${emailColors.secondary}; border-left: 4px solid ${emailColors.tertiary}; padding: 15px; margin: 20px 0; border-radius: 4px; font-style: italic; color: ${emailColors.tertiary}; }
        .details-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .details-table td { padding: 10px; border-bottom: 1px solid ${emailColors.secondary}; font-size: 14px; }
        .details-table tr td:first-child { font-weight: 600; color: ${emailColors.tertiary}; width: 35%; }
        .footer { background: ${emailColors.primary}; color: ${emailColors.secondary}; text-align: center; padding: 20px; font-size: 12px; }
        .footer a { color: ${emailColors.secondary}; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>WHITE HOUSE HOTEL</h1>
          <p>Banquet & Restaurant</p>
        </div>
        <div class="content">
          <div class="greeting">Dear ${data.name},</div>
          <p>Thank you for reaching out to <strong>${siteName}</strong>! We have successfully received your inquiry and our team is reviewing your message.</p>

          <p>Here is a summary of the details you submitted:</p>
          <table class="details-table">
            <tr>
              <td>Name:</td>
              <td>${data.name}</td>
            </tr>
            <tr>
              <td>Email:</td>
              <td>${data.email}</td>
            </tr>
            ${data.phone ? `<tr><td>Phone:</td><td>${data.phone}</td></tr>` : ""}
            ${data.eventType ? `<tr><td>Event Type:</td><td>${data.eventType}</td></tr>` : ""}
            ${data.eventDate ? `<tr><td>Event Date:</td><td>${new Date(data.eventDate).toLocaleDateString()}</td></tr>` : ""}
            ${data.subject ? `<tr><td>Subject:</td><td>${data.subject}</td></tr>` : ""}
          </table>

          <div class="message-box">
            "${data.message}"
          </div>

          <p>One of our representatives will contact you shortly via email or phone to assist you further.</p>

          <p>Warm regards,<br><strong>White House Hotel Team</strong></p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} ${siteName}. All rights reserved.</p>
          <p><a href="${siteUrl}">Visit Our Website</a></p>
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"${siteName}" <${process.env.EMAIL_USER}>`,
    to: data.email,
    subject: `Thank you for contacting ${siteName}!`,
    html: htmlContent,
  });
}

/**
 * Sends a notification email to the Admin when a new contact inquiry arrives.
 */
export async function sendAdminNotificationEmail(data: ContactData) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return;
  }

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "White House Hotel & Restaurant";

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: Arial, sans-serif; background-color: ${emailColors.secondary}; padding: 20px; }
        .card { background: ${emailColors.secondary}; padding: 25px; border-radius: 8px; border-top: 4px solid ${emailColors.tertiary}; max-width: 600px; margin: 0 auto; }
        h2 { margin-top: 0; color: ${emailColors.tertiary}; }
        .field { margin-bottom: 12px; }
        .label { font-weight: bold; color: ${emailColors.tertiary}; display: inline-block; width: 120px; }
        .message { background: ${emailColors.secondary}; padding: 15px; border-radius: 6px; margin-top: 15px; border: 1px solid ${emailColors.secondary}; white-space: pre-wrap; }
      </style>
    </head>
    <body>
      <div class="card">
        <h2>New Website Inquiry</h2>
        <p>A new message has been submitted via the ${siteName} contact form.</p>

        <div class="field"><span class="label">Name:</span> ${data.name}</div>
        <div class="field"><span class="label">Email:</span> <a href="mailto:${data.email}">${data.email}</a></div>
        ${data.phone ? `<div class="field"><span class="label">Phone:</span> ${data.phone}</div>` : ""}
        ${data.eventType ? `<div class="field"><span class="label">Event Type:</span> ${data.eventType}</div>` : ""}
        ${data.eventDate ? `<div class="field"><span class="label">Event Date:</span> ${new Date(data.eventDate).toLocaleDateString()}</div>` : ""}
        ${data.subject ? `<div class="field"><span class="label">Subject:</span> ${data.subject}</div>` : ""}

        <div class="field" style="margin-top: 15px;"><span class="label">Message:</span></div>
        <div class="message">${data.message}</div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"${siteName} System" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    subject: `[New Inquiry] ${data.subject || data.name} - ${siteName}`,
    html: htmlContent,
  });
}
