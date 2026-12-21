const SITE = () =>
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://namamimedicalagency.com";

const BRAND = "#0a2744";
const ACCENT = "#1e88e5";

function layout({ title, preheader, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#eef4f9;font-family:Arial,Helvetica,sans-serif;color:#122033;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#eef4f9;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #d7e3ef;">
          <tr>
            <td style="background:linear-gradient(135deg,${BRAND},${ACCENT});padding:28px 28px 22px;">
              <div style="font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.8);font-weight:700;">Namami Medical Agency</div>
              <div style="margin-top:8px;font-size:24px;line-height:1.25;font-weight:800;color:#ffffff;">${title}</div>
              <div style="margin-top:6px;font-size:13px;color:rgba(255,255,255,0.85);">Always Deliver More Than Expectations</div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px 26px;background:#f6f9fc;border-top:1px solid #d7e3ef;font-size:12px;line-height:1.6;color:#5a6b7d;">
              <strong style="color:${BRAND};">Namami Medical Agency</strong><br/>
              Near Panchwati Chowk, Ekta Nagar, Palwal, Haryana<br/>
              Phone: +91 870 843 8281 · Email: namamimedical2021@gmail.com<br/>
              GSTIN: 06DCEPG4025G2Z0<br/>
              <a href="${SITE()}" style="color:${ACCENT};text-decoration:none;">${SITE().replace(/^https?:\/\//, "")}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function row(label, value) {
  if (!value) return "";
  return `<tr>
    <td style="padding:10px 0;border-bottom:1px solid #e8eef5;width:140px;vertical-align:top;font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#5a6b7d;">${label}</td>
    <td style="padding:10px 0;border-bottom:1px solid #e8eef5;font-size:15px;color:#122033;">${value}</td>
  </tr>`;
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function ownerEnquiryEmail(data) {
  const name = escapeHtml(data.name);
  const phone = escapeHtml(data.phone);
  const email = escapeHtml(data.email);
  const role = escapeHtml(data.role);
  const message = escapeHtml(data.message).replace(/\n/g, "<br/>");

  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">You received a new wholesale enquiry from the website contact form.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 18px;">
      ${row("Name", name)}
      ${row("Phone", `<a href="tel:${phone}" style="color:${ACCENT};text-decoration:none;">${phone}</a>`)}
      ${row("Email", email ? `<a href="mailto:${email}" style="color:${ACCENT};text-decoration:none;">${email}</a>` : "")}
      ${row("Customer type", role)}
    </table>
    <div style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#5a6b7d;">Message</div>
    <div style="padding:14px 16px;background:#f6f9fc;border:1px solid #d7e3ef;border-radius:12px;font-size:15px;line-height:1.65;color:#122033;">${message}</div>
    <p style="margin:20px 0 0;font-size:13px;color:#5a6b7d;">Reply directly to this email to respond to the customer (reply-to is set to their address when provided).</p>
  `;

  return {
    subject: `New enquiry from ${data.name} — Namami Medical Agency`,
    html: layout({
      title: "New enquiry",
      preheader: `Enquiry from ${data.name} (${data.phone})`,
      bodyHtml,
    }),
    text: `New enquiry from ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || "-"}\nType: ${data.role || "-"}\n\nMessage:\n${data.message}`,
  };
}

export function userConfirmationEmail(data) {
  const name = escapeHtml(data.name);
  const message = escapeHtml(data.message).replace(/\n/g, "<br/>");

  const bodyHtml = `
    <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Hi ${name},</p>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Thank you for contacting <strong>Namami Medical Agency</strong>. We have received your enquiry and our team will get back to you shortly during business hours (Mon–Sat, 9:00 AM – 8:00 PM).</p>
    <div style="padding:14px 16px;background:#f6f9fc;border:1px solid #d7e3ef;border-radius:12px;margin:0 0 18px;">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#5a6b7d;margin-bottom:8px;">Your message</div>
      <div style="font-size:15px;line-height:1.65;color:#122033;">${message}</div>
    </div>
    <p style="margin:0 0 18px;font-size:15px;line-height:1.6;">For urgent stock checks, you can also WhatsApp us at <a href="https://wa.me/918708438281" style="color:${ACCENT};text-decoration:none;font-weight:700;">+91 870 843 8281</a>.</p>
    <a href="${SITE()}/products" style="display:inline-block;background:${BRAND};color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 18px;border-radius:10px;">Browse products</a>
  `;

  return {
    subject: "We received your enquiry — Namami Medical Agency",
    html: layout({
      title: "Enquiry received",
      preheader: "Thanks for contacting Namami Medical Agency. We will reply soon.",
      bodyHtml,
    }),
    text: `Hi ${data.name},\n\nThank you for contacting Namami Medical Agency. We have received your enquiry and will get back to you shortly.\n\nYour message:\n${data.message}\n\nWhatsApp: +91 870 843 8281\nWebsite: ${SITE()}`,
  };
}
