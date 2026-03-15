import { Router } from "express";
import { getDb } from "../../db/init.js";
import { requireAdmin } from "../../middleware/auth.js";
import { upload } from "../../middleware/upload.js";

const router = Router();

router.use(requireAdmin);

router.get("/", (req, res) => {
  const db = getDb();
  const { page } = req.query;

  let sql = "SELECT * FROM content_blocks";
  const params = [];

  if (page) {
    sql += " WHERE page = ?";
    params.push(page);
  }

  sql += " ORDER BY page, locale, sort_order";
  const blocks = db.prepare(sql).all(...params);
  res.json(blocks);
});

router.put("/:id", upload.single("image"), (req, res) => {
  const db = getDb();
  const block = db.prepare("SELECT * FROM content_blocks WHERE id = ?").get(req.params.id);

  if (!block) {
    return res.status(404).json({ error: "Block nicht gefunden" });
  }

  const { title, body } = req.body;
  const imageFilename = req.file ? req.file.filename : block.image_filename;

  db.prepare(
    `UPDATE content_blocks SET
      title = COALESCE(?, title),
      body = COALESCE(?, body),
      image_filename = ?,
      updated_at = datetime('now')
    WHERE id = ?`
  ).run(title || null, body || null, imageFilename, req.params.id);

  res.json({ message: "Block aktualisiert" });
});

router.post("/", (req, res) => {
  const db = getDb();
  const { blockKey, locale, title, body, page, sortOrder } = req.body;

  if (!blockKey || !page) {
    return res.status(400).json({ error: "block_key und page sind erforderlich" });
  }

  const result = db
    .prepare(
      `INSERT INTO content_blocks (block_key, locale, title, body, page, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(blockKey, locale || "de", title || null, body || null, page, sortOrder || 0);

  res.json({ id: result.lastInsertRowid, message: "Block erstellt" });
});

router.delete("/:id", (req, res) => {
  const db = getDb();
  db.prepare("DELETE FROM content_blocks WHERE id = ?").run(req.params.id);
  res.json({ message: "Block entfernt" });
});

export default router;
