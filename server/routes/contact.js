import { Router } from "express";
import { getDb } from "../db/init.js";
import { sendContactEmail } from "../services/email.js";

const router = Router();

router.post("/", async (req, res) => {
  const db = getDb();
  const { name, email, subject, message, journeyData } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, E-Mail und Nachricht sind erforderlich." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Bitte geben Sie eine gültige E-Mail-Adresse ein." });
  }

  db.prepare(
    "INSERT INTO contact_submissions (name, email, subject, message, journey_data) VALUES (?, ?, ?, ?, ?)"
  ).run(name, email, subject || null, message, journeyData ? JSON.stringify(journeyData) : null);

  try {
    await sendContactEmail({ name, email, subject, message, journeyData });
  } catch (err) {
    console.error("Email send failed:", err);
  }

  res.json({ message: "Nachricht erfolgreich gesendet. Wir melden uns bald bei Ihnen!" });
});

export default router;
