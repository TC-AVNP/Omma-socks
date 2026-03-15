import { getDb } from "../db/init.js";

export function generateOrderNumber() {
  const db = getDb();
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const prefix = `${year}_${month}_`;

  const row = db
    .prepare(
      "SELECT order_number FROM orders WHERE order_number LIKE ? ORDER BY id DESC LIMIT 1"
    )
    .get(`${prefix}%`);

  let count = 1;
  if (row) {
    const parts = row.order_number.split("_");
    count = parseInt(parts[2], 10) + 1;
  }

  return `${prefix}${String(count).padStart(4, "0")}`;
}
