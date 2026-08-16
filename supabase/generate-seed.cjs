const fs = require("node:fs");
const path = require("node:path");

const categories = [
  ["Abstract", "abstract", "Gestural colour fields and architectural rhythm."],
  ["Landscape", "landscape", "Quiet horizons, weather, and remembered places."],
  ["Portrait", "portrait", "Faces held in stillness and interior light."],
  ["Contemporary", "contemporary", "Present-tense works from the studio practice."],
  ["Traditional", "traditional", "Lineage, craft, and classical composition."],
  ["Nature", "nature", "Botanical studies and living forms."],
  ["Spiritual", "spiritual", "Devotional space, silence, and ritual."],
  ["Modern", "modern", "Clarity of form and distilled geometry."],
];

const paintings = [
  ["Whispers of the Evening", "A contemporary exploration of light and silence across a dusk valley.", "Oil on canvas", "portrait", 90, 120, 85000, "landscape", 2023, true, false],
  ["River Hymn", "Water held in gold leaf and umber, moving without hurry.", "Oil on linen", "landscape", 140, 90, 124000, "landscape", 2024, true, false],
  ["Temple Silence", "A votive interior reduced to ochre, ash, and a single lamp.", "Acrylic on canvas", "portrait", 70, 100, 64000, "spiritual", 2022, false, true],
  ["Monsoon Geometry", "Rain as architecture: stacked planes of indigo and tin.", "Acrylic", "square", 80, 80, 72000, "abstract", 2024, true, false],
  ["The Last Orchard", "Fruit trees in late light, almost dissolving into the hill.", "Oil on canvas", "landscape", 150, 100, 168000, "nature", 2021, false, false],
  ["Portrait in Saffron", "A seated figure, gaze averted, wrapped in ceremonial cloth.", "Oil on linen", "portrait", 60, 80, 98000, "portrait", 2023, true, false],
  ["Blue Threshold", "A doorway of lapis that refuses to resolve into architecture.", "Mixed media", "portrait", 100, 140, 142000, "contemporary", 2025, true, false],
  ["Salt and Memory", "Coastal haze, a boat suggested more than drawn.", "Oil on board", "landscape", 120, 80, 56000, "landscape", 2020, false, false],
  ["Lotus After Rain", "Petals as pale architecture over dark water.", "Watercolour", "square", 50, 50, 28000, "spiritual", 2024, false, false],
  ["Kanchipuram Dusk", "Temple corridors collapsing into vermilion and soot.", "Oil on canvas", "portrait", 80, 110, 110000, "traditional", 2022, true, false],
  ["Still Life with Copper", "A quiet table, fruit, and a vessel catching the last window.", "Oil on linen", "landscape", 90, 70, 47000, "traditional", 2019, false, true],
  ["Night Field", "A black-green meadow under a high, unsentimental moon.", "Acrylic", "landscape", 160, 100, 155000, "nature", 2023, false, false],
  ["The Cartographer's Daughter", "Maps and skin, both slightly inaccurate, both beloved.", "Oil on canvas", "portrait", 75, 95, 88000, "portrait", 2024, true, false],
  ["Amber Procession", "Figures reduced to rhythm, moving through dust-gold air.", "Acrylic on linen", "landscape", 180, 90, 210000, "contemporary", 2025, true, false],
  ["White Courtyard", "Limewashed walls, a single neem shadow, noon.", "Oil on canvas", "square", 90, 90, 76000, "modern", 2021, false, false],
  ["Ganges at Banaras", "Steps, smoke, and a river that refuses a single colour.", "Oil on linen", "landscape", 130, 90, 198000, "spiritual", 2020, false, false],
  ["Study in Vermilion", "A colour field that behaves like a held breath.", "Acrylic", "portrait", 70, 100, 54000, "abstract", 2024, false, false],
  ["Olive Grove, Late August", "Heat made visible as pale silver leaves.", "Oil on canvas", "landscape", 110, 80, 92000, "nature", 2022, false, false],
  ["The Astronomer's Window", "Night interior with a telescope and a bowl of persimmons.", "Oil on board", "portrait", 55, 75, 43000, "contemporary", 2023, false, false],
  ["Folded Mountain", "A range simplified until it becomes almost a textile.", "Mixed media", "landscape", 140, 80, 133000, "modern", 2025, true, false],
  ["Bride with Marigold", "A young woman, flowers too bright for the grey room.", "Oil on linen", "portrait", 65, 90, 105000, "portrait", 2021, false, false],
  ["Rain on Copper Roofs", "A city afternoon, roofs turning to liquid.", "Watercolour", "landscape", 70, 50, 24000, "landscape", 2024, false, false],
  ["Black Kilim", "Geometry borrowed from a floor, given the dignity of a wall.", "Acrylic", "square", 100, 100, 87000, "abstract", 2022, false, false],
  ["Offering of Light", "Diya flames as a constellation on stone.", "Oil on canvas", "portrait", 80, 120, 119000, "spiritual", 2023, true, false],
  ["Winter Palms", "Unexpected cold in a tropical garden, leaves like metal.", "Oil on linen", "portrait", 90, 130, 99000, "nature", 2019, false, false],
  ["The Red Room", "Interior after Matisse, but quieter, and Indian in its textiles.", "Oil on canvas", "landscape", 120, 90, 175000, "contemporary", 2025, false, false],
  ["Lineage", "Three generations suggested in one seated silhouette.", "Charcoal and oil", "portrait", 70, 100, 68000, "traditional", 2020, false, true],
  ["Coastal Fugue", "Three horizontal bands: sea, salt, sky.", "Acrylic", "landscape", 160, 70, 64000, "modern", 2024, false, false],
  ["Peacock Fragment", "A single neck-curve of iridescence against raw linen.", "Mixed media", "portrait", 50, 80, 39000, "nature", 2023, false, false],
  ["Haveli Afternoon", "Carved jali screens turning sunlight into lace.", "Oil on canvas", "square", 85, 85, 112000, "traditional", 2021, false, false],
  ["Untitled (Indigo)", "A deep field with a single interruption of gold.", "Acrylic on linen", "portrait", 110, 160, 148000, "abstract", 2025, true, false],
  ["Fishermen at Dawn", "Boats as dark commas on a pale, working sea.", "Oil on board", "landscape", 100, 70, 52000, "landscape", 2018, false, true],
  ["The Scribe", "Hands, ink, and a page that has not yet decided its meaning.", "Oil on linen", "portrait", 60, 80, 77000, "portrait", 2022, false, false],
  ["After the Procession", "Streets emptied of festival, colour remaining in puddles.", "Acrylic", "landscape", 130, 90, 101000, "contemporary", 2024, false, false],
  ["Moon Well", "A circular water-court reflecting a night that is not ours.", "Oil on canvas", "square", 95, 95, 128000, "spiritual", 2023, false, false],
  ["Studio Wall, July", "Canvases stacked, a chair, dust in a south-facing beam.", "Oil on linen", "landscape", 110, 80, 58000, "modern", 2025, false, false],
  ["Tamarind Hour", "Late garden, fruit still hanging, air almost edible.", "Oil on canvas", "portrait", 80, 110, 83000, "nature", 2021, false, false],
  ["Gold Leaf Study IV", "A small devotion in metal leaf and graphite.", "Mixed media", "square", 40, 40, 18000, "abstract", 2024, false, false],
];

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function esc(s) {
  return s.replace(/'/g, "''");
}

const catSql = categories
  .map(
    ([name, slug, desc], i) =>
      `  ('${esc(name)}', '${slug}', '${esc(desc)}', ${i + 1})`,
  )
  .join(",\n");

let paintingSql = [];
let imageSql = [];

paintings.forEach((p, index) => {
  const [title, short, medium, orientation, w, h, price, cat, year, featured, sold] = p;
  const slug = slugify(title);
  const status = index === 37 ? "draft" : "published";
  const dims = `${w} × ${h} cm`;
  const long = `${short} Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.`;
  const soldAt = sold ? `'2025-11-02T10:00:00Z'` : "null";
  const qty = sold ? 0 : 1;
  const tags = `{${orientation},${cat},original}`;
  paintingSql.push(`  (
    '${esc(title)}', '${slug}', '${esc(short)}', '${esc(long)}', ${price}, 'INR',
    (select id from public.categories where slug = '${cat}'),
    '${esc(medium)}', '${dims}', ${w}, ${h}, '${orientation}', ${year}, 'Noor Rahman',
    '${status}', ${featured}, ${featured ? index + 1 : 0}, ${index + 1},
    '${tags}', '${esc(title)} | Atelier Noor', '${esc(short)}',
    ${index % 3 === 0}, ${index % 3 === 0 ? "'Teak floater frame'" : "null"},
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, ${qty}, ${soldAt}
  )`);
  const hImg = orientation === "landscape" ? 900 : orientation === "square" ? 1200 : 1600;
  const wImg = orientation === "landscape" ? 1600 : 1200;
  imageSql.push(`  (
    (select id from public.paintings where slug = '${slug}'),
    'https://picsum.photos/seed/${slug}/${wImg}/${hImg}',
    null,
    '${esc(title)} by Noor Rahman',
    0,
    true
  )`);
  if (index % 4 === 0) {
    imageSql.push(`  (
      (select id from public.paintings where slug = '${slug}'),
      'https://picsum.photos/seed/${slug}-detail/1200/1200',
      null,
      'Detail of ${esc(title)}',
      1,
      false
    )`);
  }
});

const sql = `-- Seed: gallery settings, categories, and sample original paintings
insert into public.gallery_settings (
  id, gallery_name, artist_name, contact_email, phone, address, currency,
  shipping_flat_rate, free_shipping_threshold, socials, footer_text, about, business_hours
) values (
  1,
  'Atelier Noor',
  'Noor Rahman',
  'studio@ateliernoor.art',
  '+91 40 0000 1847',
  'Studio 4, Banjara Hills, Hyderabad, India',
  'INR',
  2500,
  150000,
  '{"instagram":"https://instagram.com/ateliernoor","pinterest":"https://pinterest.com/ateliernoor"}'::jsonb,
  'Original paintings, offered with care. Hyderabad / worldwide.',
  '{
    "biography": "Noor Rahman (b. 1987, Hyderabad) paints from a south-facing studio above a neem-shaded courtyard. Trained in Hyderabad and later in Florence, she returns repeatedly to dusk, ritual, and the architecture of memory. Her work is held in private collections across India, the Gulf, and Europe.",
    "philosophy": "A painting should be quiet enough to live with. Colour is a form of hospitality; composition is a way of asking the viewer to stay. I am less interested in spectacle than in the hour after the guests have gone.",
    "studio": "The studio occupies a converted haveli wing in Banjara Hills. Visits are by appointment. The space is shared with a small library of pigments, linen, and unfinished conversations.",
    "exhibitions": "Selected exhibitions: India Art Fair (2024, 2022); Kochi-Muziris collateral (2023); Jehangir Art Gallery, Mumbai (2021); private salon, Florence (2018).",
    "portrait_url": "https://picsum.photos/seed/noor-rahman/900/1200"
  }'::jsonb,
  'Tuesday–Saturday, 11:00–18:00 IST. Sundays by appointment.'
)
on conflict (id) do update set gallery_name = excluded.gallery_name;

insert into public.categories (name, slug, description, display_order) values
${catSql}
on conflict (slug) do nothing;

insert into public.paintings (
  title, slug, short_description, description, price, currency, category_id,
  medium, dimensions, width_cm, height_cm, orientation, year_created, artist_name,
  status, featured, featured_order, display_order, tags, seo_title, seo_description,
  framed, frame_details, shipping_info, is_original, inventory_quantity, sold_at
) values
${paintingSql.join(",\n")}
on conflict (slug) do nothing;

insert into public.painting_images (painting_id, image_url, storage_path, alt_text, display_order, is_primary) values
${imageSql.join(",\n")};
`;

fs.writeFileSync(path.join(__dirname, "seed.sql"), sql);
console.log("Wrote seed.sql", paintings.length, "paintings");
