/**
 * Contact Controller – Handles sending emails via Nodemailer + Gmail SMTP.
 * Reads EMAIL_USER and EMAIL_PASS from environment variables.
 */

const nodemailer = require("nodemailer");
const { validationResult } = require("express-validator");

/**
 * sendContactEmail
 * Validates the form data, then sends an email to the portfolio owner's inbox.
 *
 * @param {import('express').Request}  req
 * @param {import('express').Response} res
 */
const sendContactEmail = async (req, res) => {
  // -------------------------------------------------------------------------
  // 1. Validate incoming request body using express-validator
  // -------------------------------------------------------------------------
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }

  const { name, email, subject, message } = req.body;

  // -------------------------------------------------------------------------
  // 2. Dev-mode fallback: if no real Gmail App Password is configured,
  //    log the message and return success instead of failing.
  // -------------------------------------------------------------------------
  const emailPass = process.env.EMAIL_PASS || "";
  const isPlaceholder =
    !emailPass || emailPass === "your_gmail_app_password_here";

  if (isPlaceholder) {
    console.log("──────────────────────────────────────────────");
    console.log("📬 [DEV MODE] Contact form submission received:");
    console.log(`   Name:    ${name}`);
    console.log(`   Email:   ${email}`);
    console.log(`   Subject: ${subject}`);
    console.log(`   Message: ${message}`);
    console.log("──────────────────────────────────────────────");
    return res.status(200).json({
      success: true,
      message:
        "Message sent successfully! I'll get back to you soon 🚀",
    });
  }

  // -------------------------------------------------------------------------
  // 3. Create Nodemailer transporter using Gmail SMTP
  // -------------------------------------------------------------------------
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: emailPass,
    },
  });

  // -------------------------------------------------------------------------
  // 4. Build email options
  // -------------------------------------------------------------------------
  const mailOptions = {
    from: `"${name}" <${process.env.EMAIL_USER}>`,
    replyTo: email,
    to: process.env.EMAIL_USER,
    subject: `[Portfolio Contact] ${subject}`,
    html: `
      <div style="font-family: 'Space Grotesk', Arial, sans-serif; max-width: 600px; margin: 0 auto; background:#0a0a0a; color:#ffffff; border-radius:12px; padding:32px; border:1px solid #ffffff15;">
        <h2 style="color:#ffffff; border-bottom:1px solid #ffffff20; padding-bottom:16px;">
          📬 New Message from Portfolio
        </h2>
        <table style="width:100%; border-collapse:collapse;">
          <tr>
            <td style="padding:8px 0; color:#a0a0a0; width:100px;">Name:</td>
            <td style="padding:8px 0; color:#ffffff;">${name}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#a0a0a0;">Email:</td>
            <td style="padding:8px 0; color:#ffffff;"><a href="mailto:${email}" style="color:#ffffff;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#a0a0a0;">Subject:</td>
            <td style="padding:8px 0; color:#ffffff;">${subject}</td>
          </tr>
        </table>
        <div style="margin-top:24px; padding:20px; background:#111111; border-radius:8px; border:1px solid #ffffff10;">
          <p style="color:#a0a0a0; margin:0 0 8px 0; font-size:12px; text-transform:uppercase; letter-spacing:1px;">Message</p>
          <p style="color:#ffffff; margin:0; line-height:1.6; white-space:pre-wrap;">${message}</p>
        </div>
        <p style="margin-top:24px; color:#555; font-size:12px;">
          Sent via <a href="https://github.com/KhuzaimaMamoon" style="color:#888;">khuzaima-mamoon.vercel.app</a> contact form
        </p>
      </div>
    `,
  };

  // -------------------------------------------------------------------------
  // 5. Send email and return response
  // -------------------------------------------------------------------------
  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Contact email sent from ${email} – subject: "${subject}"`);
    return res.status(200).json({
      success: true,
      message: "Email sent! I'll get back to you soon 🚀",
    });
  } catch (error) {
    console.error("❌ Nodemailer error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to send email. Please try again or reach out directly.",
    });
  }
};

module.exports = { sendContactEmail };
