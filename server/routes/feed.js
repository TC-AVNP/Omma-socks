import { Router } from "express";
import { getDb } from "../db/init.js";

const router = Router();

// GET /api/feed/google-merchant.xml
router.get("/google-merchant.xml", (req, res) => {
  const db = getDb();
  const articles = db
    .prepare("SELECT * FROM articles WHERE status = 'available' AND is_custom_template = 0 ORDER BY created_at DESC")
    .all();

  const origin = `${req.protocol}://${req.get("host")}`;

  const items = articles.map((a) => {
    const price = (a.price_cents / 100).toFixed(2);
    const imageUrl = a.photo_filename ? `${origin}/uploads/${a.photo_filename}` : "";
    const link = `${origin}/shop/article/${a.id}`;
    const category = a.item_type === "baby_clothes"
      ? "Apparel &amp; Accessories &gt; Clothing &gt; Baby &amp; Toddler Clothing"
      : "Apparel &amp; Accessories &gt; Clothing &gt; Underwear &amp; Socks &gt; Socks";

    return `    <item>
      <g:id>${a.id}</g:id>
      <title><![CDATA[${a.title}]]></title>
      <description><![CDATA[${a.description}]]></description>
      <link>${link}</link>
      <g:image_link>${imageUrl}</g:image_link>
      <g:price>${price} EUR</g:price>
      <g:availability>in_stock</g:availability>
      <g:condition>new</g:condition>
      <g:brand>Oma's Strickwaren</g:brand>
      <g:google_product_category>${category}</g:google_product_category>
      <g:product_type><![CDATA[Handgestrickte ${a.item_type === "socks" ? "Socken" : "Babykleidung"}]]></g:product_type>
      <g:size>${a.size}</g:size>
      <g:color><![CDATA[${a.color}]]></g:color>
      <g:material><![CDATA[${a.wool_type}]]></g:material>
      <g:gender>unisex</g:gender>
      <g:age_group>${a.item_type === "baby_clothes" ? "infant" : "adult"}</g:age_group>
      <g:item_group_id>${a.item_type}</g:item_group_id>
      <g:shipping>
        <g:country>DE</g:country>
        <g:price>4.99 EUR</g:price>
      </g:shipping>
    </item>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Oma's Strickwaren</title>
    <link>${origin}</link>
    <description>Handgestrickte Socken und Babykleidung aus Süddeutschland</description>
${items.join("\n")}
  </channel>
</rss>`;

  res.set("Content-Type", "application/xml");
  res.set("Content-Disposition", "attachment; filename=google-merchant-feed.xml");
  res.send(xml);
});

export default router;
