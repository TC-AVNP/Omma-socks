import { Router } from "express";
import { getDb } from "../../db/init.js";
import { requireAdmin } from "../../middleware/auth.js";

const router = Router();

router.use(requireAdmin);

router.get("/", (req, res) => {
  const db = getDb();
  const options = db.prepare("SELECT * FROM custom_wool_options ORDER BY name").all();
  res.json(options);
});

router.post("/", (req, res) => {
  const db = getDb();
  const { woolType, name, description, photoFilename, priceModifier } = req.body;

  if (!woolType || !name || !description) {
    return res.status(400).json({ error: "Alle Felder erforderlich" });
  }

  const result = db
    .prepare(
      "INSERT INTO custom_wool_options (wool_type, name, description, photo_filename, price_modifier) VALUES (?, ?, ?, ?, ?)"
    )
    .run(woolType, name, description, photoFilename || null, priceModifier || 1.2);

  res.json({ id: result.lastInsertRowid, message: "Wolloption hinzugefügt" });
});

router.delete("/:id", (req, res) => {
  const db = getDb();
  db.prepare("UPDATE custom_wool_options SET available = 0 WHERE id = ?").run(req.params.id);
  res.json({ message: "Wolloption deaktiviert" });
});

export default router;
