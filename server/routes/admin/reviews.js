import { Router } from "express";
import { getDb } from "../../db/init.js";
import { requireAdmin } from "../../middleware/auth.js";
import { upload } from "../../middleware/upload.js";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, "..", "..", "uploads");

const router = Router();

router.use(requireAdmin);

router.get("/", (req, res) => {
  const db = getDb();
  const reviews = db.prepare("SELECT * FROM google_reviews ORDER BY time DESC").all();
  res.json(reviews);
});

router.post("/", upload.single("photo"), async (req, res) => {
  const db = getDb();
  const { authorName, rating, text, time } = req.body;

  if (!authorName || !rating || !text) {
    return res.status(400).json({ error: "Name, Bewertung und Text erforderlich" });
  }

  let photoFilename = null;
  if (req.file) {
    photoFilename = `review-${Date.now()}.webp`;
    await sharp(req.file.path)
      .resize(200, 200, { fit: "cover" })
      .webp({ quality: 80 })
      .toFile(path.join(uploadsDir, photoFilename));
  }

  const result = db
    .prepare(
      "INSERT INTO google_reviews (author_name, rating, text, time, photo_filename) VALUES (?, ?, ?, ?, ?)"
    )
    .run(authorName, parseInt(rating), text, time || new Date().toISOString(), photoFilename);

  res.json({ id: result.lastInsertRowid, message: "Bewertung hinzugefügt" });
});

router.delete("/:id", (req, res) => {
  const db = getDb();
  db.prepare("DELETE FROM google_reviews WHERE id = ?").run(req.params.id);
  res.json({ message: "Bewertung entfernt" });
});

export default router;
