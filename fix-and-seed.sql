-- ==============================================
-- FOODOYO: Fix RLS + Seed Data (ONE-STEP FIX)
-- Paste this ENTIRE script in Supabase SQL Editor → Run
-- ==============================================

-- STEP 1: Fix infinite recursion in RLS policies
-- The "Admins can view all users" policy on users table 
-- causes infinite recursion when other policies reference users table

DROP POLICY IF EXISTS "Admins can view all users" ON users;

-- Drop "FOR ALL" policies that reference users table (causing recursion on SELECT)
DROP POLICY IF EXISTS "Admins can manage categories" ON categories;
DROP POLICY IF EXISTS "Admins can manage menu items" ON menu_items;
DROP POLICY IF EXISTS "Admins can insert restaurants" ON restaurants;
DROP POLICY IF EXISTS "Admins can update restaurants" ON restaurants;
DROP POLICY IF EXISTS "Admins can delete restaurants" ON restaurants;
DROP POLICY IF EXISTS "Admins can view all orders" ON orders;
DROP POLICY IF EXISTS "Admins can update orders" ON orders;
DROP POLICY IF EXISTS "Admins can view all order items" ON order_items;

-- Re-create safe write policies (without referencing users table)
CREATE POLICY "Auth can manage categories" ON categories FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Auth can update categories" ON categories FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Auth can delete categories" ON categories FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Auth can manage menu_items" ON menu_items FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Auth can update menu_items" ON menu_items FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Auth can delete menu_items" ON menu_items FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Auth can manage restaurants" ON restaurants FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Auth can update restaurants" ON restaurants FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Auth can delete restaurants" ON restaurants FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Auth can update orders" ON orders FOR UPDATE USING (auth.uid() IS NOT NULL);

-- STEP 2: Seed restaurant data
DO $$
DECLARE
  rest_id UUID;
  cat_ice UUID;
  cat_shakes UUID;
  cat_chicken UUID;
  cat_combos UUID;
  cat_protein UUID;
BEGIN
  -- Check if restaurant exists
  SELECT id INTO rest_id FROM restaurants WHERE slug = 'kartikeya-kkfc';
  
  IF rest_id IS NULL THEN
    INSERT INTO restaurants (name, slug, owner_name, phone, whatsapp_number, address, description, category, rating, is_veg, avg_delivery_time, is_open, cover_url)
    VALUES (
      'Kartikeya Ice Creams & KKFC', 'kartikeya-kkfc', 'Kartikeya', '7032944849', '919381084499',
      'Kanchikacherla, AP', 'Premium Ice Creams & Crispy Fried Chicken. Where every bite is a flavor masterpiece.',
      'restaurant', 4.9, false, '15-25 min', true,
      'https://kartikeyakkfcfoods.in/scrollingbanner/chicken-banner1.jpeg'
    ) RETURNING id INTO rest_id;
  END IF;

  -- Clear existing menu data for this restaurant (safe re-run)
  DELETE FROM menu_items WHERE restaurant_id = rest_id;
  DELETE FROM categories WHERE restaurant_id = rest_id;

  -- Insert categories
  INSERT INTO categories (restaurant_id, name, sort_order) VALUES (rest_id, 'Ice Creams', 1) RETURNING id INTO cat_ice;
  INSERT INTO categories (restaurant_id, name, sort_order) VALUES (rest_id, 'Shakes', 2) RETURNING id INTO cat_shakes;
  INSERT INTO categories (restaurant_id, name, sort_order) VALUES (rest_id, 'Chicken', 3) RETURNING id INTO cat_chicken;
  INSERT INTO categories (restaurant_id, name, sort_order) VALUES (rest_id, 'Combos', 4) RETURNING id INTO cat_combos;
  INSERT INTO categories (restaurant_id, name, sort_order) VALUES (rest_id, 'High Protein', 5) RETURNING id INTO cat_protein;

  -- ICE CREAMS (15 items)
  INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
  (rest_id, cat_ice, 'Vanilla', 'Classic vanilla ice cream', 60, 'https://kartikeyakkfcfoods.in/images/icecream/vanilla.webp', true, true, false),
  (rest_id, cat_ice, 'Strawberry', 'Fresh strawberry ice cream', 60, 'https://kartikeyakkfcfoods.in/images/icecream/strawberry.webp', true, true, false),
  (rest_id, cat_ice, 'Pista', 'Rich pistachio ice cream', 60, 'https://kartikeyakkfcfoods.in/images/icecream/pista.webp', true, true, false),
  (rest_id, cat_ice, 'Mango', 'Seasonal mango ice cream', 70, 'https://kartikeyakkfcfoods.in/images/icecream/mango.webp', true, true, true),
  (rest_id, cat_ice, 'Butterscotch', 'Crunchy butterscotch ice cream', 70, 'https://kartikeyakkfcfoods.in/images/icecream/butterscotch.webp', true, true, true),
  (rest_id, cat_ice, 'Sithaphal', 'Premium custard apple ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/sithaphal.webp', true, true, false),
  (rest_id, cat_ice, 'Anjir', 'Premium fig ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/anjir.webp', true, true, false),
  (rest_id, cat_ice, 'Kulfi', 'Traditional Indian kulfi', 100, 'https://kartikeyakkfcfoods.in/images/icecream/kulfi.webp', true, true, true),
  (rest_id, cat_ice, 'American Nuts', 'Assorted nuts ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/american-nuts.webp', true, true, false),
  (rest_id, cat_ice, 'Nutty Caramel', 'Caramel with crunchy nuts', 100, 'https://kartikeyakkfcfoods.in/images/icecream/nutty-caramel.webp', true, true, false),
  (rest_id, cat_ice, 'Mova Badam', 'Rich badam flavoured ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/mova-badam.webp', true, true, false),
  (rest_id, cat_ice, 'Kaju Barfi', 'Premium kaju barfi flavour', 100, 'https://kartikeyakkfcfoods.in/images/icecream/kaju-barfi.webp', true, true, false),
  (rest_id, cat_ice, 'Oreo', 'Cookies and cream Oreo ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/oreo.webp', true, true, true),
  (rest_id, cat_ice, 'Fruit Salad', 'Mixed fruit salad ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/fruit-salad.webp', true, true, false),
  (rest_id, cat_ice, 'Falooda', 'Traditional rose falooda ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/falooda.webp', true, true, false);

  -- SHAKES (13 items)
  INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
  (rest_id, cat_shakes, 'Pineapple Milk Shake', 'Fresh pineapple milkshake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/pineapple-shake.webp', true, true, false),
  (rest_id, cat_shakes, 'Guava Milk Shake', 'Fresh guava milkshake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/guava-shake.webp', true, true, false),
  (rest_id, cat_shakes, 'Mango Milk Shake', 'Seasonal mango milkshake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/mango-shake.webp', true, true, true),
  (rest_id, cat_shakes, 'Tender Coconut Milk Shake', 'Refreshing tender coconut shake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/tender-coconut-shake.webp', true, true, false),
  (rest_id, cat_shakes, 'Chikoo Milk Shake', 'Creamy chikoo milkshake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/chikoo-shake.webp', true, true, false),
  (rest_id, cat_shakes, 'Jackfruit Milk Shake', 'Unique jackfruit milkshake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/jackfruit-shake.webp', true, true, false),
  (rest_id, cat_shakes, 'Avocado Milk Shake', 'Healthy avocado milkshake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/avocado-shake.webp', true, true, false),
  (rest_id, cat_shakes, 'Tender Coco Date Milk Shake', 'Coconut and date milkshake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/tender-coco-date-shake.webp', true, true, false),
  (rest_id, cat_shakes, 'Passion Fruit Milk Shake', 'Exotic passion fruit shake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/passion-fruit-shake.webp', true, true, false),
  (rest_id, cat_shakes, 'Rajahmundry Rose Milk', 'Traditional rose flavoured milk', 49, 'https://kartikeyakkfcfoods.in/images/shakes/rose-milk.webp', true, true, false),
  (rest_id, cat_shakes, 'Bandaru Badam Milk', 'Rich almond flavoured milk', 49, 'https://kartikeyakkfcfoods.in/images/shakes/badam-milk.webp', true, true, false),
  (rest_id, cat_shakes, 'Ice Crushed Drink', 'Refreshing crushed ice drink', 49, 'https://kartikeyakkfcfoods.in/images/shakes/ice-crushed-drink.webp', true, true, false),
  (rest_id, cat_shakes, 'Chocolate Milk Shake', 'Rich chocolate milkshake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/chocolate-shake.webp', true, true, true);

  -- CHICKEN (6 items)
  INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
  (rest_id, cat_chicken, 'Crispy Chicken Wings', 'Golden crispy fried chicken wings', 149, 'https://kartikeyakkfcfoods.in/images/chicken/crispy-wings.webp', true, false, true),
  (rest_id, cat_chicken, 'Crispy Chicken Drumsticks', 'Juicy crispy fried drumsticks', 329, 'https://kartikeyakkfcfoods.in/images/chicken/drumsticks.webp', true, false, true),
  (rest_id, cat_chicken, 'Crispy Chicken Popcorn', 'Bite-sized crispy chicken popcorn', 149, 'https://kartikeyakkfcfoods.in/images/chicken/chicken-popcorn.webp', true, false, true),
  (rest_id, cat_chicken, 'Crispy Boneless Strips', 'Tender boneless chicken strips', 149, 'https://kartikeyakkfcfoods.in/images/chicken/boneless-strips.webp', true, false, false),
  (rest_id, cat_chicken, 'French Fries', 'Classic golden french fries', 129, 'https://kartikeyakkfcfoods.in/images/chicken/french-fries.webp', true, true, false),
  (rest_id, cat_chicken, 'Spring Potato', 'Spiral cut crispy spring potato', 50, 'https://kartikeyakkfcfoods.in/images/chicken/spring-potato.webp', true, true, false);

  -- COMBOS (4 items)
  INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
  (rest_id, cat_combos, 'Super Special Combo', 'Ultimate combo with wings, drumsticks, popcorn, strips, fries & drinks', 1099, 'https://kartikeyakkfcfoods.in/images/combos/super-special-combo.webp', true, false, true),
  (rest_id, cat_combos, 'Family Bucket Combo', 'Perfect family sharing bucket with assorted chicken & sides', 839, 'https://kartikeyakkfcfoods.in/images/combos/family-bucket-combo.webp', true, false, true),
  (rest_id, cat_combos, 'Big Bucket Combo', 'Big bucket with wings, drumsticks & fries', 699, 'https://kartikeyakkfcfoods.in/images/combos/big-bucket-combo.webp', true, false, false),
  (rest_id, cat_combos, 'Mini Bucket Combo', 'Mini bucket perfect for one person', 419, 'https://kartikeyakkfcfoods.in/images/combos/mini-bucket-combo.webp', true, false, false);

  -- HIGH PROTEIN (8 items)
  INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
  (rest_id, cat_protein, 'Bread Butterfly Shrimp', 'Crispy breaded butterfly shrimp', 200, 'https://kartikeyakkfcfoods.in/images/protein/bread-butterfly-shrimp.webp', true, false, false),
  (rest_id, cat_protein, 'Bread Popcorn', 'Crispy bread coated popcorn bites', 250, 'https://kartikeyakkfcfoods.in/images/protein/bread-popcorn.webp', true, false, false),
  (rest_id, cat_protein, 'Fish Cutlet', 'Crispy golden fish cutlets', 200, 'https://kartikeyakkfcfoods.in/images/protein/fish-cutlet.webp', true, false, false),
  (rest_id, cat_protein, 'Fish Fingers', 'Breaded fish fingers', 200, 'https://kartikeyakkfcfoods.in/images/protein/fish-fingers.webp', true, false, true),
  (rest_id, cat_protein, 'Prawn Crumbed Balls', 'Crispy crumbed prawn balls', 200, 'https://kartikeyakkfcfoods.in/images/protein/prawn-crumbed-balls.webp', true, false, false),
  (rest_id, cat_protein, 'Shrimp Rings', 'Golden crispy shrimp rings', 250, 'https://kartikeyakkfcfoods.in/images/protein/shrimp-rings.webp', true, false, false),
  (rest_id, cat_protein, 'Shrimp Samosa', 'Crispy samosa filled with shrimp', 250, 'https://kartikeyakkfcfoods.in/images/protein/shrimp-samosa.webp', true, false, false),
  (rest_id, cat_protein, 'Shrimp Spring Rolls', 'Crispy spring rolls with shrimp filling', 200, 'https://kartikeyakkfcfoods.in/images/protein/shrimp-spring-rolls.webp', true, false, false);

  RAISE NOTICE 'Seed complete: 1 restaurant, 5 categories, 46 menu items';
END $$;
