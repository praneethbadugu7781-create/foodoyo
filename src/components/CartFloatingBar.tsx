'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/utils';

export default function CartFloatingBar() {
  const { totalItems, totalAmount, restaurantName } = useCart();

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:hidden">
      <Link
        href="/cart"
        className="flex items-center justify-between bg-primary text-white px-5 py-4 rounded-2xl shadow-2xl shadow-primary/30"
      >
        <div>
          <p className="font-bold text-sm">
            {totalItems} item{totalItems > 1 ? 's' : ''} | {formatPrice(totalAmount)}
          </p>
          <p className="text-[11px] text-white/70">{restaurantName}</p>
        </div>
        <div className="flex items-center gap-2 font-bold text-sm">
          View Cart
          <ShoppingCart className="w-4 h-4" />
        </div>
      </Link>
    </div>
  );
}
