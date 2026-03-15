import { Router } from "express";
import { getDb } from "../db/init.js";
import { generateOrderNumber } from "../services/orderNumber.js";
import { calculateShippingDueBy } from "../services/businessDays.js";
import { getShippingZone } from "../config/shipping-rates.js";
import { validateAddress } from "../services/addressValidation.js";
import { sendOrderConfirmationEmail } from "../services/email.js";

const router = Router();

router.post("/", (req, res) => {
  const db = getDb();
  const {
    items,
    customerName,
    customerEmail,
    customerPhone,
    shippingStreet,
    shippingCity,
    shippingPostalCode,
    shippingCountry,
    giftFor,
    paymentMethod,
  } = req.body;

  if (!items || !items.length) {
    return res.status(400).json({ errorCode: "errors.emptyCart" });
  }

  if (!customerName || !customerEmail || !shippingStreet || !shippingCity || !shippingPostalCode || !shippingCountry) {
    return res.status(400).json({ errorCode: "errors.requiredFields" });
  }

  if (!paymentMethod || !["credit_card", "bank_transfer"].includes(paymentMethod)) {
    return res.status(400).json({ errorCode: "errors.selectPayment" });
  }

  const addressErrors = validateAddress({
    street: shippingStreet,
    city: shippingCity,
    postalCode: shippingPostalCode,
    country: shippingCountry,
  });

  if (addressErrors.length > 0) {
    return res.status(400).json({ errorCodes: addressErrors });
  }

  const { zone, fee_cents } = getShippingZone(shippingCountry.toUpperCase());

  const createOrder = db.transaction(() => {
    let subtotal = 0;
    let hasCustomItems = false;
    const resolvedItems = [];

    for (const item of items) {
      if (item.isCustom) {
        hasCustomItems = true;
        resolvedItems.push({
          isCustom: true,
          title: item.title,
          priceCents: item.priceCents,
          customWoolType: item.customWoolType,
          customSize: item.customSize,
          customColor: item.customColor,
          photoFilename: item.photoFilename || null,
        });
        subtotal += item.priceCents;
      } else {
        const article = db
          .prepare("SELECT * FROM articles WHERE id = ? AND status = 'available'")
          .get(item.articleId);

        if (!article) {
          throw { errorCode: "errors.articleUnavailable", title: item.title || item.articleId };
        }

        db.prepare(
          "UPDATE articles SET status = 'reserved', updated_at = datetime('now') WHERE id = ?"
        ).run(article.id);

        resolvedItems.push({
          isCustom: false,
          articleId: article.id,
          title: article.title,
          priceCents: article.price_cents,
          photoFilename: article.photo_filename,
        });
        subtotal += article.price_cents;
      }
    }

    const orderNumber = generateOrderNumber();
    const totalCents = subtotal + fee_cents;

    const result = db
      .prepare(
        `INSERT INTO orders (
          order_number, customer_name, customer_email, customer_phone,
          shipping_street, shipping_city, shipping_postal_code, shipping_country,
          gift_for, shipping_zone, shipping_fee_cents, subtotal_cents, total_cents,
          payment_method, has_custom_items, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
      )
      .run(
        orderNumber, customerName, customerEmail, customerPhone || null,
        shippingStreet, shippingCity, shippingPostalCode, shippingCountry.toUpperCase(),
        giftFor || null, zone, fee_cents, subtotal, totalCents,
        paymentMethod, hasCustomItems ? 1 : 0
      );

    const orderId = result.lastInsertRowid;

    for (const item of resolvedItems) {
      db.prepare(
        `INSERT INTO order_items (
          order_id, article_id, is_custom, custom_wool_type, custom_size, custom_color,
          title, price_cents, photo_filename
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        orderId,
        item.articleId || null,
        item.isCustom ? 1 : 0,
        item.customWoolType || null,
        item.customSize || null,
        item.customColor || null,
        item.title,
        item.priceCents,
        item.photoFilename || null
      );
    }

    return { orderId, orderNumber, totalCents, fee_cents, subtotal, resolvedItems };
  });

  try {
    const order = createOrder();
    res.json({
      orderNumber: order.orderNumber,
      total: order.totalCents,
      subtotal: order.subtotal,
      shippingFee: order.fee_cents,
      paymentMethod,
    });
  } catch (err) {
    if (err.errorCode) {
      res.status(409).json({ errorCode: err.errorCode, title: err.title });
    } else {
      res.status(409).json({ errorCode: "errors.unknown" });
    }
  }
});

router.post("/:orderNumber/confirm-payment", (req, res) => {
  const db = getDb();
  const { orderNumber } = req.params;
  const order = db.prepare("SELECT * FROM orders WHERE order_number = ?").get(orderNumber);

  if (!order) {
    return res.status(404).json({ error: "Bestellung nicht gefunden" });
  }

  if (order.payment_status === "paid") {
    return res.json({ message: "Zahlung bereits bestätigt", orderNumber });
  }

  const transactionDate = new Date().toISOString().split("T")[0];
  const shippingDueBy = calculateShippingDueBy(transactionDate, order.has_custom_items);

  db.prepare(
    `UPDATE orders SET
      payment_status = 'paid', status = 'paid',
      transaction_date = ?, shipping_due_by = ?,
      updated_at = datetime('now')
    WHERE id = ?`
  ).run(transactionDate, shippingDueBy, order.id);

  const orderItems = db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(order.id);
  for (const item of orderItems) {
    if (item.article_id) {
      db.prepare(
        "UPDATE articles SET status = 'paid', updated_at = datetime('now') WHERE id = ?"
      ).run(item.article_id);
    }
  }

  sendOrderConfirmationEmail({ order: { ...order, order_number: orderNumber }, items: orderItems }).catch(console.error);

  res.json({
    message: "Zahlung bestätigt",
    orderNumber,
    shippingDueBy,
  });
});

router.get("/:orderNumber/status", (req, res) => {
  const db = getDb();
  const order = db
    .prepare(
      "SELECT order_number, status, payment_status, shipped_date, shipping_due_by, has_custom_items FROM orders WHERE order_number = ?"
    )
    .get(req.params.orderNumber);

  if (!order) {
    return res.status(404).json({ error: "Bestellung nicht gefunden" });
  }

  const items = db
    .prepare("SELECT title, price_cents, photo_filename, is_custom FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_number = ?)")
    .all(req.params.orderNumber);

  res.json({ ...order, items });
});

export default router;
