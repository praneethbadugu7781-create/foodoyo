-- ============================================
-- KKFC SEED DATA
-- Clear existing data and insert KKFC only
-- ============================================

-- Clear existing data (order matters due to foreign keys)
DELETE FROM order_items;
DELETE FROM orders;
DELETE FROM menu_items;
DELETE FROM categories;
DELETE FROM restaurants;

-- Insert KKFC restaurant
INSERT INTO restaurants (name, slug, owner_name, phone, whatsapp_number, address, description, category, rating, is_veg, avg_delivery_time, is_open, cover_url)
VALUES (
  'Kartikeya Ice Creams & KKFC',
  'kartikeya-kkfc',
  'Kartikeya',
  '7032944849',
  '919381084499',
  'Kanchikacherla, AP',
  'Premium Ice Creams & Crispy Fried Chicken. Where every bite is a flavor masterpiece.',
  'restaurant',
  4.9,
  false,
  '15-25 min',
  true,
  'https://kartikeyakkfcfoods.in/scrollingbanner/chicken-banner1.jpeg'
);

-- Categories
INSERT INTO categories (restaurant_id, name, sort_order) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), 'Ice Creams', 1),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), 'Shakes', 2),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), 'Chicken', 3),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), 'Combos', 4),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), 'High Protein', 5);

-- ==================
-- ICE CREAMS
-- ==================
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Vanilla', 'Classic vanilla ice cream', 60,
 'https://kartikeyakkfcfoods.in/images/icecream/vanilla.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Strawberry', 'Fresh strawberry ice cream', 60,
 'https://kartikeyakkfcfoods.in/images/icecream/strawberry.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Pista', 'Rich pistachio ice cream', 60,
 'https://kartikeyakkfcfoods.in/images/icecream/pista.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Mango', 'Seasonal mango ice cream', 70,
 'https://kartikeyakkfcfoods.in/images/icecream/mango.webp', true, true, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Butterscotch', 'Crunchy butterscotch ice cream', 70,
 'https://kartikeyakkfcfoods.in/images/icecream/butterscotch.webp', true, true, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Sithaphal', 'Premium custard apple ice cream', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/sithaphal.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Anjir', 'Premium fig ice cream', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/anjir.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Kulfi', 'Traditional Indian kulfi', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/kulfi.webp', true, true, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'American Nuts', 'Assorted nuts ice cream', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/american-nuts.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Nutty Caramel', 'Caramel with crunchy nuts', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/nutty-caramel.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Mova Badam', 'Rich badam flavoured ice cream', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/mova-badam.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Kaju Barfi', 'Premium kaju barfi flavour', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/kaju-barfi.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Oreo', 'Cookies and cream Oreo ice cream', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/oreo.webp', true, true, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Fruit Salad', 'Mixed fruit salad ice cream', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/fruit-salad.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'),
 'Falooda', 'Traditional rose falooda ice cream', 100,
 'https://kartikeyakkfcfoods.in/images/icecream/falooda.webp', true, true, false);

-- ==================
-- SHAKES
-- ==================
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Pineapple Milk Shake', 'Fresh pineapple milkshake', 89,
 'https://kartikeyakkfcfoods.in/images/shakes/pineapple-shake.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Guava Milk Shake', 'Fresh guava milkshake', 89,
 'https://kartikeyakkfcfoods.in/images/shakes/guava-shake.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Mango Milk Shake', 'Seasonal mango milkshake', 89,
 'https://kartikeyakkfcfoods.in/images/shakes/mango-shake.webp', true, true, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Tender Coconut Milk Shake', 'Refreshing tender coconut shake', 89,
 'https://kartikeyakkfcfoods.in/images/shakes/tender-coconut-shake.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Chikoo Milk Shake', 'Creamy chikoo milkshake', 89,
 'https://kartikeyakkfcfoods.in/images/shakes/chikoo-shake.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Jackfruit Milk Shake', 'Unique jackfruit milkshake', 99,
 'https://kartikeyakkfcfoods.in/images/shakes/jackfruit-shake.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Avocado Milk Shake', 'Healthy avocado milkshake', 99,
 'https://kartikeyakkfcfoods.in/images/shakes/avocado-shake.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Tender Coco Date Milk Shake', 'Coconut and date milkshake', 99,
 'https://kartikeyakkfcfoods.in/images/shakes/tender-coco-date-shake.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Passion Fruit Milk Shake', 'Exotic passion fruit shake', 99,
 'https://kartikeyakkfcfoods.in/images/shakes/passion-fruit-shake.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Rajahmundry Rose Milk', 'Traditional rose flavoured milk', 49,
 'https://kartikeyakkfcfoods.in/images/shakes/rose-milk.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Bandaru Badam Milk', 'Rich almond flavoured milk', 49,
 'https://kartikeyakkfcfoods.in/images/shakes/badam-milk.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Ice Crushed Drink', 'Refreshing crushed ice drink', 49,
 'https://kartikeyakkfcfoods.in/images/shakes/ice-crushed-drink.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'),
 'Chocolate Milk Shake', 'Rich chocolate milkshake', 99,
 'https://kartikeyakkfcfoods.in/images/shakes/chocolate-shake.webp', true, true, true);

-- ==================
-- CHICKEN
-- ==================
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'),
 'Crispy Chicken Wings', 'Golden crispy fried chicken wings', 149,
 'https://kartikeyakkfcfoods.in/images/chicken/crispy-wings.webp', true, false, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'),
 'Crispy Chicken Drumsticks', 'Juicy crispy fried drumsticks', 329,
 'https://kartikeyakkfcfoods.in/images/chicken/drumsticks.webp', true, false, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'),
 'Crispy Chicken Popcorn', 'Bite-sized crispy chicken popcorn', 149,
 'https://kartikeyakkfcfoods.in/images/chicken/chicken-popcorn.webp', true, false, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'),
 'Crispy Boneless Strips', 'Tender boneless chicken strips', 149,
 'https://kartikeyakkfcfoods.in/images/chicken/boneless-strips.webp', true, false, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'),
 'French Fries', 'Classic golden french fries', 129,
 'https://kartikeyakkfcfoods.in/images/chicken/french-fries.webp', true, true, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'),
 'Spring Potato', 'Spiral cut crispy spring potato', 50,
 'https://kartikeyakkfcfoods.in/images/chicken/spring-potato.webp', true, true, false);

-- ==================
-- COMBOS
-- ==================
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Combos'),
 'Super Special Combo', 'Ultimate combo with wings, drumsticks, popcorn, strips, fries & drinks', 1099,
 'https://kartikeyakkfcfoods.in/images/combos/super-special-combo.webp', true, false, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Combos'),
 'Family Bucket Combo', 'Perfect family sharing bucket with assorted chicken & sides', 839,
 'https://kartikeyakkfcfoods.in/images/combos/family-bucket-combo.webp', true, false, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Combos'),
 'Big Bucket Combo', 'Big bucket with wings, drumsticks & fries', 699,
 'https://kartikeyakkfcfoods.in/images/combos/big-bucket-combo.webp', true, false, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Combos'),
 'Mini Bucket Combo', 'Mini bucket perfect for one person', 419,
 'https://kartikeyakkfcfoods.in/images/combos/mini-bucket-combo.webp', true, false, false);

-- ==================
-- HIGH PROTEIN
-- ==================
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'),
 'Bread Butterfly Shrimp', 'Crispy breaded butterfly shrimp', 200,
 'https://kartikeyakkfcfoods.in/images/protein/bread-butterfly-shrimp.webp', true, false, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'),
 'Bread Popcorn', 'Crispy bread coated popcorn bites', 250,
 'https://kartikeyakkfcfoods.in/images/protein/bread-popcorn.webp', true, false, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'),
 'Fish Cutlet', 'Crispy golden fish cutlets', 200,
 'https://kartikeyakkfcfoods.in/images/protein/fish-cutlet.webp', true, false, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'),
 'Fish Fingers', 'Breaded fish fingers', 200,
 'https://kartikeyakkfcfoods.in/images/protein/fish-fingers.webp', true, false, true),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'),
 'Prawn Crumbed Balls', 'Crispy crumbed prawn balls', 200,
 'https://kartikeyakkfcfoods.in/images/protein/prawn-crumbed-balls.webp', true, false, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'),
 'Shrimp Rings', 'Golden crispy shrimp rings', 250,
 'https://kartikeyakkfcfoods.in/images/protein/shrimp-rings.webp', true, false, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'),
 'Shrimp Samosa', 'Crispy samosa filled with shrimp', 250,
 'https://kartikeyakkfcfoods.in/images/protein/shrimp-samosa.webp', true, false, false),

((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'),
 (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'),
 'Shrimp Spring Rolls', 'Crispy spring rolls with shrimp filling', 200,
 'https://kartikeyakkfcfoods.in/images/protein/shrimp-spring-rolls.webp', true, false, false);
