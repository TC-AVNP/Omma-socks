import { Router } from "express";
import { getDb } from "../db/init.js";

const router = Router();

router.get("/", (req, res) => {
  const db = getDb();
  const reviews = db
    .prepare("SELECT * FROM google_reviews ORDER BY time DESC LIMIT 20")
    .all();
  res.json(reviews);
});

export default router;
