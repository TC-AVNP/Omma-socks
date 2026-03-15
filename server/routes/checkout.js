import { Router } from "express";
import Stripe from "stripe";
import { getDb } from "../db/init.js";
import config from "../config/index.js";

const router = Router();

function getStripe() {
  if (!config.stripe.secretKey) {
    throw new Error("Stripe ist nicht konfiguriert.");
  }
  return new Stripe(config.stripe.secretKey);
}

// POST /api/checkout/create-session
// Creates a Stripe Checkout Session for a pending order
router.post("/create-session", (req, res) => {
  const { orderNumber } = req.body;

  if (!orderNumber) {
    return res.status(400).json({ errorCode: "errors.orderNumberMissing" });
  }

  const db = getDb();
  const order = db
    .prepare("SELECT * FROM orders WHERE order_number = ? AND status = 'pending'")
    .get(orderNumber);

  if (!order) {
    return res.status(404).json({ errorCode: "errors.orderNotFound" });
  }

  const items = db
    .prepare("SELECT * FROM order_items WHERE order_id = ?")
    .all(order.id);

  const stripe = getStripe();

  const lineItems = items.map((item) => ({
    price_data: {
      currency: "eur",
      product_data: {
        name: item.title,
      },
      unit_amount: item.price_cents,
    },
    quantity: 1,
  }));

  // Add shipping as a line item
  if (order.shipping_fee_cents > 0) {
    lineItems.push({
      price_data: {
        currency: "eur",
        product_data: {
          name: `Versand (${order.shipping_zone})`,
        },
        unit_amount: order.shipping_fee_cents,
      },
      quantity: 1,
    });
  }

  const origin = req.headers.origin || `http://localhost:${config.port}`;

  stripe.checkout.sessions
    .create({
      line_items: lineItems,
      mode: "payment",
      success_url: `${origin}/checkout/success?order=${orderNumber}&method=credit_card&total=${order.total_cents}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout?stripe_cancelled=1`,
      payment_intent_data: {
        description: `Oma's Strickwaren - Bestellung ${orderNumber}`,
      },
      metadata: {
        order_number: orderNumber,
      },
      customer_email: order.customer_email,
    })
    .then((session) => {
      // Store the Stripe session ID on the order
      db.prepare(
        "UPDATE orders SET stripe_session_id = ?, updated_at = datetime('now') WHERE id = ?"
      ).run(session.id, order.id);

      res.json({ url: session.url });
    })
    .catch((err) => {
      console.error("Stripe session error:", err.message);
      res.status(500).json({ errorCode: "errors.paymentInitFailed" });
    });
});

// GET /api/checkout/config - returns publishable key
router.get("/config", (_req, res) => {
  res.json({
    publishableKey: config.stripe.publishableKey || null,
    stripeEnabled: !!config.stripe.secretKey,
  });
});

export default router;
