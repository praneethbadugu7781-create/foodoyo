'use client';

import { MenuItem } from '@/lib/types';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/utils';
import { Plus, Minus, Utensils } from 'lucide-react';

type Props = {
  item: MenuItem;
  restaurantId: string;
  restaurantName: string;
};

export default function MenuItemCard({ item, restaurantId, restaurantName }: Props) {
  const { items, addItem, updateQuantity, removeItem } = useCart();
  const cartItem = items.find((i) => i.menu_item.id === item.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <div className="card-3d bg-white rounded-xl shadow-card overflow-hidden flex">
      {/* Image */}
      <div className="w-32 h-32 sm:w-36 sm:h-36 shrink-0 bg-gray-50 overflow-hidden">
        {item.image_url ? (
          <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <Utensils className="w-8 h-8 text-muted/20" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`w-4 h-4 border-2 rounded-sm flex items-center justify-center text-[8px] ${item.is_veg ? 'border-green-accent text-green-accent' : 'border-red-accent text-red-accent'}`}>●</span>
            {item.is_bestseller && (
              <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">★ Bestseller</span>
            )}
          </div>
          <h4 className="font-bold text-heading text-sm line-clamp-1">{item.name}</h4>
          {item.description && (
            <p className="text-xs text-muted mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
          )}
        </div>
        <div className="flex items-center justify-between mt-3">
          <p className="text-base font-bold text-primary">{formatPrice(item.price)}</p>
          {!item.is_available ? (
            <span className="text-xs text-red-accent font-medium">Unavailable</span>
          ) : quantity === 0 ? (
            <button
              onClick={() => addItem(item, restaurantId, restaurantName)}
              className="add-btn text-xs px-6 py-2.5 rounded-lg tracking-wide"
            >
              ADD
            </button>
          ) : (
            <div className="qty-controls rounded-lg">
              <button
                onClick={() => quantity === 1 ? removeItem(item.id) : updateQuantity(item.id, quantity - 1)}
                className="qty-btn"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-bold text-sm text-white min-w-[28px] text-center">{quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, quantity + 1)}
                className="qty-btn"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
