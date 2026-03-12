import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://utafujjwxqzdfaevxmal.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseKey) {
  console.error('Set SUPABASE_SERVICE_ROLE_KEY env variable first.');
  console.error('Get it from: Supabase Dashboard → Project Settings → API → service_role key');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log('Clearing old data...');
  await supabase.from('order_items').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  await supabase.from('orders').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  await supabase.from('menu_items').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  await supabase.from('categories').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  await supabase.from('restaurants').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  console.log('Old data cleared.');

  // Insert KKFC restaurant
  const { data: restaurant, error: rErr } = await supabase.from('restaurants').insert({
    name: 'Kartikeya Ice Creams & KKFC',
    slug: 'kartikeya-kkfc',
    owner_name: 'Kartikeya',
    phone: '7032944849',
    whatsapp_number: '919381084499',
    address: 'Kanchikacherla, AP',
    description: 'Premium Ice Creams & Crispy Fried Chicken. Where every bite is a flavor masterpiece.',
    category: 'restaurant',
    rating: 4.9,
    is_veg: false,
    avg_delivery_time: '15-25 min',
    is_open: true,
    cover_url: 'https://kartikeyakkfcfoods.in/scrollingbanner/chicken-banner1.jpeg',
  }).select().single();

  if (rErr) { console.error('Restaurant insert error:', rErr); return; }
  console.log('Restaurant inserted:', restaurant.name);
  const rid = restaurant.id;

  // Insert categories
  const catNames = ['Ice Creams', 'Shakes', 'Chicken', 'Combos', 'High Protein'];
  const { data: cats, error: cErr } = await supabase.from('categories').insert(
    catNames.map((name, i) => ({ restaurant_id: rid, name, sort_order: i + 1 }))
  ).select();
  if (cErr) { console.error('Categories error:', cErr); return; }
  console.log('Categories inserted:', cats.length);

  const catMap = {};
  for (const c of cats) catMap[c.name] = c.id;

  const BASE = 'https://kartikeyakkfcfoods.in/images';

  const items = [
    // Ice Creams
    { cat: 'Ice Creams', name: 'Vanilla', desc: 'Classic vanilla ice cream', price: 60, img: `${BASE}/icecream/vanilla.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Strawberry', desc: 'Fresh strawberry ice cream', price: 60, img: `${BASE}/icecream/strawberry.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Pista', desc: 'Rich pistachio ice cream', price: 60, img: `${BASE}/icecream/pista.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Mango', desc: 'Seasonal mango ice cream', price: 70, img: `${BASE}/icecream/mango.webp`, veg: true, best: true },
    { cat: 'Ice Creams', name: 'Butterscotch', desc: 'Crunchy butterscotch ice cream', price: 70, img: `${BASE}/icecream/butterscotch.webp`, veg: true, best: true },
    { cat: 'Ice Creams', name: 'Sithaphal', desc: 'Premium custard apple ice cream', price: 100, img: `${BASE}/icecream/sithaphal.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Anjir', desc: 'Premium fig ice cream', price: 100, img: `${BASE}/icecream/anjir.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Kulfi', desc: 'Traditional Indian kulfi', price: 100, img: `${BASE}/icecream/kulfi.webp`, veg: true, best: true },
    { cat: 'Ice Creams', name: 'American Nuts', desc: 'Assorted nuts ice cream', price: 100, img: `${BASE}/icecream/american-nuts.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Nutty Caramel', desc: 'Caramel with crunchy nuts', price: 100, img: `${BASE}/icecream/nutty-caramel.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Mova Badam', desc: 'Rich badam flavoured ice cream', price: 100, img: `${BASE}/icecream/mova-badam.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Kaju Barfi', desc: 'Premium kaju barfi flavour', price: 100, img: `${BASE}/icecream/kaju-barfi.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Oreo', desc: 'Cookies and cream Oreo ice cream', price: 100, img: `${BASE}/icecream/oreo.webp`, veg: true, best: true },
    { cat: 'Ice Creams', name: 'Fruit Salad', desc: 'Mixed fruit salad ice cream', price: 100, img: `${BASE}/icecream/fruit-salad.webp`, veg: true, best: false },
    { cat: 'Ice Creams', name: 'Falooda', desc: 'Traditional rose falooda ice cream', price: 100, img: `${BASE}/icecream/falooda.webp`, veg: true, best: false },
    // Shakes
    { cat: 'Shakes', name: 'Pineapple Milk Shake', desc: 'Fresh pineapple milkshake', price: 89, img: `${BASE}/shakes/pineapple-shake.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Guava Milk Shake', desc: 'Fresh guava milkshake', price: 89, img: `${BASE}/shakes/guava-shake.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Mango Milk Shake', desc: 'Seasonal mango milkshake', price: 89, img: `${BASE}/shakes/mango-shake.webp`, veg: true, best: true },
    { cat: 'Shakes', name: 'Tender Coconut Milk Shake', desc: 'Refreshing tender coconut shake', price: 89, img: `${BASE}/shakes/tender-coconut-shake.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Chikoo Milk Shake', desc: 'Creamy chikoo milkshake', price: 89, img: `${BASE}/shakes/chikoo-shake.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Jackfruit Milk Shake', desc: 'Unique jackfruit milkshake', price: 99, img: `${BASE}/shakes/jackfruit-shake.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Avocado Milk Shake', desc: 'Healthy avocado milkshake', price: 99, img: `${BASE}/shakes/avocado-shake.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Tender Coco Date Milk Shake', desc: 'Coconut and date milkshake', price: 99, img: `${BASE}/shakes/tender-coco-date-shake.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Passion Fruit Milk Shake', desc: 'Exotic passion fruit shake', price: 99, img: `${BASE}/shakes/passion-fruit-shake.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Rajahmundry Rose Milk', desc: 'Traditional rose flavoured milk', price: 49, img: `${BASE}/shakes/rose-milk.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Bandaru Badam Milk', desc: 'Rich almond flavoured milk', price: 49, img: `${BASE}/shakes/badam-milk.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Ice Crushed Drink', desc: 'Refreshing crushed ice drink', price: 49, img: `${BASE}/shakes/ice-crushed-drink.webp`, veg: true, best: false },
    { cat: 'Shakes', name: 'Chocolate Milk Shake', desc: 'Rich chocolate milkshake', price: 99, img: `${BASE}/shakes/chocolate-shake.webp`, veg: true, best: true },
    // Chicken
    { cat: 'Chicken', name: 'Crispy Chicken Wings', desc: 'Golden crispy fried chicken wings', price: 149, img: `${BASE}/chicken/crispy-wings.webp`, veg: false, best: true },
    { cat: 'Chicken', name: 'Crispy Chicken Drumsticks', desc: 'Juicy crispy fried drumsticks', price: 329, img: `${BASE}/chicken/drumsticks.webp`, veg: false, best: true },
    { cat: 'Chicken', name: 'Crispy Chicken Popcorn', desc: 'Bite-sized crispy chicken popcorn', price: 149, img: `${BASE}/chicken/chicken-popcorn.webp`, veg: false, best: true },
    { cat: 'Chicken', name: 'Crispy Boneless Strips', desc: 'Tender boneless chicken strips', price: 149, img: `${BASE}/chicken/boneless-strips.webp`, veg: false, best: false },
    { cat: 'Chicken', name: 'French Fries', desc: 'Classic golden french fries', price: 129, img: `${BASE}/chicken/french-fries.webp`, veg: true, best: false },
    { cat: 'Chicken', name: 'Spring Potato', desc: 'Spiral cut crispy spring potato', price: 50, img: `${BASE}/chicken/spring-potato.webp`, veg: true, best: false },
    // Combos
    { cat: 'Combos', name: 'Super Special Combo', desc: 'Ultimate combo with wings, drumsticks, popcorn, strips, fries & drinks', price: 1099, img: `${BASE}/combos/super-special-combo.webp`, veg: false, best: true },
    { cat: 'Combos', name: 'Family Bucket Combo', desc: 'Perfect family sharing bucket with assorted chicken & sides', price: 839, img: `${BASE}/combos/family-bucket-combo.webp`, veg: false, best: true },
    { cat: 'Combos', name: 'Big Bucket Combo', desc: 'Big bucket with wings, drumsticks & fries', price: 699, img: `${BASE}/combos/big-bucket-combo.webp`, veg: false, best: false },
    { cat: 'Combos', name: 'Mini Bucket Combo', desc: 'Mini bucket perfect for one person', price: 419, img: `${BASE}/combos/mini-bucket-combo.webp`, veg: false, best: false },
    // High Protein
    { cat: 'High Protein', name: 'Bread Butterfly Shrimp', desc: 'Crispy breaded butterfly shrimp', price: 200, img: `${BASE}/protein/bread-butterfly-shrimp.webp`, veg: false, best: false },
    { cat: 'High Protein', name: 'Bread Popcorn', desc: 'Crispy bread coated popcorn bites', price: 250, img: `${BASE}/protein/bread-popcorn.webp`, veg: false, best: false },
    { cat: 'High Protein', name: 'Fish Cutlet', desc: 'Crispy golden fish cutlets', price: 200, img: `${BASE}/protein/fish-cutlet.webp`, veg: false, best: false },
    { cat: 'High Protein', name: 'Fish Fingers', desc: 'Breaded fish fingers', price: 200, img: `${BASE}/protein/fish-fingers.webp`, veg: false, best: true },
    { cat: 'High Protein', name: 'Prawn Crumbed Balls', desc: 'Crispy crumbed prawn balls', price: 200, img: `${BASE}/protein/prawn-crumbed-balls.webp`, veg: false, best: false },
    { cat: 'High Protein', name: 'Shrimp Rings', desc: 'Golden crispy shrimp rings', price: 250, img: `${BASE}/protein/shrimp-rings.webp`, veg: false, best: false },
    { cat: 'High Protein', name: 'Shrimp Samosa', desc: 'Crispy samosa filled with shrimp', price: 250, img: `${BASE}/protein/shrimp-samosa.webp`, veg: false, best: false },
    { cat: 'High Protein', name: 'Shrimp Spring Rolls', desc: 'Crispy spring rolls with shrimp filling', price: 200, img: `${BASE}/protein/shrimp-spring-rolls.webp`, veg: false, best: false },
  ];

  const rows = items.map(i => ({
    restaurant_id: rid,
    category_id: catMap[i.cat],
    name: i.name,
    description: i.desc,
    price: i.price,
    image_url: i.img,
    is_available: true,
    is_veg: i.veg,
    is_bestseller: i.best,
  }));

  const { data: inserted, error: mErr } = await supabase.from('menu_items').insert(rows).select();
  if (mErr) { console.error('Menu items error:', mErr); return; }
  console.log(`Menu items inserted: ${inserted.length}`);
  console.log('Seed complete!');
}

seed();
