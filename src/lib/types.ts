export type Restaurant = {
  id: string;
  name: string;
  slug: string;
  owner_name: string;
  phone: string;
  whatsapp_number: string;
  address: string;
  description: string | null;
  logo_url: string | null;
  cover_url: string | null;
  category: string;
  rating: number;
  is_open: boolean;
  opening_time: string;
  closing_time: string;
  min_order_amount: number;
  avg_delivery_time: string;
  is_veg: boolean;
  created_at: string;
};

export type Category = {
  id: string;
  restaurant_id: string;
  name: string;
  sort_order: number;
  created_at: string;
};

export type MenuItem = {
  id: string;
  restaurant_id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  is_veg: boolean;
  is_bestseller: boolean;
  created_at: string;
};

export type User = {
  id: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  is_admin: boolean;
  created_at: string;
};

export type Order = {
  id: string;
  order_number: number;
  restaurant_id: string;
  user_id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  total_amount: number;
  payment_method: string;
  status: string;
  notes: string | null;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  menu_item_id: string;
  item_name: string;
  quantity: number;
  price: number;
};

export type PartnerRequest = {
  id: string;
  restaurant_name: string;
  owner_name: string;
  phone: string;
  address: string;
  message: string | null;
  status: string;
  created_at: string;
};

export type CartItem = {
  menu_item: MenuItem;
  quantity: number;
  restaurant_id: string;
  restaurant_name: string;
};
