import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import session from "express-session";
import SqliteStore from "better-sqlite3-session-store";
import path from "path";
import { fileURLToPath } from "url";

import config from "./config/index.js";
import { getDb } from "./db/init.js";
import { errorHandler } from "./middleware/errorHandler.js";

import articlesRouter from "./routes/articles.js";
import customWoolRouter from "./routes/customWool.js";
import ordersRouter from "./routes/orders.js";
import shippingRouter from "./routes/shipping.js";
import contactRouter from "./routes/contact.js";
import reviewsRouter from "./routes/reviews.js";

import adminAuthRouter from "./routes/admin/auth.js";
import adminArticlesRouter from "./routes/admin/articles.js";
import adminOrdersRouter from "./routes/admin/orders.js";
import adminContactsRouter from "./routes/admin/contacts.js";
import adminReviewsRouter from "./routes/admin/reviews.js";
import adminWoolRouter from "./routes/admin/woolOptions.js";
import contentRouter from "./routes/content.js";
import adminContentRouter from "./routes/admin/content.js";
import checkoutRouter from "./routes/checkout.js";
import feedRouter from "./routes/feed.js";
import webhooksRouter from "./routes/webhooks.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// Initialize database
const db = getDb();

// Session store
const BetterSqlite3Store = SqliteStore(session);
const sessionStore = new BetterSqlite3Store({
  client: db,
  expired: { clear: true, intervalMs: 900000 },
});

// Middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: false,
  })
);
app.use(cors({ origin: true, credentials: true }));

// Stripe webhook needs raw body for signature verification — mount before express.json()
app.use("/api/webhooks", express.raw({ type: "application/json" }), webhooksRouter);

app.use(express.json());
app.use(
  session({
    store: sessionStore,
    secret: config.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "lax",
    },
  })
);

// Rate limiting for contact form
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Zu viele Anfragen. Bitte versuchen Sie es später erneut." },
});

// Static files for uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Public API routes
app.use("/api/articles", articlesRouter);
app.use("/api/custom-wool-options", customWoolRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/shipping", shippingRouter);
app.use("/api/contact", contactLimiter, contactRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/content", contentRouter);
app.use("/api/checkout", checkoutRouter);
app.use("/api/feed", feedRouter);

// Admin API routes
app.use("/api/admin", adminAuthRouter);
app.use("/api/admin/articles", adminArticlesRouter);
app.use("/api/admin/orders", adminOrdersRouter);
app.use("/api/admin/contacts", adminContactsRouter);
app.use("/api/admin/reviews", adminReviewsRouter);
app.use("/api/admin/wool-options", adminWoolRouter);
app.use("/api/admin/content", adminContentRouter);

// Serve client build in production
const clientDist = path.join(__dirname, "..", "client", "dist");
app.use(express.static(clientDist));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/") || req.path.startsWith("/uploads/")) {
    return next();
  }
  res.sendFile(path.join(clientDist, "index.html"));
});

// Error handler
app.use(errorHandler);

// Cleanup: revert stale reserved articles every 15 minutes
setInterval(() => {
  try {
    const cutoff = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    db.prepare(
      `UPDATE articles SET status = 'available', updated_at = datetime('now')
       WHERE status = 'reserved' AND updated_at < ?`
    ).run(cutoff);
  } catch (err) {
    console.error("Cleanup error:", err);
  }
}, 15 * 60 * 1000);

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});
