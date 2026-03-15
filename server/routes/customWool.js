import { Router } from "express";
import { getDb } from "../db/init.js";

const router = Router();

router.get("/", (req, res) => {
  const db = getDb();
  const options = db
    .prepare("SELECT * FROM custom_wool_options WHERE available = 1 ORDER BY name")
    .all();
  res.json(options);
});

export default router;
