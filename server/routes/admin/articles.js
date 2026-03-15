import { Router } from "express";
import { getDb } from "../../db/init.js";
import { requireAdmin } from "../../middleware/auth.js";
import { upload } from "../../middleware/upload.js";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const router = Router();

router.use(requireAdmin);

router.get("/", (req, res) => {
  const db = getDb();
  const articles = db
    .prepare("SELECT * FROM articles ORDER BY created_at DESC")
    .all();
  res.json(articles);
});

router.post("/", upload.single("photo"), async (req, res) => {
  const db = getDb();

  if (!req.file) {
    return res.status(400).json({ error: "Bitte laden Sie ein Foto hoch." });
  }

  const { itemType, title, description, size, color, woolType, priceCents, isCustomTemplate } =
    req.body;

  if (!itemType || !title || !description || !size || !color || !woolType || !priceCents) {
    return res.status(400).json({ error: "Bitte füllen Sie alle Pflichtfelder aus." });
  }

  const uploadsDir = path.join(__dirname, "..", "..", "uploads");
  const thumbName = `thumb-${req.file.filename}`;
  try {
    await sharp(req.file.path)
      .resize(800, 800, { fit: "inside", withoutEnlargement: true })
      .toFile(path.join(uploadsDir, `resized-${req.file.filename}`));

    await sharp(req.file.path)
      .resize(400, 400, { fit: "inside", withoutEnlargement: true })
      .toFile(path.join(uploadsDir, thumbName));
  } catch (err) {
    console.error("Image processing error:", err);
  }

  const result = db
    .prepare(
      `INSERT INTO articles (
        item_type, title, description, size, color, wool_type,
        price_cents, photo_filename, is_custom_template
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      itemType,
      title,
      description,
      size,
      color,
      woolType,
      parseInt(priceCents, 10),
      req.file.filename,
      isCustomTemplate === "true" ? 1 : 0
    );

  res.json({
    id: result.lastInsertRowid,
    message: "Artikel erstellt",
  });
});

router.put("/:id", upload.single("photo"), async (req, res) => {
  const db = getDb();
  const article = db.prepare("SELECT * FROM articles WHERE id = ?").get(req.params.id);

  if (!article) {
    return res.status(404).json({ error: "Artikel nicht gefunden" });
  }

  const { itemType, title, description, size, color, woolType, priceCents, status } = req.body;
  let photoFilename = article.photo_filename;

  if (req.file) {
    const uploadsDir = path.join(__dirname, "..", "..", "uploads");
    try {
      await sharp(req.file.path)
        .resize(800, 800, { fit: "inside", withoutEnlargement: true })
        .toFile(path.join(uploadsDir, `resized-${req.file.filename}`));

      await sharp(req.file.path)
        .resize(400, 400, { fit: "inside", withoutEnlargement: true })
        .toFile(path.join(uploadsDir, `thumb-${req.file.filename}`));
    } catch (err) {
      console.error("Image processing error:", err);
    }
    photoFilename = req.file.filename;
  }

  db.prepare(
    `UPDATE articles SET
      item_type = COALESCE(?, item_type),
      title = COALESCE(?, title),
      description = COALESCE(?, description),
      size = COALESCE(?, size),
      color = COALESCE(?, color),
      wool_type = COALESCE(?, wool_type),
      price_cents = COALESCE(?, price_cents),
      photo_filename = ?,
      status = COALESCE(?, status),
      updated_at = datetime('now')
    WHERE id = ?`
  ).run(
    itemType || null,
    title || null,
    description || null,
    size || null,
    color || null,
    woolType || null,
    priceCents ? parseInt(priceCents, 10) : null,
    photoFilename,
    status || null,
    req.params.id
  );

  res.json({ message: "Artikel aktualisiert" });
});

router.delete("/:id", (req, res) => {
  const db = getDb();
  db.prepare(
    "UPDATE articles SET status = 'cancelled', updated_at = datetime('now') WHERE id = ?"
  ).run(req.params.id);
  res.json({ message: "Artikel entfernt" });
});

export default router;
