'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import { formatPrice, generateWhatsAppMessage, getWhatsAppUrl } from '@/lib/utils';
import { ArrowLeft, MapPin, Phone, User, FileText, MessageCircle, Monitor } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalAmount, restaurantId, restaurantName, clearCart } = useCart();
  const { user, profile } = useAuth();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [orderMethod, setOrderMethod] = useState<'whatsapp' | 'dashboard'>('whatsapp');
  const [submitting, setSubmitting] = useState(false);
  const [restaurantWhatsApp, setRestaurantWhatsApp] = useState('');

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setPhone(profile.phone || '');
      setAddress(profile.address || '');
    }
  }, [profile]);

  useEffect(() => {
    if (!restaurantId) return;
    const fetchRestaurant = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from('restaurants')
        .select('whatsapp_number')
        .eq('id', restaurantId)
        .single();
      if (data) setRestaurantWhatsApp(data.whatsapp_number);
    };
    fetchRestaurant();
  }, [restaurantId]);

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <span className="text-7xl block mb-6">🛒</span>
        <h1 className="font-serif text-2xl font-bold text-heading mb-2">No items in cart</h1>
        <Link href="/restaurant/kartikeya-kkfc" className="text-primary font-semibold hover:text-primary-dark text-sm">
          Browse menu
        </Link>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <span className="text-7xl block mb-6">🔒</span>
        <h1 className="font-serif text-2xl font-bold text-heading mb-2">Login Required</h1>
        <p className="text-body mb-6">Please login to place your order</p>
        <Link
          href="/login?redirect=/checkout"
          className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary-dark transition-colors"
        >
          Login / Sign Up
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    setSubmitting(true);

    try {
      if (orderMethod === 'dashboard') {
        const supabase = createClient();
        // Create the order in the database
        const { data: order, error } = await supabase
          .from('orders')
          .insert({
            restaurant_id: restaurantId,
            user_id: user.id,
            customer_name: name.trim(),
            customer_phone: phone.trim(),
            customer_address: address.trim(),
            total_amount: totalAmount,
            payment_method: 'cod',
            status: 'pending',
            notes: notes.trim() || null,
          })
          .select()
          .single();

        if (error) throw error;

        // Create order items
        const orderItems = items.map((item) => ({
          order_id: order.id,
          menu_item_id: item.menu_item.id,
          item_name: item.menu_item.name,
          quantity: item.quantity,
          price: item.menu_item.price,
        }));

        await supabase.from('order_items').insert(orderItems);
        clearCart();
        router.push(`/order-success?id=${order.id}`);
      } else {
        // WhatsApp order
        const message = generateWhatsAppMessage(
          items,
          name.trim(),
          phone.trim(),
          address.trim(),
          totalAmount,
          notes.trim() || undefined
        );
        const whatsappUrl = getWhatsAppUrl(restaurantWhatsApp, message);

        // Also save the order in DB for tracking
        const supabase = createClient();
        const { data: order } = await supabase
          .from('orders')
          .insert({
            restaurant_id: restaurantId,
            user_id: user.id,
            customer_name: name.trim(),
            customer_phone: phone.trim(),
            customer_address: address.trim(),
            total_amount: totalAmount,
            payment_method: 'cod',
            status: 'pending',
            notes: notes.trim() || null,
          })
          .select()
          .single();

        if (order) {
          const orderItems = items.map((item) => ({
            order_id: order.id,
            menu_item_id: item.menu_item.id,
            item_name: item.menu_item.name,
            quantity: item.quantity,
            price: item.menu_item.price,
          }));
          await supabase.from('order_items').insert(orderItems);
        }

        clearCart();
        window.open(whatsappUrl, '_blank');
        router.push(`/order-success?id=${order?.id || ''}`);
      }
    } catch (err) {
      console.error('Order failed:', err);
      alert('Failed to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 pb-32">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/cart" className="text-muted hover:text-heading transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="font-serif text-3xl font-bold text-heading">Checkout</h1>
          <p className="text-sm text-body mt-0.5">{restaurantName}</p>
        </div>
      </div>

      {/* Order Items Summary */}
      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-sm p-5 mb-6">
        <h3 className="font-serif font-bold text-heading mb-3">Order Summary</h3>
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.menu_item.id} className="flex justify-between items-center text-sm">
              <span className="text-body">
                {item.menu_item.name} × {item.quantity}
              </span>
              <span className="font-semibold text-heading">{formatPrice(item.menu_item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="border-t border-black/[0.06] pt-2 flex justify-between font-semibold text-heading">
            <span>Total</span>
            <span className="text-primary">{formatPrice(totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Customer Details */}
      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-sm p-5 mb-6">
        <h3 className="font-serif font-bold text-heading mb-4">Delivery Details</h3>
        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1.5">
              <User className="w-3.5 h-3.5" /> Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all"
              required
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1.5">
              <Phone className="w-3.5 h-3.5" /> Phone Number *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Your phone number"
              className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all"
              required
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1.5">
              <MapPin className="w-3.5 h-3.5" /> Delivery Address *
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Your complete delivery address"
              rows={3}
              className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted resize-none transition-all"
              required
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1.5">
              <FileText className="w-3.5 h-3.5" /> Special Instructions (optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Extra spicy, no onions"
              className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all"
            />
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-sm p-5 mb-6">
        <h3 className="font-serif font-bold text-heading mb-3">Payment Method</h3>
        <div className="flex items-center gap-3 p-3 bg-gray-50 border border-black/[0.06] rounded-xl">
          <span className="text-2xl">💰</span>
          <div>
            <p className="font-semibold text-heading">Cash on Delivery</p>
            <p className="text-sm text-body">Pay when your food arrives</p>
          </div>
        </div>
      </div>

      {/* Order Method */}
      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-sm p-5 mb-8">
        <h3 className="font-serif font-bold text-heading mb-4">How to send order?</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setOrderMethod('whatsapp')}
            className={`p-4 border-2 text-center transition-all rounded-xl ${
              orderMethod === 'whatsapp'
                ? 'border-green-accent bg-green-50'
                : 'border-black/[0.08] hover:border-black/[0.15]'
            }`}
          >
            <MessageCircle
              className={`w-8 h-8 mx-auto mb-2 ${
                orderMethod === 'whatsapp' ? 'text-green-accent' : 'text-muted'
              }`}
            />
            <p
              className={`font-semibold text-sm ${
                orderMethod === 'whatsapp' ? 'text-heading' : 'text-body'
              }`}
            >
              WhatsApp
            </p>
            <p className="text-xs text-muted mt-1">Send via WhatsApp</p>
          </button>
          <button
            onClick={() => setOrderMethod('dashboard')}
            className={`p-4 border-2 text-center transition-all rounded-xl ${
              orderMethod === 'dashboard'
                ? 'border-primary bg-primary-soft'
                : 'border-black/[0.08] hover:border-black/[0.15]'
            }`}
          >
            <Monitor
              className={`w-8 h-8 mx-auto mb-2 ${
                orderMethod === 'dashboard' ? 'text-primary' : 'text-muted'
              }`}
            />
            <p
              className={`font-semibold text-sm ${
                orderMethod === 'dashboard' ? 'text-heading' : 'text-body'
              }`}
            >
              Dashboard
            </p>
            <p className="text-xs text-muted mt-1">Send to restaurant</p>
          </button>
        </div>
      </div>

      {/* Place Order */}
      <button
        onClick={handlePlaceOrder}
        disabled={submitting}
        className="w-full py-4 bg-primary text-white font-semibold text-sm rounded-full hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting
          ? 'Placing Order...'
          : `Place Order — ${formatPrice(totalAmount)}`}
      </button>
    </div>
  );
}
