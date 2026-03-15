import nodemailer from "nodemailer";
import config from "../config/index.js";

let transporter = null;

function getTransporter() {
  if (!transporter && config.smtp.host && config.smtp.user) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });
  }
  return transporter;
}

export async function sendContactEmail({ name, email, subject, message, journeyData }) {
  const t = getTransporter();
  if (!t) {
    console.log("SMTP not configured. Contact form submission logged only.");
    console.log({ name, email, subject, message, journeyData });
    return;
  }

  const journeyText = journeyData
    ? `\n\n--- User Journey ---\nSource: ${journeyData.source || "direct"}\nPages viewed: ${(journeyData.pages || []).join(" → ")}`
    : "";

  await t.sendMail({
    from: `"Oma's Strickwaren Website" <${config.smtp.user}>`,
    to: config.shopEmail,
    replyTo: email,
    subject: `Kontaktformular: ${subject || "Neue Nachricht"} - von ${name}`,
    text: `Name: ${name}\nE-Mail: ${email}\n\nNachricht:\n${message}${journeyText}`,
  });
}

export async function sendOrderConfirmationEmail({ order, items }) {
  const t = getTransporter();
  if (!t) {
    console.log("SMTP not configured. Order confirmation not sent:", order.order_number);
    return;
  }

  const itemList = items
    .map((i) => `- ${i.title}: ${(i.price_cents / 100).toFixed(2)} EUR`)
    .join("\n");

  await t.sendMail({
    from: `"Oma's Strickwaren" <${config.smtp.user}>`,
    to: order.customer_email,
    subject: `Bestellbestätigung ${order.order_number} - Oma's Strickwaren`,
    text: `Liebe/r ${order.customer_name},

vielen Dank für Ihre Bestellung!

Bestellnummer: ${order.order_number}

Artikel:
${itemList}

Versand: ${(order.shipping_fee_cents / 100).toFixed(2)} EUR
Gesamt: ${(order.total_cents / 100).toFixed(2)} EUR

${order.gift_for ? `Geschenk für: ${order.gift_for}\n` : ""}
Versandadresse:
${order.shipping_street}
${order.shipping_postal_code} ${order.shipping_city}
${order.shipping_country}

Herzliche Grüße,
Oma's Strickwaren`,
  });
}
