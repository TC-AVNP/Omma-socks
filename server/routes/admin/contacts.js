import { Router } from "express";
import { getDb } from "../../db/init.js";
import { requireAdmin } from "../../middleware/auth.js";

const router = Router();

router.use(requireAdmin);

router.get("/", (req, res) => {
  const db = getDb();
  const submissions = db
    .prepare("SELECT * FROM contact_submissions ORDER BY created_at DESC")
    .all();
  res.json(submissions);
});

router.put("/:id/replied", (req, res) => {
  const db = getDb();
  db.prepare("UPDATE contact_submissions SET replied = 1 WHERE id = ?").run(req.params.id);
  res.json({ message: "Als beantwortet markiert" });
});

export default router;
