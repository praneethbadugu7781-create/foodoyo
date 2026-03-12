-- ============================================
-- Kanchikacherla Food Platform - Database Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- RESTAURANTS TABLE
-- ============================================
CREATE TABLE restaurants (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  owner_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  address TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  cover_url TEXT,
  category TEXT DEFAULT 'restaurant',
  rating NUMERIC(2,1) DEFAULT 4.0,
  is_open BOOLEAN DEFAULT true,
  opening_time TEXT DEFAULT '10:00',
  closing_time TEXT DEFAULT '22:00',
  min_order_amount INTEGER DEFAULT 0,
  avg_delivery_time TEXT DEFAULT '30-40 min',
  is_veg BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- CATEGORIES TABLE (menu categories per restaurant)
-- ============================================
CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- MENU ITEMS TABLE
-- ============================================
CREATE TABLE menu_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  is_veg BOOLEAN DEFAULT false,
  is_bestseller BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- USERS TABLE (extends Supabase auth.users)
-- ============================================
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  is_admin BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ORDERS TABLE
-- ============================================
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_number SERIAL,
  restaurant_id UUID REFERENCES restaurants(id) NOT NULL,
  user_id UUID REFERENCES users(id) NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  total_amount INTEGER NOT NULL,
  payment_method TEXT DEFAULT 'cod',
  status TEXT DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ORDER ITEMS TABLE
-- ============================================
CREATE TABLE order_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  menu_item_id UUID REFERENCES menu_items(id) NOT NULL,
  item_name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  price INTEGER NOT NULL
);

-- ============================================
-- PARTNER REQUESTS TABLE
-- ============================================
CREATE TABLE partner_requests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  restaurant_name TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE partner_requests ENABLE ROW LEVEL SECURITY;

-- Restaurants: public read, admin write
CREATE POLICY "Restaurants are viewable by everyone" ON restaurants
  FOR SELECT USING (true);

CREATE POLICY "Admins can insert restaurants" ON restaurants
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_admin = true)
  );

CREATE POLICY "Admins can update restaurants" ON restaurants
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_admin = true)
  );

CREATE POLICY "Admins can delete restaurants" ON restaurants
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_admin = true)
  );

-- Categories: public read, admin write
CREATE POLICY "Categories are viewable by everyone" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage categories" ON categories
  FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_admin = true)
  );

-- Menu items: public read, admin write
CREATE POLICY "Menu items are viewable by everyone" ON menu_items
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage menu items" ON menu_items
  FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_admin = true)
  );

-- Users: own profile only
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Admins can view all users
CREATE POLICY "Admins can view all users" ON users
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM users u WHERE u.id = auth.uid() AND u.is_admin = true)
  );

-- Orders: user sees own, admin sees all
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all orders" ON orders
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_admin = true)
  );

CREATE POLICY "Authenticated users can create orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can update orders" ON orders
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_admin = true)
  );

-- Order items: same as orders
CREATE POLICY "Users can view own order items" ON order_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
  );

CREATE POLICY "Admins can view all order items" ON order_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_admin = true)
  );

CREATE POLICY "Authenticated users can create order items" ON order_items
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
  );

-- Partner requests: anyone can insert, admin can read
CREATE POLICY "Anyone can submit partner request" ON partner_requests
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view partner requests" ON partner_requests
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_admin = true)
  );

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_categories_restaurant ON categories(restaurant_id);
CREATE INDEX idx_menu_items_restaurant ON menu_items(restaurant_id);
CREATE INDEX idx_menu_items_category ON menu_items(category_id);
CREATE INDEX idx_orders_restaurant ON orders(restaurant_id);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_restaurants_slug ON restaurants(slug);

-- ============================================
-- SEED DATA — Kartikeya Ice Creams & KKFC
-- ============================================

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

-- Ice Creams
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Vanilla', 'Classic vanilla ice cream', 60, 'https://kartikeyakkfcfoods.in/images/icecream/vanilla.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Strawberry', 'Fresh strawberry ice cream', 60, 'https://kartikeyakkfcfoods.in/images/icecream/strawberry.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Pista', 'Rich pistachio ice cream', 60, 'https://kartikeyakkfcfoods.in/images/icecream/pista.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Mango', 'Seasonal mango ice cream', 70, 'https://kartikeyakkfcfoods.in/images/icecream/mango.webp', true, true, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Butterscotch', 'Crunchy butterscotch ice cream', 70, 'https://kartikeyakkfcfoods.in/images/icecream/butterscotch.webp', true, true, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Sithaphal', 'Premium custard apple ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/sithaphal.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Anjir', 'Premium fig ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/anjir.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Kulfi', 'Traditional Indian kulfi', 100, 'https://kartikeyakkfcfoods.in/images/icecream/kulfi.webp', true, true, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'American Nuts', 'Assorted nuts ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/american-nuts.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Nutty Caramel', 'Caramel with crunchy nuts', 100, 'https://kartikeyakkfcfoods.in/images/icecream/nutty-caramel.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Mova Badam', 'Rich badam flavoured ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/mova-badam.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Kaju Barfi', 'Premium kaju barfi flavour', 100, 'https://kartikeyakkfcfoods.in/images/icecream/kaju-barfi.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Oreo', 'Cookies and cream Oreo ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/oreo.webp', true, true, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Fruit Salad', 'Mixed fruit salad ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/fruit-salad.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Ice Creams'), 'Falooda', 'Traditional rose falooda ice cream', 100, 'https://kartikeyakkfcfoods.in/images/icecream/falooda.webp', true, true, false);

-- Shakes
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Pineapple Milk Shake', 'Fresh pineapple milkshake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/pineapple-shake.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Guava Milk Shake', 'Fresh guava milkshake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/guava-shake.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Mango Milk Shake', 'Seasonal mango milkshake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/mango-shake.webp', true, true, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Tender Coconut Milk Shake', 'Refreshing tender coconut shake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/tender-coconut-shake.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Chikoo Milk Shake', 'Creamy chikoo milkshake', 89, 'https://kartikeyakkfcfoods.in/images/shakes/chikoo-shake.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Jackfruit Milk Shake', 'Unique jackfruit milkshake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/jackfruit-shake.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Avocado Milk Shake', 'Healthy avocado milkshake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/avocado-shake.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Tender Coco Date Milk Shake', 'Coconut and date milkshake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/tender-coco-date-shake.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Passion Fruit Milk Shake', 'Exotic passion fruit shake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/passion-fruit-shake.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Rajahmundry Rose Milk', 'Traditional rose flavoured milk', 49, 'https://kartikeyakkfcfoods.in/images/shakes/rose-milk.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Bandaru Badam Milk', 'Rich almond flavoured milk', 49, 'https://kartikeyakkfcfoods.in/images/shakes/badam-milk.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Ice Crushed Drink', 'Refreshing crushed ice drink', 49, 'https://kartikeyakkfcfoods.in/images/shakes/ice-crushed-drink.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Shakes'), 'Chocolate Milk Shake', 'Rich chocolate milkshake', 99, 'https://kartikeyakkfcfoods.in/images/shakes/chocolate-shake.webp', true, true, true);

-- Chicken
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'), 'Crispy Chicken Wings', 'Golden crispy fried chicken wings', 149, 'https://kartikeyakkfcfoods.in/images/chicken/crispy-wings.webp', true, false, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'), 'Crispy Chicken Drumsticks', 'Juicy crispy fried drumsticks', 329, 'https://kartikeyakkfcfoods.in/images/chicken/drumsticks.webp', true, false, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'), 'Crispy Chicken Popcorn', 'Bite-sized crispy chicken popcorn', 149, 'https://kartikeyakkfcfoods.in/images/chicken/chicken-popcorn.webp', true, false, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'), 'Crispy Boneless Strips', 'Tender boneless chicken strips', 149, 'https://kartikeyakkfcfoods.in/images/chicken/boneless-strips.webp', true, false, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'), 'French Fries', 'Classic golden french fries', 129, 'https://kartikeyakkfcfoods.in/images/chicken/french-fries.webp', true, true, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Chicken'), 'Spring Potato', 'Spiral cut crispy spring potato', 50, 'https://kartikeyakkfcfoods.in/images/chicken/spring-potato.webp', true, true, false);

-- Combos
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Combos'), 'Super Special Combo', 'Ultimate combo with wings, drumsticks, popcorn, strips, fries & drinks', 1099, 'https://kartikeyakkfcfoods.in/images/combos/super-special-combo.webp', true, false, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Combos'), 'Family Bucket Combo', 'Perfect family sharing bucket with assorted chicken & sides', 839, 'https://kartikeyakkfcfoods.in/images/combos/family-bucket-combo.webp', true, false, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Combos'), 'Big Bucket Combo', 'Big bucket with wings, drumsticks & fries', 699, 'https://kartikeyakkfcfoods.in/images/combos/big-bucket-combo.webp', true, false, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'Combos'), 'Mini Bucket Combo', 'Mini bucket perfect for one person', 419, 'https://kartikeyakkfcfoods.in/images/combos/mini-bucket-combo.webp', true, false, false);

-- High Protein
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_available, is_veg, is_bestseller) VALUES
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'), 'Bread Butterfly Shrimp', 'Crispy breaded butterfly shrimp', 200, 'https://kartikeyakkfcfoods.in/images/protein/bread-butterfly-shrimp.webp', true, false, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'), 'Bread Popcorn', 'Crispy bread coated popcorn bites', 250, 'https://kartikeyakkfcfoods.in/images/protein/bread-popcorn.webp', true, false, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'), 'Fish Cutlet', 'Crispy golden fish cutlets', 200, 'https://kartikeyakkfcfoods.in/images/protein/fish-cutlet.webp', true, false, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'), 'Fish Fingers', 'Breaded fish fingers', 200, 'https://kartikeyakkfcfoods.in/images/protein/fish-fingers.webp', true, false, true),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'), 'Prawn Crumbed Balls', 'Crispy crumbed prawn balls', 200, 'https://kartikeyakkfcfoods.in/images/protein/prawn-crumbed-balls.webp', true, false, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'), 'Shrimp Rings', 'Golden crispy shrimp rings', 250, 'https://kartikeyakkfcfoods.in/images/protein/shrimp-rings.webp', true, false, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'), 'Shrimp Samosa', 'Crispy samosa filled with shrimp', 250, 'https://kartikeyakkfcfoods.in/images/protein/shrimp-samosa.webp', true, false, false),
((SELECT id FROM restaurants WHERE slug = 'kartikeya-kkfc'), (SELECT c.id FROM categories c JOIN restaurants r ON c.restaurant_id = r.id WHERE r.slug = 'kartikeya-kkfc' AND c.name = 'High Protein'), 'Shrimp Spring Rolls', 'Crispy spring rolls with shrimp filling', 200, 'https://kartikeyakkfcfoods.in/images/protein/shrimp-spring-rolls.webp', true, false, false);
