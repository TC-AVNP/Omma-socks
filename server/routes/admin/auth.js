import { Router } from "express";
import bcrypt from "bcrypt";
import { getDb } from "../../db/init.js";

const router = Router();

router.post("/login", (req, res) => {
  const db = getDb();
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Benutzername und Passwort erforderlich" });
  }

  const user = db.prepare("SELECT * FROM admin_users WHERE username = ?").get(username);

  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: "Ungültige Anmeldedaten" });
  }

  req.session.adminId = user.id;
  req.session.adminUsername = user.username;

  res.json({ message: "Angemeldet", username: user.username });
});

router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ message: "Abgemeldet" });
  });
});

router.get("/session", (req, res) => {
  if (req.session && req.session.adminId) {
    return res.json({ authenticated: true, username: req.session.adminUsername });
  }
  res.json({ authenticated: false });
});

export default router;
