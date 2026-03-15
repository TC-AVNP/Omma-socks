import { Router } from "express";
import Stripe from "stripe";
import { getDb } from "../db/init.js";
import { calculateShippingDueBy } from "../services/businessDays.js";
import { sendOrderConfirmationEmail } from "../services/email.js";
import config from "../config/index.js";

const router = Router();

// POST /api/webhooks/stripe
// Must receive the raw body (not JSON-parsed) for signature verification
router.post("/stripe", (req, res) => {
  if (!config.stripe.secretKey) {
    return res.status(400).send("Stripe not configured");
  }

  const stripe = new Stripe(config.stripe.secretKey);
  const sig = req.headers["stripe-signature"];

  let event;

  try {
    if (config.stripe.webhookSecret) {
      event = stripe.webhooks.constructEvent(req.body, sig, config.stripe.webhookSecret);
    } else {
      // In dev without webhook secret, parse the raw body
      event = JSON.parse(req.body.toString());
    }
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderNumber = session.metadata?.order_number;

    if (!orderNumber) {
      console.error("Webhook: no order_number in session metadata");
      return res.json({ received: true });
    }

    const db = getDb();
    const order = db
      .prepare("SELECT * FROM orders WHERE order_number = ?")
      .get(orderNumber);

    if (!order) {
      console.error("Webhook: order not found:", orderNumber);
      return res.json({ received: true });
    }

    // Already processed
    if (order.status === "paid" || order.status === "shipped") {
      return res.json({ received: true });
    }

    const transactionDate = new Date().toISOString().split("T")[0];
    const shippingDueBy = calculateShippingDueBy(transactionDate, order.has_custom_items);

    db.prepare(
      `UPDATE orders SET
        payment_status = 'paid', status = 'paid',
        transaction_date = ?, shipping_due_by = ?,
        stripe_payment_intent = ?,
        updated_at = datetime('now')
      WHERE id = ?`
    ).run(transactionDate, shippingDueBy, session.payment_intent, order.id);

    // Update article statuses
    const orderItems = db
      .prepare("SELECT * FROM order_items WHERE order_id = ?")
      .all(order.id);

    for (const item of orderItems) {
      if (item.article_id) {
        db.prepare(
          "UPDATE articles SET status = 'paid', updated_at = datetime('now') WHERE id = ?"
        ).run(item.article_id);
      }
    }

    // Send confirmation email
    sendOrderConfirmationEmail({
      order: { ...order, order_number: orderNumber },
      items: orderItems,
    }).catch(console.error);

    console.log(`Payment confirmed via Stripe for order ${orderNumber}`);
  }

  res.json({ received: true });
});

export default router;
