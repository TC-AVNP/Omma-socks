import { Router } from "express";
import { getDb } from "../../db/init.js";
import { requireAdmin } from "../../middleware/auth.js";
import { calculateShippingDueBy } from "../../services/businessDays.js";

const router = Router();

router.use(requireAdmin);

router.get("/", (req, res) => {
  const db = getDb();
  const { status } = req.query;

  let sql = "SELECT * FROM orders";
  const params = [];

  if (status) {
    sql += " WHERE status = ?";
    params.push(status);
  }

  sql += " ORDER BY created_at DESC";
  const orders = db.prepare(sql).all(...params);
  res.json(orders);
});

router.get("/:id", (req, res) => {
  const db = getDb();
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(req.params.id);

  if (!order) {
    return res.status(404).json({ error: "Bestellung nicht gefunden" });
  }

  const items = db.prepare(
    `SELECT oi.*, a.size, a.color, a.wool_type, a.item_type
     FROM order_items oi
     LEFT JOIN articles a ON oi.article_id = a.id
     WHERE oi.order_id = ?`
  ).all(order.id);
  res.json({ ...order, items });
});

router.put("/:id/status", (req, res) => {
  const db = getDb();
  const { status, shippedDate } = req.body;
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(req.params.id);

  if (!order) {
    return res.status(404).json({ error: "Bestellung nicht gefunden" });
  }

  if (status === "paid" && order.status === "pending") {
    const transactionDate = new Date().toISOString().split("T")[0];
    const shippingDueBy = calculateShippingDueBy(transactionDate, order.has_custom_items);

    db.prepare(
      `UPDATE orders SET
        status = 'paid', payment_status = 'paid',
        transaction_date = ?, shipping_due_by = ?,
        updated_at = datetime('now')
      WHERE id = ?`
    ).run(transactionDate, shippingDueBy, order.id);

    const items = db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(order.id);
    for (const item of items) {
      if (item.article_id) {
        db.prepare(
          "UPDATE articles SET status = 'paid', updated_at = datetime('now') WHERE id = ?"
        ).run(item.article_id);
      }
    }

    return res.json({ message: "Bestellung als bezahlt markiert", shippingDueBy });
  }

  if (status === "shipped") {
    const date = shippedDate || new Date().toISOString().split("T")[0];

    db.prepare(
      `UPDATE orders SET
        status = 'shipped', shipped_date = ?,
        updated_at = datetime('now')
      WHERE id = ?`
    ).run(date, order.id);

    const items = db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(order.id);
    for (const item of items) {
      if (item.article_id) {
        db.prepare(
          "UPDATE articles SET status = 'shipped', updated_at = datetime('now') WHERE id = ?"
        ).run(item.article_id);
      }
    }

    return res.json({ message: `Bestellung als versendet markiert am ${date}` });
  }

  if (status === "cancelled") {
    db.prepare(
      "UPDATE orders SET status = 'cancelled', updated_at = datetime('now') WHERE id = ?"
    ).run(order.id);

    const items = db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(order.id);
    for (const item of items) {
      if (item.article_id) {
        db.prepare(
          "UPDATE articles SET status = 'available', updated_at = datetime('now') WHERE id = ?"
        ).run(item.article_id);
      }
    }

    return res.json({ message: "Bestellung storniert" });
  }

  res.status(400).json({ error: "Ungültiger Statuswechsel" });
});

export default router;
