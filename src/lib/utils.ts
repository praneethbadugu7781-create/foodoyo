import { CartItem } from './types';

export function formatPrice(price: number): string {
  return `₹${price}`;
}

export function generateWhatsAppMessage(
  items: CartItem[],
  customerName: string,
  customerPhone: string,
  customerAddress: string,
  totalAmount: number,
  notes?: string
): string {
  const itemsList = items
    .map((item) => `${item.menu_item.name} x${item.quantity} - ${formatPrice(item.menu_item.price * item.quantity)}`)
    .join('\n');

  let message = `🍽️ *New Order*\n\n`;
  message += `*Customer:* ${customerName}\n`;
  message += `*Phone:* ${customerPhone}\n`;
  message += `*Address:* ${customerAddress}\n\n`;
  message += `*Items:*\n${itemsList}\n\n`;
  message += `*Total: ${formatPrice(totalAmount)}*\n`;
  message += `*Payment:* Cash on Delivery\n`;
  if (notes) {
    message += `\n*Notes:* ${notes}`;
  }

  return encodeURIComponent(message);
}

export function getWhatsAppUrl(phoneNumber: string, message: string): string {
  return `https://wa.me/${phoneNumber}?text=${message}`;
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    'ice-creams': '🍦',
    shakes: '🥤',
    chicken: '🍗',
    combos: '🍱',
    'high-protein': '💪',
    restaurant: '🍽️',
  };
  return icons[category] || '🍽️';
}

export const FOOD_CATEGORIES = [
  { value: 'ice-creams', label: 'Ice Creams', icon: '🍦' },
  { value: 'shakes', label: 'Shakes', icon: '🥤' },
  { value: 'chicken', label: 'Chicken', icon: '🍗' },
  { value: 'combos', label: 'Combos', icon: '🍱' },
  { value: 'high-protein', label: 'High Protein', icon: '💪' },
];
