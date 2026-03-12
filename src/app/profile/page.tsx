'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import { Order, OrderItem } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import {
  User,
  Phone,
  MapPin,
  Mail,
  LogOut,
  Clock,
  Package,
  ChevronDown,
  ChevronUp,
  Settings,
} from 'lucide-react';
import Link from 'next/link';

type OrderWithItems = Order & { items: OrderItem[]; restaurant_name?: string };

export default function ProfilePage() {
  const router = useRouter();
  const { user, profile, loading, signOut, updateProfile } = useAuth();
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/profile');
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setPhone(profile.phone || '');
      setEmail(profile.email || '');
      setAddress(profile.address || '');
    }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    const fetchOrders = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from('orders')
        .select('*, restaurants(name)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (data) {
        const ordersWithItems = await Promise.all(
          data.map(async (order) => {
            const { data: items } = await supabase
              .from('order_items')
              .select('*')
              .eq('order_id', order.id);
            return {
              ...order,
              items: items || [],
              restaurant_name: (order.restaurants as { name: string } | null)?.name || 'Unknown',
            };
          })
        );
        setOrders(ordersWithItems as OrderWithItems[]);
      }
      setOrdersLoading(false);
    };
    fetchOrders();
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    await updateProfile({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
    });
    setEditing(false);
    setSaving(false);
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-400';
      case 'preparing': return 'bg-blue-500/10 text-blue-400';
      case 'ready': return 'bg-purple-500/10 text-purple-400';
      case 'delivered': return 'bg-green-500/10 text-green-400';
      case 'cancelled': return 'bg-red-500/10 text-red-400';
      default: return 'bg-gray-100 text-muted';
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="animate-pulse space-y-4">
          <div className="w-20 h-20 bg-gray-100 mx-auto rounded-2xl" />
          <div className="h-6 bg-gray-100 w-40 mx-auto rounded-lg" />
          <div className="h-4 bg-gray-100 w-60 mx-auto rounded-lg" />
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-serif text-2xl font-bold text-heading">My Profile</h1>
          <div className="flex gap-2">
            {profile?.is_admin && (
              <Link
                href="/admin"
                className="flex items-center gap-1 text-xs bg-primary-soft text-primary px-3 py-1.5 rounded-full font-semibold hover:bg-primary/10 transition-colors"
              >
                <Settings className="w-3.5 h-3.5" /> Admin
              </Link>
            )}
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1 text-sm text-red-400 hover:text-red-300 font-medium"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {editing ? (
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1">
                <User className="w-3.5 h-3.5" /> Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1">
                <Phone className="w-3.5 h-3.5" /> Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1">
                <Mail className="w-3.5 h-3.5" /> Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1">
                <MapPin className="w-3.5 h-3.5" /> Address
              </label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={2}
                className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all resize-none"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setEditing(false)}
                className="flex-1 py-2.5 border border-black/[0.08] text-body font-semibold rounded-full hover:bg-gray-50 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 py-2.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark disabled:opacity-50 transition-colors text-sm"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-heading">
              <User className="w-5 h-5 text-muted" />
              <span>{profile?.name || 'Name not set'}</span>
            </div>
            <div className="flex items-center gap-3 text-heading">
              <Phone className="w-5 h-5 text-muted" />
              <span>{profile?.phone || 'Phone not set'}</span>
            </div>
            <div className="flex items-center gap-3 text-heading">
              <Mail className="w-5 h-5 text-muted" />
              <span>{profile?.email || 'Email not set'}</span>
            </div>
            <div className="flex items-center gap-3 text-heading">
              <MapPin className="w-5 h-5 text-muted" />
              <span>{profile?.address || 'Address not set'}</span>
            </div>
            <button
              onClick={() => setEditing(true)}
              className="mt-4 w-full py-2.5 border border-black/[0.08] text-heading font-semibold rounded-full hover:border-primary hover:text-primary transition-colors text-sm"
            >
              Edit Profile
            </button>
          </div>
        )}
      </div>

      {/* Order History */}
      <div>
        <h2 className="font-serif text-xl font-bold text-heading mb-4 flex items-center gap-2">
          <Package className="w-5 h-5" /> Order History
        </h2>

        {ordersLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-gray-100 h-24 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-black/[0.06] shadow-sm">
            <span className="text-5xl block mb-4">📦</span>
            <p className="text-body">No orders yet</p>
            <Link href="/restaurant/kartikeya-kkfc" className="text-primary font-semibold text-sm mt-2 inline-block">
              Browse restaurants
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-black/[0.06] shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  className="w-full p-4 flex items-center justify-between text-left"
                >
                  <div>
                    <p className="font-semibold text-heading">{order.restaurant_name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-xs px-2 py-0.5 font-medium ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <span className="text-xs text-muted flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(order.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-primary">{formatPrice(order.total_amount)}</span>
                    {expandedOrder === order.id ? (
                      <ChevronUp className="w-5 h-5 text-muted" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted" />
                    )}
                  </div>
                </button>

                {expandedOrder === order.id && (
                  <div className="px-4 pb-4 border-t border-black/[0.06] pt-3">
                    <div className="space-y-1">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-body">
                            {item.item_name} × {item.quantity}
                          </span>
                          <span className="text-heading">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 pt-2 border-t border-dashed border-black/[0.06] text-xs text-muted">
                      <p>Order #{order.order_number}</p>
                      <p>Payment: Cash on Delivery</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
