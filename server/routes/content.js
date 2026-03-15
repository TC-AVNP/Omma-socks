import { Router } from "express";
import { getDb } from "../db/init.js";

const router = Router();

router.get("/", (req, res) => {
  const db = getDb();
  const { page, locale } = req.query;
  const lang = locale || "de";

  let sql = "SELECT * FROM content_blocks WHERE locale = ?";
  const params = [lang];

  if (page) {
    sql += " AND page = ?";
    params.push(page);
  }

  sql += " ORDER BY page, sort_order";
  const blocks = db.prepare(sql).all(...params);
  res.json(blocks);
});

export default router;
