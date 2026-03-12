// Seed script - run with: node seed-data.mjs
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://utafujjwxqzdfaevxmal.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV0YWZ1amp3eHF6ZGZhZXZ4bWFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MTAwMTMsImV4cCI6MjA4ODM4NjAxM30.9lvke722_VGJu-WwBrW9SyuAOsqy0bgQvKgJCjo_-P8';

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log('Starting seed...');

  // Check if restaurant already exists
  const { data: existing } = await supabase
    .from('restaurants')
    .select('id')
    .eq('slug', 'kartikeya-kkfc')
    .single();

  if (existing) {
    console.log('Restaurant already exists (id:', existing.id, ')');
    
    // Check for menu items
    const { data: items } = await supabase
      .from('menu_items')
      .select('id')
      .eq('restaurant_id', existing.id)
      .limit(1);

    if (items && items.length > 0) {
      console.log('Menu items already exist. Seed not needed.');
      return;
    }

    // Check for categories
    const { data: existingCats } = await supabase
      .from('categories')
      .select('*')
      .eq('restaurant_id', existing.id);

    if (existingCats && existingCats.length > 0) {
      console.log('Categories exist but no menu items. Adding menu items to existing categories...');
      const catMap = {};
      for (const c of existingCats) catMap[c.name] = c.id;
      await insertMenuItems(existing.id, catMap);
      return;
    }

    // No categories either — add both
    console.log('No categories or menu items. Adding both...');
    const catMap = await insertCategories(existing.id);
    await insertMenuItems(existing.id, catMap);
    return;
  }

  // Insert restaurant
  const { data: rest, error: restErr } = await supabase
    .from('restaurants')
    .insert({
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
    })
    .select()
    .single();

  if (restErr) {
    console.error('Restaurant insert error:', restErr);
    return;
  }
  console.log('Restaurant created:', rest.id);

  const catMap = await insertCategories(rest.id);
  await insertMenuItems(rest.id, catMap);
}

async function insertCategories(restId) {
  const catData = [
    { restaurant_id: restId, name: 'Ice Creams', sort_order: 1 },
    { restaurant_id: restId, name: 'Shakes', sort_order: 2 },
    { restaurant_id: restId, name: 'Chicken', sort_order: 3 },
    { restaurant_id: restId, name: 'Combos', sort_order: 4 },
    { restaurant_id: restId, name: 'High Protein', sort_order: 5 },
  ];

  const { data: cats, error: catErr } = await supabase
    .from('categories')
    .insert(catData)
    .select();

  if (catErr) {
    console.error('Category insert error:', catErr);
    return {};
  }
  console.log('Categories created:', cats.length);
  const catMap = {};
  for (const c of cats) catMap[c.name] = c.id;
  return catMap;
}

async function insertMenuItems(restId, catMap) {
  // Menu items
  const menuItems = [
    // ICE CREAMS
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Vanilla', description: 'Classic vanilla ice cream', price: 60, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/vanilla.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Strawberry', description: 'Fresh strawberry ice cream', price: 60, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/strawberry.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Pista', description: 'Rich pistachio ice cream', price: 60, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/pista.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Mango', description: 'Seasonal mango ice cream', price: 70, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/mango.webp', is_available: true, is_veg: true, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Butterscotch', description: 'Crunchy butterscotch ice cream', price: 70, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/butterscotch.webp', is_available: true, is_veg: true, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Sithaphal', description: 'Premium custard apple ice cream', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/sithaphal.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Anjir', description: 'Premium fig ice cream', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/anjir.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Kulfi', description: 'Traditional Indian kulfi', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/kulfi.webp', is_available: true, is_veg: true, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'American Nuts', description: 'Assorted nuts ice cream', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/american-nuts.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Nutty Caramel', description: 'Caramel with crunchy nuts', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/nutty-caramel.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Mova Badam', description: 'Rich badam flavoured ice cream', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/mova-badam.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Kaju Barfi', description: 'Premium kaju barfi flavour', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/kaju-barfi.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Oreo', description: 'Cookies and cream Oreo ice cream', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/oreo.webp', is_available: true, is_veg: true, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Fruit Salad', description: 'Mixed fruit salad ice cream', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/fruit-salad.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Ice Creams'], name: 'Falooda', description: 'Traditional rose falooda ice cream', price: 100, image_url: 'https://kartikeyakkfcfoods.in/images/icecream/falooda.webp', is_available: true, is_veg: true, is_bestseller: false },

    // SHAKES
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Pineapple Milk Shake', description: 'Fresh pineapple milkshake', price: 89, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/pineapple-shake.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Guava Milk Shake', description: 'Fresh guava milkshake', price: 89, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/guava-shake.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Mango Milk Shake', description: 'Seasonal mango milkshake', price: 89, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/mango-shake.webp', is_available: true, is_veg: true, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Tender Coconut Milk Shake', description: 'Refreshing tender coconut shake', price: 89, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/tender-coconut-shake.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Chikoo Milk Shake', description: 'Creamy chikoo milkshake', price: 89, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/chikoo-shake.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Jackfruit Milk Shake', description: 'Unique jackfruit milkshake', price: 99, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/jackfruit-shake.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Avocado Milk Shake', description: 'Healthy avocado milkshake', price: 99, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/avocado-shake.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Tender Coco Date Milk Shake', description: 'Coconut and date milkshake', price: 99, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/tender-coco-date-shake.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Passion Fruit Milk Shake', description: 'Exotic passion fruit shake', price: 99, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/passion-fruit-shake.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Rajahmundry Rose Milk', description: 'Traditional rose flavoured milk', price: 49, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/rose-milk.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Bandaru Badam Milk', description: 'Rich almond flavoured milk', price: 49, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/badam-milk.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Ice Crushed Drink', description: 'Refreshing crushed ice drink', price: 49, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/ice-crushed-drink.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Shakes'], name: 'Chocolate Milk Shake', description: 'Rich chocolate milkshake', price: 99, image_url: 'https://kartikeyakkfcfoods.in/images/shakes/chocolate-shake.webp', is_available: true, is_veg: true, is_bestseller: true },

    // CHICKEN
    { restaurant_id: restId, category_id: catMap['Chicken'], name: 'Crispy Chicken Wings', description: 'Golden crispy fried chicken wings', price: 149, image_url: 'https://kartikeyakkfcfoods.in/images/chicken/crispy-wings.webp', is_available: true, is_veg: false, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Chicken'], name: 'Crispy Chicken Drumsticks', description: 'Juicy crispy fried drumsticks', price: 329, image_url: 'https://kartikeyakkfcfoods.in/images/chicken/drumsticks.webp', is_available: true, is_veg: false, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Chicken'], name: 'Crispy Chicken Popcorn', description: 'Bite-sized crispy chicken popcorn', price: 149, image_url: 'https://kartikeyakkfcfoods.in/images/chicken/chicken-popcorn.webp', is_available: true, is_veg: false, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Chicken'], name: 'Crispy Boneless Strips', description: 'Tender boneless chicken strips', price: 149, image_url: 'https://kartikeyakkfcfoods.in/images/chicken/boneless-strips.webp', is_available: true, is_veg: false, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Chicken'], name: 'French Fries', description: 'Classic golden french fries', price: 129, image_url: 'https://kartikeyakkfcfoods.in/images/chicken/french-fries.webp', is_available: true, is_veg: true, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Chicken'], name: 'Spring Potato', description: 'Spiral cut crispy spring potato', price: 50, image_url: 'https://kartikeyakkfcfoods.in/images/chicken/spring-potato.webp', is_available: true, is_veg: true, is_bestseller: false },

    // COMBOS
    { restaurant_id: restId, category_id: catMap['Combos'], name: 'Super Special Combo', description: 'Ultimate combo with wings, drumsticks, popcorn, strips, fries & drinks', price: 1099, image_url: 'https://kartikeyakkfcfoods.in/images/combos/super-special-combo.webp', is_available: true, is_veg: false, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Combos'], name: 'Family Bucket Combo', description: 'Perfect family sharing bucket with assorted chicken & sides', price: 839, image_url: 'https://kartikeyakkfcfoods.in/images/combos/family-bucket-combo.webp', is_available: true, is_veg: false, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['Combos'], name: 'Big Bucket Combo', description: 'Big bucket with wings, drumsticks & fries', price: 699, image_url: 'https://kartikeyakkfcfoods.in/images/combos/big-bucket-combo.webp', is_available: true, is_veg: false, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['Combos'], name: 'Mini Bucket Combo', description: 'Mini bucket perfect for one person', price: 419, image_url: 'https://kartikeyakkfcfoods.in/images/combos/mini-bucket-combo.webp', is_available: true, is_veg: false, is_bestseller: false },

    // HIGH PROTEIN
    { restaurant_id: restId, category_id: catMap['High Protein'], name: 'Bread Butterfly Shrimp', description: 'Crispy breaded butterfly shrimp', price: 200, image_url: 'https://kartikeyakkfcfoods.in/images/protein/bread-butterfly-shrimp.webp', is_available: true, is_veg: false, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['High Protein'], name: 'Bread Popcorn', description: 'Crispy bread coated popcorn bites', price: 250, image_url: 'https://kartikeyakkfcfoods.in/images/protein/bread-popcorn.webp', is_available: true, is_veg: false, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['High Protein'], name: 'Fish Cutlet', description: 'Crispy golden fish cutlets', price: 200, image_url: 'https://kartikeyakkfcfoods.in/images/protein/fish-cutlet.webp', is_available: true, is_veg: false, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['High Protein'], name: 'Fish Fingers', description: 'Breaded fish fingers', price: 200, image_url: 'https://kartikeyakkfcfoods.in/images/protein/fish-fingers.webp', is_available: true, is_veg: false, is_bestseller: true },
    { restaurant_id: restId, category_id: catMap['High Protein'], name: 'Prawn Crumbed Balls', description: 'Crispy crumbed prawn balls', price: 200, image_url: 'https://kartikeyakkfcfoods.in/images/protein/prawn-crumbed-balls.webp', is_available: true, is_veg: false, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['High Protein'], name: 'Shrimp Rings', description: 'Golden crispy shrimp rings', price: 250, image_url: 'https://kartikeyakkfcfoods.in/images/protein/shrimp-rings.webp', is_available: true, is_veg: false, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['High Protein'], name: 'Shrimp Samosa', description: 'Crispy samosa filled with shrimp', price: 250, image_url: 'https://kartikeyakkfcfoods.in/images/protein/shrimp-samosa.webp', is_available: true, is_veg: false, is_bestseller: false },
    { restaurant_id: restId, category_id: catMap['High Protein'], name: 'Shrimp Spring Rolls', description: 'Crispy spring rolls with shrimp filling', price: 200, image_url: 'https://kartikeyakkfcfoods.in/images/protein/shrimp-spring-rolls.webp', is_available: true, is_veg: false, is_bestseller: false },
  ];

  // Insert in batches
  const batchSize = 15;
  let inserted = 0;
  for (let i = 0; i < menuItems.length; i += batchSize) {
    const batch = menuItems.slice(i, i + batchSize);
    const { data, error } = await supabase.from('menu_items').insert(batch).select();
    if (error) {
      console.error(`Batch ${i / batchSize + 1} error:`, error);
      return;
    }
    inserted += data.length;
    console.log(`Inserted ${inserted}/${menuItems.length} menu items...`);
  }

  console.log(`\\nSeed complete! Items: ${inserted}`);
}

seed().catch(console.error);
