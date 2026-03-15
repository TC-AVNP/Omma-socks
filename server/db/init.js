import Database from "better-sqlite3";
import bcrypt from "bcrypt";
import path from "path";
import { fileURLToPath } from "url";
import config from "../config/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "..", "data", "shop.db");

let db;

export function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initTables();
    seedAdmin();
  }
  return db;
}

function initTables() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item_type TEXT NOT NULL CHECK(item_type IN ('socks', 'baby_clothes')),
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      size TEXT NOT NULL,
      color TEXT NOT NULL,
      wool_type TEXT NOT NULL,
      price_cents INTEGER NOT NULL,
      photo_filename TEXT NOT NULL,
      is_custom_template INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'available'
        CHECK(status IN ('available', 'reserved', 'paid', 'shipped', 'cancelled')),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS custom_wool_options (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      wool_type TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      photo_filename TEXT,
      price_modifier REAL NOT NULL DEFAULT 1.20,
      available INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT,
      shipping_street TEXT NOT NULL,
      shipping_city TEXT NOT NULL,
      shipping_postal_code TEXT NOT NULL,
      shipping_country TEXT NOT NULL,
      gift_for TEXT,
      shipping_zone TEXT NOT NULL CHECK(shipping_zone IN ('DE', 'EU', 'INT')),
      shipping_fee_cents INTEGER NOT NULL,
      subtotal_cents INTEGER NOT NULL,
      total_cents INTEGER NOT NULL,
      payment_method TEXT NOT NULL CHECK(payment_method IN ('credit_card', 'bank_transfer')),
      payment_reference TEXT,
      payment_status TEXT NOT NULL DEFAULT 'pending'
        CHECK(payment_status IN ('pending', 'paid', 'failed')),
      transaction_date TEXT,
      shipping_due_by TEXT,
      shipped_date TEXT,
      has_custom_items INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'pending'
        CHECK(status IN ('pending', 'paid', 'shipped', 'cancelled')),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL REFERENCES orders(id),
      article_id INTEGER,
      is_custom INTEGER NOT NULL DEFAULT 0,
      custom_wool_type TEXT,
      custom_size TEXT,
      custom_color TEXT,
      title TEXT NOT NULL,
      price_cents INTEGER NOT NULL,
      photo_filename TEXT
    );

    CREATE TABLE IF NOT EXISTS contact_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT,
      message TEXT NOT NULL,
      journey_data TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      replied INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS google_reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      text TEXT NOT NULL,
      time TEXT NOT NULL,
      profile_photo_url TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS content_blocks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      block_key TEXT NOT NULL,
      locale TEXT NOT NULL DEFAULT 'de',
      title TEXT,
      body TEXT,
      image_filename TEXT,
      page TEXT NOT NULL DEFAULT 'home',
      sort_order INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(block_key, locale)
    );

    CREATE INDEX IF NOT EXISTS idx_articles_status ON articles(status);
    CREATE INDEX IF NOT EXISTS idx_articles_size ON articles(size);
    CREATE INDEX IF NOT EXISTS idx_articles_item_type ON articles(item_type);
    CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
    CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
    CREATE INDEX IF NOT EXISTS idx_content_blocks_page ON content_blocks(page, locale);
  `);

  // Stripe columns migration (safe to run on existing DBs)
  const orderCols = db.prepare("PRAGMA table_info(orders)").all().map((c) => c.name);
  // Review photo column migration
  const reviewCols = db.prepare("PRAGMA table_info(google_reviews)").all().map((c) => c.name);
  if (!reviewCols.includes("photo_filename")) {
    db.exec("ALTER TABLE google_reviews ADD COLUMN photo_filename TEXT");
  }

  if (!orderCols.includes("stripe_session_id")) {
    db.exec("ALTER TABLE orders ADD COLUMN stripe_session_id TEXT");
  }
  if (!orderCols.includes("stripe_payment_intent")) {
    db.exec("ALTER TABLE orders ADD COLUMN stripe_payment_intent TEXT");
  }
}

function seedAdmin() {
  const existing = db
    .prepare("SELECT id FROM admin_users WHERE username = ?")
    .get(config.admin.username);

  if (!existing) {
    const hash = bcrypt.hashSync(config.admin.password, 10);
    db.prepare("INSERT INTO admin_users (username, password_hash) VALUES (?, ?)").run(
      config.admin.username,
      hash
    );
    console.log(`Admin user '${config.admin.username}' created.`);
  }
}

export default getDb;
