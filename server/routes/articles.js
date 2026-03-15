import { Router } from "express";
import { getDb } from "../db/init.js";

const router = Router();

router.get("/", (req, res) => {
  const db = getDb();
  const { size, type } = req.query;

  let sql = "SELECT * FROM articles WHERE status = 'available' AND is_custom_template = 0";
  const params = [];

  if (size) {
    sql += " AND size = ?";
    params.push(size);
  }
  if (type) {
    sql += " AND item_type = ?";
    params.push(type);
  }

  sql += " ORDER BY created_at DESC";
  const articles = db.prepare(sql).all(...params);
  res.json(articles);
});

router.get("/sizes", (req, res) => {
  const db = getDb();
  const { type } = req.query;

  let sql =
    "SELECT DISTINCT size, item_type, COUNT(*) as count FROM articles WHERE status = 'available' AND is_custom_template = 0";
  const params = [];

  if (type) {
    sql += " AND item_type = ?";
    params.push(type);
  }

  sql += " GROUP BY size, item_type ORDER BY CAST(size AS INTEGER), size";
  const sizes = db.prepare(sql).all(...params);
  res.json(sizes);
});

router.get("/:id", (req, res) => {
  const db = getDb();
  const article = db
    .prepare("SELECT * FROM articles WHERE id = ? AND status = 'available'")
    .get(req.params.id);

  if (!article) {
    return res.status(404).json({ error: "Artikel nicht gefunden" });
  }
  res.json(article);
});

export default router;
