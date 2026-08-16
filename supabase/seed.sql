-- Seed: gallery settings, categories, and sample original paintings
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
  ('Abstract', 'abstract', 'Gestural colour fields and architectural rhythm.', 1),
  ('Landscape', 'landscape', 'Quiet horizons, weather, and remembered places.', 2),
  ('Portrait', 'portrait', 'Faces held in stillness and interior light.', 3),
  ('Contemporary', 'contemporary', 'Present-tense works from the studio practice.', 4),
  ('Traditional', 'traditional', 'Lineage, craft, and classical composition.', 5),
  ('Nature', 'nature', 'Botanical studies and living forms.', 6),
  ('Spiritual', 'spiritual', 'Devotional space, silence, and ritual.', 7),
  ('Modern', 'modern', 'Clarity of form and distilled geometry.', 8)
on conflict (slug) do nothing;

insert into public.paintings (
  title, slug, short_description, description, price, currency, category_id,
  medium, dimensions, width_cm, height_cm, orientation, year_created, artist_name,
  status, featured, featured_order, display_order, tags, seo_title, seo_description,
  framed, frame_details, shipping_info, is_original, inventory_quantity, sold_at
) values
  (
    'Whispers of the Evening', 'whispers-of-the-evening', 'A contemporary exploration of light and silence across a dusk valley.', 'A contemporary exploration of light and silence across a dusk valley. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 85000, 'INR',
    (select id from public.categories where slug = 'landscape'),
    'Oil on canvas', '90 × 120 cm', 90, 120, 'portrait', 2023, 'Noor Rahman',
    'published', true, 1, 1,
    '{portrait,landscape,original}', 'Whispers of the Evening | Atelier Noor', 'A contemporary exploration of light and silence across a dusk valley.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'River Hymn', 'river-hymn', 'Water held in gold leaf and umber, moving without hurry.', 'Water held in gold leaf and umber, moving without hurry. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 124000, 'INR',
    (select id from public.categories where slug = 'landscape'),
    'Oil on linen', '140 × 90 cm', 140, 90, 'landscape', 2024, 'Noor Rahman',
    'published', true, 2, 2,
    '{landscape,landscape,original}', 'River Hymn | Atelier Noor', 'Water held in gold leaf and umber, moving without hurry.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Temple Silence', 'temple-silence', 'A votive interior reduced to ochre, ash, and a single lamp.', 'A votive interior reduced to ochre, ash, and a single lamp. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 64000, 'INR',
    (select id from public.categories where slug = 'spiritual'),
    'Acrylic on canvas', '70 × 100 cm', 70, 100, 'portrait', 2022, 'Noor Rahman',
    'published', false, 0, 3,
    '{portrait,spiritual,original}', 'Temple Silence | Atelier Noor', 'A votive interior reduced to ochre, ash, and a single lamp.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 0, '2025-11-02T10:00:00Z'
  ),
  (
    'Monsoon Geometry', 'monsoon-geometry', 'Rain as architecture: stacked planes of indigo and tin.', 'Rain as architecture: stacked planes of indigo and tin. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 72000, 'INR',
    (select id from public.categories where slug = 'abstract'),
    'Acrylic', '80 × 80 cm', 80, 80, 'square', 2024, 'Noor Rahman',
    'published', true, 4, 4,
    '{square,abstract,original}', 'Monsoon Geometry | Atelier Noor', 'Rain as architecture: stacked planes of indigo and tin.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'The Last Orchard', 'the-last-orchard', 'Fruit trees in late light, almost dissolving into the hill.', 'Fruit trees in late light, almost dissolving into the hill. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 168000, 'INR',
    (select id from public.categories where slug = 'nature'),
    'Oil on canvas', '150 × 100 cm', 150, 100, 'landscape', 2021, 'Noor Rahman',
    'published', false, 0, 5,
    '{landscape,nature,original}', 'The Last Orchard | Atelier Noor', 'Fruit trees in late light, almost dissolving into the hill.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Portrait in Saffron', 'portrait-in-saffron', 'A seated figure, gaze averted, wrapped in ceremonial cloth.', 'A seated figure, gaze averted, wrapped in ceremonial cloth. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 98000, 'INR',
    (select id from public.categories where slug = 'portrait'),
    'Oil on linen', '60 × 80 cm', 60, 80, 'portrait', 2023, 'Noor Rahman',
    'published', true, 6, 6,
    '{portrait,portrait,original}', 'Portrait in Saffron | Atelier Noor', 'A seated figure, gaze averted, wrapped in ceremonial cloth.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Blue Threshold', 'blue-threshold', 'A doorway of lapis that refuses to resolve into architecture.', 'A doorway of lapis that refuses to resolve into architecture. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 142000, 'INR',
    (select id from public.categories where slug = 'contemporary'),
    'Mixed media', '100 × 140 cm', 100, 140, 'portrait', 2025, 'Noor Rahman',
    'published', true, 7, 7,
    '{portrait,contemporary,original}', 'Blue Threshold | Atelier Noor', 'A doorway of lapis that refuses to resolve into architecture.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Salt and Memory', 'salt-and-memory', 'Coastal haze, a boat suggested more than drawn.', 'Coastal haze, a boat suggested more than drawn. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 56000, 'INR',
    (select id from public.categories where slug = 'landscape'),
    'Oil on board', '120 × 80 cm', 120, 80, 'landscape', 2020, 'Noor Rahman',
    'published', false, 0, 8,
    '{landscape,landscape,original}', 'Salt and Memory | Atelier Noor', 'Coastal haze, a boat suggested more than drawn.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Lotus After Rain', 'lotus-after-rain', 'Petals as pale architecture over dark water.', 'Petals as pale architecture over dark water. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 28000, 'INR',
    (select id from public.categories where slug = 'spiritual'),
    'Watercolour', '50 × 50 cm', 50, 50, 'square', 2024, 'Noor Rahman',
    'published', false, 0, 9,
    '{square,spiritual,original}', 'Lotus After Rain | Atelier Noor', 'Petals as pale architecture over dark water.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Kanchipuram Dusk', 'kanchipuram-dusk', 'Temple corridors collapsing into vermilion and soot.', 'Temple corridors collapsing into vermilion and soot. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 110000, 'INR',
    (select id from public.categories where slug = 'traditional'),
    'Oil on canvas', '80 × 110 cm', 80, 110, 'portrait', 2022, 'Noor Rahman',
    'published', true, 10, 10,
    '{portrait,traditional,original}', 'Kanchipuram Dusk | Atelier Noor', 'Temple corridors collapsing into vermilion and soot.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Still Life with Copper', 'still-life-with-copper', 'A quiet table, fruit, and a vessel catching the last window.', 'A quiet table, fruit, and a vessel catching the last window. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 47000, 'INR',
    (select id from public.categories where slug = 'traditional'),
    'Oil on linen', '90 × 70 cm', 90, 70, 'landscape', 2019, 'Noor Rahman',
    'published', false, 0, 11,
    '{landscape,traditional,original}', 'Still Life with Copper | Atelier Noor', 'A quiet table, fruit, and a vessel catching the last window.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 0, '2025-11-02T10:00:00Z'
  ),
  (
    'Night Field', 'night-field', 'A black-green meadow under a high, unsentimental moon.', 'A black-green meadow under a high, unsentimental moon. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 155000, 'INR',
    (select id from public.categories where slug = 'nature'),
    'Acrylic', '160 × 100 cm', 160, 100, 'landscape', 2023, 'Noor Rahman',
    'published', false, 0, 12,
    '{landscape,nature,original}', 'Night Field | Atelier Noor', 'A black-green meadow under a high, unsentimental moon.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'The Cartographer''s Daughter', 'the-cartographer-s-daughter', 'Maps and skin, both slightly inaccurate, both beloved.', 'Maps and skin, both slightly inaccurate, both beloved. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 88000, 'INR',
    (select id from public.categories where slug = 'portrait'),
    'Oil on canvas', '75 × 95 cm', 75, 95, 'portrait', 2024, 'Noor Rahman',
    'published', true, 13, 13,
    '{portrait,portrait,original}', 'The Cartographer''s Daughter | Atelier Noor', 'Maps and skin, both slightly inaccurate, both beloved.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Amber Procession', 'amber-procession', 'Figures reduced to rhythm, moving through dust-gold air.', 'Figures reduced to rhythm, moving through dust-gold air. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 210000, 'INR',
    (select id from public.categories where slug = 'contemporary'),
    'Acrylic on linen', '180 × 90 cm', 180, 90, 'landscape', 2025, 'Noor Rahman',
    'published', true, 14, 14,
    '{landscape,contemporary,original}', 'Amber Procession | Atelier Noor', 'Figures reduced to rhythm, moving through dust-gold air.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'White Courtyard', 'white-courtyard', 'Limewashed walls, a single neem shadow, noon.', 'Limewashed walls, a single neem shadow, noon. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 76000, 'INR',
    (select id from public.categories where slug = 'modern'),
    'Oil on canvas', '90 × 90 cm', 90, 90, 'square', 2021, 'Noor Rahman',
    'published', false, 0, 15,
    '{square,modern,original}', 'White Courtyard | Atelier Noor', 'Limewashed walls, a single neem shadow, noon.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Ganges at Banaras', 'ganges-at-banaras', 'Steps, smoke, and a river that refuses a single colour.', 'Steps, smoke, and a river that refuses a single colour. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 198000, 'INR',
    (select id from public.categories where slug = 'spiritual'),
    'Oil on linen', '130 × 90 cm', 130, 90, 'landscape', 2020, 'Noor Rahman',
    'published', false, 0, 16,
    '{landscape,spiritual,original}', 'Ganges at Banaras | Atelier Noor', 'Steps, smoke, and a river that refuses a single colour.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Study in Vermilion', 'study-in-vermilion', 'A colour field that behaves like a held breath.', 'A colour field that behaves like a held breath. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 54000, 'INR',
    (select id from public.categories where slug = 'abstract'),
    'Acrylic', '70 × 100 cm', 70, 100, 'portrait', 2024, 'Noor Rahman',
    'published', false, 0, 17,
    '{portrait,abstract,original}', 'Study in Vermilion | Atelier Noor', 'A colour field that behaves like a held breath.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Olive Grove, Late August', 'olive-grove-late-august', 'Heat made visible as pale silver leaves.', 'Heat made visible as pale silver leaves. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 92000, 'INR',
    (select id from public.categories where slug = 'nature'),
    'Oil on canvas', '110 × 80 cm', 110, 80, 'landscape', 2022, 'Noor Rahman',
    'published', false, 0, 18,
    '{landscape,nature,original}', 'Olive Grove, Late August | Atelier Noor', 'Heat made visible as pale silver leaves.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'The Astronomer''s Window', 'the-astronomer-s-window', 'Night interior with a telescope and a bowl of persimmons.', 'Night interior with a telescope and a bowl of persimmons. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 43000, 'INR',
    (select id from public.categories where slug = 'contemporary'),
    'Oil on board', '55 × 75 cm', 55, 75, 'portrait', 2023, 'Noor Rahman',
    'published', false, 0, 19,
    '{portrait,contemporary,original}', 'The Astronomer''s Window | Atelier Noor', 'Night interior with a telescope and a bowl of persimmons.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Folded Mountain', 'folded-mountain', 'A range simplified until it becomes almost a textile.', 'A range simplified until it becomes almost a textile. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 133000, 'INR',
    (select id from public.categories where slug = 'modern'),
    'Mixed media', '140 × 80 cm', 140, 80, 'landscape', 2025, 'Noor Rahman',
    'published', true, 20, 20,
    '{landscape,modern,original}', 'Folded Mountain | Atelier Noor', 'A range simplified until it becomes almost a textile.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Bride with Marigold', 'bride-with-marigold', 'A young woman, flowers too bright for the grey room.', 'A young woman, flowers too bright for the grey room. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 105000, 'INR',
    (select id from public.categories where slug = 'portrait'),
    'Oil on linen', '65 × 90 cm', 65, 90, 'portrait', 2021, 'Noor Rahman',
    'published', false, 0, 21,
    '{portrait,portrait,original}', 'Bride with Marigold | Atelier Noor', 'A young woman, flowers too bright for the grey room.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Rain on Copper Roofs', 'rain-on-copper-roofs', 'A city afternoon, roofs turning to liquid.', 'A city afternoon, roofs turning to liquid. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 24000, 'INR',
    (select id from public.categories where slug = 'landscape'),
    'Watercolour', '70 × 50 cm', 70, 50, 'landscape', 2024, 'Noor Rahman',
    'published', false, 0, 22,
    '{landscape,landscape,original}', 'Rain on Copper Roofs | Atelier Noor', 'A city afternoon, roofs turning to liquid.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Black Kilim', 'black-kilim', 'Geometry borrowed from a floor, given the dignity of a wall.', 'Geometry borrowed from a floor, given the dignity of a wall. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 87000, 'INR',
    (select id from public.categories where slug = 'abstract'),
    'Acrylic', '100 × 100 cm', 100, 100, 'square', 2022, 'Noor Rahman',
    'published', false, 0, 23,
    '{square,abstract,original}', 'Black Kilim | Atelier Noor', 'Geometry borrowed from a floor, given the dignity of a wall.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Offering of Light', 'offering-of-light', 'Diya flames as a constellation on stone.', 'Diya flames as a constellation on stone. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 119000, 'INR',
    (select id from public.categories where slug = 'spiritual'),
    'Oil on canvas', '80 × 120 cm', 80, 120, 'portrait', 2023, 'Noor Rahman',
    'published', true, 24, 24,
    '{portrait,spiritual,original}', 'Offering of Light | Atelier Noor', 'Diya flames as a constellation on stone.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Winter Palms', 'winter-palms', 'Unexpected cold in a tropical garden, leaves like metal.', 'Unexpected cold in a tropical garden, leaves like metal. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 99000, 'INR',
    (select id from public.categories where slug = 'nature'),
    'Oil on linen', '90 × 130 cm', 90, 130, 'portrait', 2019, 'Noor Rahman',
    'published', false, 0, 25,
    '{portrait,nature,original}', 'Winter Palms | Atelier Noor', 'Unexpected cold in a tropical garden, leaves like metal.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'The Red Room', 'the-red-room', 'Interior after Matisse, but quieter, and Indian in its textiles.', 'Interior after Matisse, but quieter, and Indian in its textiles. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 175000, 'INR',
    (select id from public.categories where slug = 'contemporary'),
    'Oil on canvas', '120 × 90 cm', 120, 90, 'landscape', 2025, 'Noor Rahman',
    'published', false, 0, 26,
    '{landscape,contemporary,original}', 'The Red Room | Atelier Noor', 'Interior after Matisse, but quieter, and Indian in its textiles.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Lineage', 'lineage', 'Three generations suggested in one seated silhouette.', 'Three generations suggested in one seated silhouette. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 68000, 'INR',
    (select id from public.categories where slug = 'traditional'),
    'Charcoal and oil', '70 × 100 cm', 70, 100, 'portrait', 2020, 'Noor Rahman',
    'published', false, 0, 27,
    '{portrait,traditional,original}', 'Lineage | Atelier Noor', 'Three generations suggested in one seated silhouette.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 0, '2025-11-02T10:00:00Z'
  ),
  (
    'Coastal Fugue', 'coastal-fugue', 'Three horizontal bands: sea, salt, sky.', 'Three horizontal bands: sea, salt, sky. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 64000, 'INR',
    (select id from public.categories where slug = 'modern'),
    'Acrylic', '160 × 70 cm', 160, 70, 'landscape', 2024, 'Noor Rahman',
    'published', false, 0, 28,
    '{landscape,modern,original}', 'Coastal Fugue | Atelier Noor', 'Three horizontal bands: sea, salt, sky.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Peacock Fragment', 'peacock-fragment', 'A single neck-curve of iridescence against raw linen.', 'A single neck-curve of iridescence against raw linen. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 39000, 'INR',
    (select id from public.categories where slug = 'nature'),
    'Mixed media', '50 × 80 cm', 50, 80, 'portrait', 2023, 'Noor Rahman',
    'published', false, 0, 29,
    '{portrait,nature,original}', 'Peacock Fragment | Atelier Noor', 'A single neck-curve of iridescence against raw linen.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Haveli Afternoon', 'haveli-afternoon', 'Carved jali screens turning sunlight into lace.', 'Carved jali screens turning sunlight into lace. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 112000, 'INR',
    (select id from public.categories where slug = 'traditional'),
    'Oil on canvas', '85 × 85 cm', 85, 85, 'square', 2021, 'Noor Rahman',
    'published', false, 0, 30,
    '{square,traditional,original}', 'Haveli Afternoon | Atelier Noor', 'Carved jali screens turning sunlight into lace.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Untitled (Indigo)', 'untitled-indigo', 'A deep field with a single interruption of gold.', 'A deep field with a single interruption of gold. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 148000, 'INR',
    (select id from public.categories where slug = 'abstract'),
    'Acrylic on linen', '110 × 160 cm', 110, 160, 'portrait', 2025, 'Noor Rahman',
    'published', true, 31, 31,
    '{portrait,abstract,original}', 'Untitled (Indigo) | Atelier Noor', 'A deep field with a single interruption of gold.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Fishermen at Dawn', 'fishermen-at-dawn', 'Boats as dark commas on a pale, working sea.', 'Boats as dark commas on a pale, working sea. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 52000, 'INR',
    (select id from public.categories where slug = 'landscape'),
    'Oil on board', '100 × 70 cm', 100, 70, 'landscape', 2018, 'Noor Rahman',
    'published', false, 0, 32,
    '{landscape,landscape,original}', 'Fishermen at Dawn | Atelier Noor', 'Boats as dark commas on a pale, working sea.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 0, '2025-11-02T10:00:00Z'
  ),
  (
    'The Scribe', 'the-scribe', 'Hands, ink, and a page that has not yet decided its meaning.', 'Hands, ink, and a page that has not yet decided its meaning. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 77000, 'INR',
    (select id from public.categories where slug = 'portrait'),
    'Oil on linen', '60 × 80 cm', 60, 80, 'portrait', 2022, 'Noor Rahman',
    'published', false, 0, 33,
    '{portrait,portrait,original}', 'The Scribe | Atelier Noor', 'Hands, ink, and a page that has not yet decided its meaning.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'After the Procession', 'after-the-procession', 'Streets emptied of festival, colour remaining in puddles.', 'Streets emptied of festival, colour remaining in puddles. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 101000, 'INR',
    (select id from public.categories where slug = 'contemporary'),
    'Acrylic', '130 × 90 cm', 130, 90, 'landscape', 2024, 'Noor Rahman',
    'published', false, 0, 34,
    '{landscape,contemporary,original}', 'After the Procession | Atelier Noor', 'Streets emptied of festival, colour remaining in puddles.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Moon Well', 'moon-well', 'A circular water-court reflecting a night that is not ours.', 'A circular water-court reflecting a night that is not ours. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 128000, 'INR',
    (select id from public.categories where slug = 'spiritual'),
    'Oil on canvas', '95 × 95 cm', 95, 95, 'square', 2023, 'Noor Rahman',
    'published', false, 0, 35,
    '{square,spiritual,original}', 'Moon Well | Atelier Noor', 'A circular water-court reflecting a night that is not ours.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Studio Wall, July', 'studio-wall-july', 'Canvases stacked, a chair, dust in a south-facing beam.', 'Canvases stacked, a chair, dust in a south-facing beam. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 58000, 'INR',
    (select id from public.categories where slug = 'modern'),
    'Oil on linen', '110 × 80 cm', 110, 80, 'landscape', 2025, 'Noor Rahman',
    'published', false, 0, 36,
    '{landscape,modern,original}', 'Studio Wall, July | Atelier Noor', 'Canvases stacked, a chair, dust in a south-facing beam.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Tamarind Hour', 'tamarind-hour', 'Late garden, fruit still hanging, air almost edible.', 'Late garden, fruit still hanging, air almost edible. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 83000, 'INR',
    (select id from public.categories where slug = 'nature'),
    'Oil on canvas', '80 × 110 cm', 80, 110, 'portrait', 2021, 'Noor Rahman',
    'published', false, 0, 37,
    '{portrait,nature,original}', 'Tamarind Hour | Atelier Noor', 'Late garden, fruit still hanging, air almost edible.',
    true, 'Teak floater frame',
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  ),
  (
    'Gold Leaf Study IV', 'gold-leaf-study-iv', 'A small devotion in metal leaf and graphite.', 'A small devotion in metal leaf and graphite. Painted in the studio at Atelier Noor. Original one-of-one work, signed on the reverse. Certificate of authenticity provided.', 18000, 'INR',
    (select id from public.categories where slug = 'abstract'),
    'Mixed media', '40 × 40 cm', 40, 40, 'square', 2024, 'Noor Rahman',
    'draft', false, 0, 38,
    '{square,abstract,original}', 'Gold Leaf Study IV | Atelier Noor', 'A small devotion in metal leaf and graphite.',
    false, null,
    'Professionally packed, insured, and shipped worldwide. Local delivery in Hyderabad complimentary.',
    true, 1, null
  )
on conflict (slug) do nothing;

insert into public.painting_images (painting_id, image_url, storage_path, alt_text, display_order, is_primary) values
  (
    (select id from public.paintings where slug = 'whispers-of-the-evening'),
    'https://picsum.photos/seed/whispers-of-the-evening/1200/1600',
    null,
    'Whispers of the Evening by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'whispers-of-the-evening'),
      'https://picsum.photos/seed/whispers-of-the-evening-detail/1200/1200',
      null,
      'Detail of Whispers of the Evening',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'river-hymn'),
    'https://picsum.photos/seed/river-hymn/1600/900',
    null,
    'River Hymn by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'temple-silence'),
    'https://picsum.photos/seed/temple-silence/1200/1600',
    null,
    'Temple Silence by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'monsoon-geometry'),
    'https://picsum.photos/seed/monsoon-geometry/1200/1200',
    null,
    'Monsoon Geometry by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'the-last-orchard'),
    'https://picsum.photos/seed/the-last-orchard/1600/900',
    null,
    'The Last Orchard by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'the-last-orchard'),
      'https://picsum.photos/seed/the-last-orchard-detail/1200/1200',
      null,
      'Detail of The Last Orchard',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'portrait-in-saffron'),
    'https://picsum.photos/seed/portrait-in-saffron/1200/1600',
    null,
    'Portrait in Saffron by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'blue-threshold'),
    'https://picsum.photos/seed/blue-threshold/1200/1600',
    null,
    'Blue Threshold by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'salt-and-memory'),
    'https://picsum.photos/seed/salt-and-memory/1600/900',
    null,
    'Salt and Memory by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'lotus-after-rain'),
    'https://picsum.photos/seed/lotus-after-rain/1200/1200',
    null,
    'Lotus After Rain by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'lotus-after-rain'),
      'https://picsum.photos/seed/lotus-after-rain-detail/1200/1200',
      null,
      'Detail of Lotus After Rain',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'kanchipuram-dusk'),
    'https://picsum.photos/seed/kanchipuram-dusk/1200/1600',
    null,
    'Kanchipuram Dusk by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'still-life-with-copper'),
    'https://picsum.photos/seed/still-life-with-copper/1600/900',
    null,
    'Still Life with Copper by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'night-field'),
    'https://picsum.photos/seed/night-field/1600/900',
    null,
    'Night Field by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'the-cartographer-s-daughter'),
    'https://picsum.photos/seed/the-cartographer-s-daughter/1200/1600',
    null,
    'The Cartographer''s Daughter by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'the-cartographer-s-daughter'),
      'https://picsum.photos/seed/the-cartographer-s-daughter-detail/1200/1200',
      null,
      'Detail of The Cartographer''s Daughter',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'amber-procession'),
    'https://picsum.photos/seed/amber-procession/1600/900',
    null,
    'Amber Procession by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'white-courtyard'),
    'https://picsum.photos/seed/white-courtyard/1200/1200',
    null,
    'White Courtyard by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'ganges-at-banaras'),
    'https://picsum.photos/seed/ganges-at-banaras/1600/900',
    null,
    'Ganges at Banaras by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'study-in-vermilion'),
    'https://picsum.photos/seed/study-in-vermilion/1200/1600',
    null,
    'Study in Vermilion by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'study-in-vermilion'),
      'https://picsum.photos/seed/study-in-vermilion-detail/1200/1200',
      null,
      'Detail of Study in Vermilion',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'olive-grove-late-august'),
    'https://picsum.photos/seed/olive-grove-late-august/1600/900',
    null,
    'Olive Grove, Late August by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'the-astronomer-s-window'),
    'https://picsum.photos/seed/the-astronomer-s-window/1200/1600',
    null,
    'The Astronomer''s Window by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'folded-mountain'),
    'https://picsum.photos/seed/folded-mountain/1600/900',
    null,
    'Folded Mountain by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'bride-with-marigold'),
    'https://picsum.photos/seed/bride-with-marigold/1200/1600',
    null,
    'Bride with Marigold by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'bride-with-marigold'),
      'https://picsum.photos/seed/bride-with-marigold-detail/1200/1200',
      null,
      'Detail of Bride with Marigold',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'rain-on-copper-roofs'),
    'https://picsum.photos/seed/rain-on-copper-roofs/1600/900',
    null,
    'Rain on Copper Roofs by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'black-kilim'),
    'https://picsum.photos/seed/black-kilim/1200/1200',
    null,
    'Black Kilim by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'offering-of-light'),
    'https://picsum.photos/seed/offering-of-light/1200/1600',
    null,
    'Offering of Light by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'winter-palms'),
    'https://picsum.photos/seed/winter-palms/1200/1600',
    null,
    'Winter Palms by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'winter-palms'),
      'https://picsum.photos/seed/winter-palms-detail/1200/1200',
      null,
      'Detail of Winter Palms',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'the-red-room'),
    'https://picsum.photos/seed/the-red-room/1600/900',
    null,
    'The Red Room by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'lineage'),
    'https://picsum.photos/seed/lineage/1200/1600',
    null,
    'Lineage by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'coastal-fugue'),
    'https://picsum.photos/seed/coastal-fugue/1600/900',
    null,
    'Coastal Fugue by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'peacock-fragment'),
    'https://picsum.photos/seed/peacock-fragment/1200/1600',
    null,
    'Peacock Fragment by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'peacock-fragment'),
      'https://picsum.photos/seed/peacock-fragment-detail/1200/1200',
      null,
      'Detail of Peacock Fragment',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'haveli-afternoon'),
    'https://picsum.photos/seed/haveli-afternoon/1200/1200',
    null,
    'Haveli Afternoon by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'untitled-indigo'),
    'https://picsum.photos/seed/untitled-indigo/1200/1600',
    null,
    'Untitled (Indigo) by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'fishermen-at-dawn'),
    'https://picsum.photos/seed/fishermen-at-dawn/1600/900',
    null,
    'Fishermen at Dawn by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'the-scribe'),
    'https://picsum.photos/seed/the-scribe/1200/1600',
    null,
    'The Scribe by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'the-scribe'),
      'https://picsum.photos/seed/the-scribe-detail/1200/1200',
      null,
      'Detail of The Scribe',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'after-the-procession'),
    'https://picsum.photos/seed/after-the-procession/1600/900',
    null,
    'After the Procession by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'moon-well'),
    'https://picsum.photos/seed/moon-well/1200/1200',
    null,
    'Moon Well by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'studio-wall-july'),
    'https://picsum.photos/seed/studio-wall-july/1600/900',
    null,
    'Studio Wall, July by Noor Rahman',
    0,
    true
  ),
  (
    (select id from public.paintings where slug = 'tamarind-hour'),
    'https://picsum.photos/seed/tamarind-hour/1200/1600',
    null,
    'Tamarind Hour by Noor Rahman',
    0,
    true
  ),
  (
      (select id from public.paintings where slug = 'tamarind-hour'),
      'https://picsum.photos/seed/tamarind-hour-detail/1200/1200',
      null,
      'Detail of Tamarind Hour',
      1,
      false
    ),
  (
    (select id from public.paintings where slug = 'gold-leaf-study-iv'),
    'https://picsum.photos/seed/gold-leaf-study-iv/1200/1200',
    null,
    'Gold Leaf Study IV by Noor Rahman',
    0,
    true
  );
