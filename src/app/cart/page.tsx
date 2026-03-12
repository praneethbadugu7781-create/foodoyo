'use client';

import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/utils';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { items, totalAmount, totalItems, restaurantName, updateQuantity, removeItem, clearCart } =
    useCart();

  if (totalItems === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <span className="text-7xl block mb-6">🛒</span>
        <h1 className="font-serif text-3xl font-bold text-heading mb-2">Your cart is empty</h1>
        <p className="text-body mb-8">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <Link
          href="/restaurant/kartikeya-kkfc"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary-dark transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 pb-32">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/restaurant/kartikeya-kkfc" className="text-muted hover:text-heading transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="font-serif text-3xl font-bold text-heading">Your Cart</h1>
          <p className="text-sm text-body mt-0.5">From {restaurantName}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-sm divide-y divide-black/[0.06]">
        {items.map((item) => (
          <div key={item.menu_item.id} className="p-5 flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`w-3.5 h-3.5 border-2 rounded-sm flex items-center justify-center text-[7px] ${
                    item.menu_item.is_veg
                      ? 'border-green-accent text-green-accent'
                      : 'border-red-accent text-red-accent'
                  }`}
                >
                  ●
                </span>
                <span className="font-semibold text-heading truncate">{item.menu_item.name}</span>
              </div>
              <p className="text-sm text-body">
                {formatPrice(item.menu_item.price)} × {item.quantity} ={' '}
                <span className="font-semibold text-heading">
                  {formatPrice(item.menu_item.price * item.quantity)}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-primary rounded-full">
                <button
                  onClick={() =>
                    item.quantity === 1
                      ? removeItem(item.menu_item.id)
                      : updateQuantity(item.menu_item.id, item.quantity - 1)
                  }
                  className="p-2 text-white hover:bg-primary-dark rounded-full transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-bold text-sm min-w-[24px] text-center text-white">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.menu_item.id, item.quantity + 1)}
                  className="p-2 text-white hover:bg-primary-dark rounded-full transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                onClick={() => removeItem(item.menu_item.id)}
                className="p-1.5 text-muted hover:text-red-accent transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-white rounded-2xl border border-black/[0.06] shadow-sm p-6">
        <h3 className="font-serif font-bold text-heading text-lg mb-4">Bill Summary</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between text-body">
            <span>Item Total ({totalItems} items)</span>
            <span>{formatPrice(totalAmount)}</span>
          </div>
          <div className="flex justify-between text-body">
            <span>Delivery Fee</span>
            <span className="text-green-accent font-semibold">FREE</span>
          </div>
          <div className="border-t border-black/[0.06] pt-3 flex justify-between font-semibold text-heading text-base">
            <span>To Pay</span>
            <span className="text-primary">{formatPrice(totalAmount)}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={clearCart}
          className="flex-1 py-3 border border-black/[0.08] text-body font-semibold rounded-full hover:bg-gray-50 transition-colors text-sm"
        >
          Clear Cart
        </button>
        <Link
          href="/checkout"
          className="flex-[2] py-3 bg-primary text-white font-semibold text-center rounded-full hover:bg-primary-dark transition-colors text-sm"
        >
          Proceed to Checkout — {formatPrice(totalAmount)}
        </Link>
      </div>
    </div>
  );
}
