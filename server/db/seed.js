import { getDb } from "./init.js";

const db = getDb();

// Seed wool options for custom orders
const woolOptions = [
  {
    wool_type: "merino",
    name: "Merinowolle",
    description:
      "Feinste Merinowolle - besonders weich, kratzt nicht, ideal für empfindliche Haut. Temperaturregulierend und feuchtigkeitsabsorbierend.",
  },
  {
    wool_type: "alpaka",
    name: "Alpakawolle",
    description:
      "Luxuriöse Alpakawolle - seidig weich, hypoallergen und wärmer als Schafwolle. Besonders langlebig und formbeständig.",
  },
  {
    wool_type: "schurwolle",
    name: "Schurwolle",
    description:
      "Klassische Schurwolle - robust, strapazierfähig und natürlich warm. Das traditionelle Material für handgestrickte Socken.",
  },
  {
    wool_type: "baumwolle",
    name: "Bio-Baumwolle",
    description:
      "Weiche Bio-Baumwolle - leicht und atmungsaktiv. Perfekt für wärmere Tage und Menschen, die keine Wolle vertragen.",
  },
  {
    wool_type: "kaschmir",
    name: "Kaschmirwolle",
    description:
      "Edle Kaschmirmischung - das Nonplusultra an Weichheit und Wärme. Ein besonderes Geschenk für besondere Menschen.",
  },
];

for (const option of woolOptions) {
  const existing = db
    .prepare("SELECT id FROM custom_wool_options WHERE wool_type = ?")
    .get(option.wool_type);

  if (!existing) {
    db.prepare(
      "INSERT INTO custom_wool_options (wool_type, name, description) VALUES (?, ?, ?)"
    ).run(option.wool_type, option.name, option.description);
  }
}

// Seed some sample articles
const sampleArticles = [
  {
    item_type: "socks",
    title: "Kuschelsocken Alpenrose",
    description: "Handgestrickte Socken aus weicher Merinowolle in warmem Alpenrosa. Perfekt für gemütliche Winterabende.",
    size: "38",
    color: "Rosa",
    wool_type: "Merinowolle",
    price_cents: 2490,
    photo_filename: "sample-1.jpg",
  },
  {
    item_type: "socks",
    title: "Wandersocken Bergwald",
    description: "Robuste handgestrickte Socken aus Schurwolle in naturgrün. Ideal für Wanderungen und Outdoor-Abenteuer.",
    size: "42",
    color: "Grün",
    wool_type: "Schurwolle",
    price_cents: 2290,
    photo_filename: "sample-2.jpg",
  },
  {
    item_type: "socks",
    title: "Feinsocken Schneeflocke",
    description: "Elegante handgestrickte Socken aus Alpakawolle in Cremeweiss mit zartem Muster. Unvergleichlich weich.",
    size: "39",
    color: "Creme",
    wool_type: "Alpakawolle",
    price_cents: 3490,
    photo_filename: "sample-3.jpg",
  },
  {
    item_type: "socks",
    title: "Hüttensocken Enzian",
    description: "Warme handgestrickte Socken aus Merinowolle in leuchtendem Blau. Ein Hauch bayerischer Tradition.",
    size: "40",
    color: "Blau",
    wool_type: "Merinowolle",
    price_cents: 2490,
    photo_filename: "sample-4.jpg",
  },
  {
    item_type: "socks",
    title: "Gemütlichkeitssocken Herbstlaub",
    description: "Handgestrickte Socken aus Bio-Baumwolle in warmen Herbsttönen. Leicht und atmungsaktiv für jeden Tag.",
    size: "38",
    color: "Orange",
    wool_type: "Bio-Baumwolle",
    price_cents: 1990,
    photo_filename: "sample-5.jpg",
  },
  {
    item_type: "socks",
    title: "Luxussocken Edelweiss",
    description: "Handgestrickte Premiumsocken aus feiner Kaschmirmischung in elegantem Grau. Ein Traum für die Füße.",
    size: "41",
    color: "Grau",
    wool_type: "Kaschmirmischung",
    price_cents: 4490,
    photo_filename: "sample-6.jpg",
  },
  {
    item_type: "baby_clothes",
    title: "Babysöckchen Sonnenschein",
    description: "Winzige handgestrickte Babysocken aus weichster Merinowolle in fröhlichem Gelb. Für die kleinsten Füße.",
    size: "16",
    color: "Gelb",
    wool_type: "Merinowolle",
    price_cents: 1490,
    photo_filename: "sample-7.jpg",
  },
  {
    item_type: "socks",
    title: "Wintersocken Glühwein",
    description: "Dicke handgestrickte Socken aus Schurwolle in tiefem Weinrot. Halten warm wie ein Becher Glühwein.",
    size: "43",
    color: "Weinrot",
    wool_type: "Schurwolle",
    price_cents: 2690,
    photo_filename: "sample-8.jpg",
  },
];

for (const article of sampleArticles) {
  const existing = db
    .prepare("SELECT id FROM articles WHERE title = ?")
    .get(article.title);

  if (!existing) {
    db.prepare(
      `INSERT INTO articles (item_type, title, description, size, color, wool_type, price_cents, photo_filename)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      article.item_type,
      article.title,
      article.description,
      article.size,
      article.color,
      article.wool_type,
      article.price_cents,
      article.photo_filename
    );
  }
}

// Seed sample Google reviews
const sampleReviews = [
  {
    author_name: "Maria K.",
    rating: 5,
    text: "Die besten Socken, die ich je getragen habe! So weich und warm. Man merkt die Liebe, die in jedes Paar gesteckt wird.",
    time: "2026-01-15",
  },
  {
    author_name: "Thomas B.",
    rating: 5,
    text: "Habe Socken für die ganze Familie bestellt. Alle sind begeistert! Die Qualität ist unvergleichlich.",
    time: "2026-02-03",
  },
  {
    author_name: "Anna M.",
    rating: 4,
    text: "Wunderschöne Socken, toll als Geschenk. Versand war schnell und die Verpackung liebevoll.",
    time: "2026-02-20",
  },
  {
    author_name: "Stefan W.",
    rating: 5,
    text: "Meine Frau liebt die Alpakasocken! Perfekt für kalte Winterabende. Werde definitiv wieder bestellen.",
    time: "2026-03-01",
  },
  {
    author_name: "Claudia R.",
    rating: 5,
    text: "Endlich Socken, die nicht kratzen! Die Merinowolle ist ein Traum. Danke, liebe Oma!",
    time: "2026-03-10",
  },
];

for (const review of sampleReviews) {
  const existing = db
    .prepare("SELECT id FROM google_reviews WHERE author_name = ? AND text = ?")
    .get(review.author_name, review.text);

  if (!existing) {
    db.prepare(
      "INSERT INTO google_reviews (author_name, rating, text, time) VALUES (?, ?, ?, ?)"
    ).run(review.author_name, review.rating, review.text, review.time);
  }
}

// Seed CMS content blocks (German + English)
const contentBlocks = [
  // Homepage - German
  {
    block_key: "home_hero",
    locale: "de",
    title: "Handgestrickte Socken\nmit Liebe gemacht",
    body: "Jedes Paar ein Unikat — liebevoll von Hand gestrickt von unserer Oma in Süddeutschland. Aus feinster Wolle, für warme Füße und ein gutes Gefühl.",
    page: "home",
    sort_order: 1,
  },
  {
    block_key: "home_story",
    locale: "de",
    title: "Unsere Geschichte",
    body: "Seit über 40 Jahren strickt unsere Oma mit Hingabe und Können die schönsten Socken Süddeutschlands. Was als Hobby begann, ist heute eine Leidenschaft, die Füße in ganz Deutschland und darüber hinaus wärmt.\n\nJedes Paar wird sorgfältig von Hand gefertigt — aus ausgewählten Wollsorten, die nicht nur warm halten, sondern auch atmen lassen. Keine Massenware, kein Fabrikfaden — nur echte Handarbeit mit Herz.",
    page: "home",
    sort_order: 2,
  },
  {
    block_key: "home_cta",
    locale: "de",
    title: "Wunschsocken nach Maß",
    body: "Ihre Lieblingsgröße in Ihrer Lieblingswolle — handgestrickt nur für Sie. Individuelle Bestellungen innerhalb von zwei Wochen fertig.",
    page: "home",
    sort_order: 3,
  },
  // Homepage - English
  {
    block_key: "home_hero",
    locale: "en",
    title: "Hand-Knitted Socks\nmade with love",
    body: "Each pair one of a kind — lovingly hand-knitted by our grandma in Southern Germany. Made from the finest yarns, for warm feet and a warm heart.",
    page: "home",
    sort_order: 1,
  },
  {
    block_key: "home_story",
    locale: "en",
    title: "Our Story",
    body: "For over 40 years, our grandma has been knitting the finest socks in Southern Germany with dedication and skill. What started as a hobby has become a passion that warms feet across Germany and beyond.\n\nEach pair is carefully crafted by hand — from selected yarns that not only keep you warm but also let your feet breathe. No mass production, no factory thread — just genuine handcraft with heart.",
    page: "home",
    sort_order: 2,
  },
  {
    block_key: "home_cta",
    locale: "en",
    title: "Custom-Made Socks",
    body: "Your favourite size in your favourite yarn — hand-knitted just for you. Custom orders ready within two weeks.",
    page: "home",
    sort_order: 3,
  },
  // Checkout success page
  {
    block_key: "checkout_success",
    locale: "de",
    title: "Vielen Dank für Ihre Bestellung!",
    body: "",
    page: "checkout",
    sort_order: 1,
  },
  {
    block_key: "checkout_success",
    locale: "en",
    title: "Thank you for your order!",
    body: "",
    page: "checkout",
    sort_order: 1,
  },
  // Q&A - German
  {
    block_key: "qa_1",
    locale: "de",
    title: "Warum sind handgestrickte Socken so angenehm zu tragen?",
    body: "Handgestrickte Socken passen sich durch ihre natürliche Elastizität perfekt an die Form Ihres Fußes an. Im Gegensatz zu industriell gefertigten Socken haben sie keine störenden Nähte und der Strick ist lockerer und atmungsaktiver. Das Ergebnis: ein Tragegefühl wie eine sanfte Umarmung für Ihre Füße.",
    page: "qa",
    sort_order: 1,
  },
  {
    block_key: "qa_2",
    locale: "de",
    title: "Welche Wolle hält die Füße am wärmsten?",
    body: "Merinowolle und Alpakawolle sind die wärmsten natürlichen Fasern. Merinowolle hat feine, gekräuselte Fasern, die winzige Lufttaschen bilden und so hervorragend isolieren. Alpakawolle ist sogar noch wärmer und dabei leichter als Schafwolle. Beide Wollarten regulieren die Temperatur: Sie halten warm bei Kälte und kühlen bei Wärme.",
    page: "qa",
    sort_order: 2,
  },
  {
    block_key: "qa_3",
    locale: "de",
    title: "Wie atmen die verschiedenen Wollsorten?",
    body: "Natürliche Wolle ist von Natur aus atmungsaktiv. Merinowolle kann bis zu 35% ihres Eigengewichts an Feuchtigkeit aufnehmen, ohne sich nass anzufühlen. Die Feuchtigkeit wird vom Fuß weggeleitet und an die Luft abgegeben — so bleiben Ihre Füße trocken und angenehm temperiert. Bio-Baumwolle ist besonders leicht und eignet sich perfekt für wärmere Tage.",
    page: "qa",
    sort_order: 3,
  },
  {
    block_key: "qa_4",
    locale: "de",
    title: "Wie pflege ich meine handgestrickten Socken?",
    body: "Waschen Sie Ihre Socken von Hand oder im Wollwaschprogramm bei maximal 30°C mit einem milden Wollwaschmittel. Nicht im Trockner trocknen — legen Sie die Socken flach zum Trocknen aus. So behalten sie ihre Form und Weichheit über viele Jahre.",
    page: "qa",
    sort_order: 4,
  },
  {
    block_key: "qa_5",
    locale: "de",
    title: "Kann ich Socken in meiner Wunschfarbe bestellen?",
    body: "Ja! Über unsere Maßanfertigungsoption können Sie Ihre Lieblingswolle und Wunschfarbe wählen. Die Socken werden dann innerhalb von zwei Wochen individuell für Sie gestrickt. Der Aufpreis für Maßanfertigungen beträgt 20%.",
    page: "qa",
    sort_order: 5,
  },
  // Q&A - English
  {
    block_key: "qa_1",
    locale: "en",
    title: "Why are hand-knitted socks so comfortable to wear?",
    body: "Hand-knitted socks adapt perfectly to the shape of your foot due to their natural elasticity. Unlike factory-made socks, they have no irritating seams and the knit is looser and more breathable. The result: a wearing experience like a gentle hug for your feet.",
    page: "qa",
    sort_order: 1,
  },
  {
    block_key: "qa_2",
    locale: "en",
    title: "Which yarn keeps feet warmest?",
    body: "Merino wool and alpaca wool are the warmest natural fibres. Merino wool has fine, crimped fibres that create tiny air pockets for excellent insulation. Alpaca wool is even warmer and lighter than sheep wool. Both yarn types regulate temperature: they keep you warm in the cold and cool in the heat.",
    page: "qa",
    sort_order: 2,
  },
  {
    block_key: "qa_3",
    locale: "en",
    title: "How breathable are the different yarn types?",
    body: "Natural wool is naturally breathable. Merino wool can absorb up to 35% of its own weight in moisture without feeling wet. Moisture is wicked away from the foot and released into the air — keeping your feet dry and comfortably tempered. Organic cotton is particularly light and perfect for warmer days.",
    page: "qa",
    sort_order: 3,
  },
  {
    block_key: "qa_4",
    locale: "en",
    title: "How do I care for my hand-knitted socks?",
    body: "Wash your socks by hand or on a wool cycle at max 30°C with a gentle wool detergent. Do not tumble dry — lay the socks flat to dry. This way they keep their shape and softness for many years.",
    page: "qa",
    sort_order: 4,
  },
  {
    block_key: "qa_5",
    locale: "en",
    title: "Can I order socks in my preferred colour?",
    body: "Yes! Through our custom order option, you can choose your favourite yarn and colour. The socks will then be individually knitted for you within two weeks. The surcharge for custom orders is 20%.",
    page: "qa",
    sort_order: 5,
  },
];

const insertContent = db.prepare(
  `INSERT OR IGNORE INTO content_blocks (block_key, locale, title, body, image_filename, page, sort_order)
   VALUES (?, ?, ?, ?, ?, ?, ?)`
);

for (const block of contentBlocks) {
  insertContent.run(
    block.block_key,
    block.locale,
    block.title || null,
    block.body || null,
    block.image_filename || null,
    block.page,
    block.sort_order
  );
}

console.log("Seed data inserted successfully!");
