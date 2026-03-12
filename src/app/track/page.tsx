'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Order } from '@/lib/types';
import { Package, ChefHat, Truck, CheckCircle2, Clock, MapPin, Phone, Search, ArrowRight, AlertCircle } from 'lucide-react';

const ORDER_STEPS = [
  { key: 'pending', label: 'Order Placed', desc: 'Your order has been received', icon: Package },
  { key: 'confirmed', label: 'Confirmed', desc: 'Restaurant accepted your order', icon: CheckCircle2 },
  { key: 'preparing', label: 'Preparing', desc: 'Your food is being prepared', icon: ChefHat },
  { key: 'out_for_delivery', label: 'On the Way', desc: 'Rider is delivering your food', icon: Truck },
  { key: 'delivered', label: 'Delivered', desc: 'Enjoy your meal!', icon: CheckCircle2 },
];

function getStepIndex(status: string) {
  const idx = ORDER_STEPS.findIndex(s => s.key === status);
  return idx >= 0 ? idx : 0;
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export default function TrackOrderPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState<Order | null>(null);
  const [searchError, setSearchError] = useState('');

  // Load all user orders
  useEffect(() => {
    if (!user) { setLoading(false); return; }
    const load = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      setOrders(data || []);
      setLoading(false);
    };
    load();

    // Real-time subscription for order updates
    const supabase = createClient();
    const channel = supabase
      .channel('order-updates')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'orders', filter: `user_id=eq.${user.id}` }, (payload) => {
        setOrders(prev => prev.map(o => o.id === payload.new.id ? { ...o, ...payload.new } as Order : o));
        if (searchResult && searchResult.id === payload.new.id) {
          setSearchResult({ ...searchResult, ...payload.new } as Order);
        }
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;
    setSearchError('');
    setSearchResult(null);
    const supabase = createClient();
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('order_number', parseInt(searchId))
      .maybeSingle();
    if (error || !data) {
      setSearchError('Order not found. Please check your order number.');
    } else {
      setSearchResult(data);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg relative overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #FC8A06 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Reveal>
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-5">
              <Truck className="w-4 h-4 text-primary" />
              <span className="text-primary text-xs font-semibold">Real-time Tracking</span>
            </div>
            <h1 className="text-white text-3xl md:text-4xl font-extrabold mb-3">
              Track Your <span className="gradient-text">Order</span>
            </h1>
            <p className="text-white/50 text-sm max-w-md mx-auto mb-8">
              Enter your order number to see live status updates
            </p>

            {/* Search */}
            <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-0">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="text"
                  value={searchId}
                  onChange={e => setSearchId(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter order number..."
                  className="w-full h-13 pl-11 pr-4 rounded-l-xl text-sm text-heading focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
              <button type="submit" className="h-13 px-8 bg-primary hover:bg-primary-dark text-white font-semibold text-sm rounded-r-xl flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 shrink-0">
                Track
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {searchError && (
              <div className="mt-4 flex items-center justify-center gap-2 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4" />
                {searchError}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search Result */}
        {searchResult && (
          <Reveal>
            <div className="mb-10">
              <h2 className="text-heading font-bold text-lg mb-4">Search Result</h2>
              <OrderTracker order={searchResult} />
            </div>
          </Reveal>
        )}

        {/* User's Orders */}
        {user ? (
          <>
            <h2 className="text-heading font-bold text-lg mb-6">Your Orders</h2>
            {loading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="rounded-2xl h-[200px] shimmer" />
                ))}
              </div>
            ) : orders.length > 0 ? (
              <div className="space-y-6">
                {orders.map((order) => (
                  <Reveal key={order.id}>
                    <OrderTracker order={order} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Package className="w-8 h-8 text-primary/50" />
                </div>
                <h3 className="text-heading font-bold text-lg mb-1">No orders yet</h3>
                <p className="text-body text-sm mb-6">Place your first order to track it here.</p>
                <Link href="/restaurants" className="btn-primary px-8 py-3 text-sm">
                  Browse Restaurants <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Package className="w-8 h-8 text-primary/50" />
            </div>
            <h3 className="text-heading font-bold text-lg mb-1">Sign in to see your orders</h3>
            <p className="text-body text-sm mb-6">Or use the search above to track by order number.</p>
            <Link href="/login" className="btn-primary px-8 py-3 text-sm">
              Login / Sign Up <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function OrderTracker({ order }: { order: Order }) {
  const currentStep = getStepIndex(order.status);
  const isCancelled = order.status === 'cancelled';
  const isDelivered = order.status === 'delivered';

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden card-3d">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-heading font-bold">Order #{order.order_number}</span>
            <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${
              isCancelled ? 'bg-red-100 text-red-600' :
              isDelivered ? 'bg-green-100 text-green-700' :
              'bg-primary/10 text-primary'
            }`}>
              {isCancelled ? 'Cancelled' : ORDER_STEPS[currentStep]?.label || order.status}
            </span>
          </div>
          <p className="text-muted text-xs mt-1">{formatDate(order.created_at)}</p>
        </div>
        <div className="text-right">
          <p className="text-heading font-bold text-lg">₹{order.total_amount.toFixed(2)}</p>
          <p className="text-muted text-xs">{order.payment_method}</p>
        </div>
      </div>

      {/* Progress Steps */}
      {!isCancelled && (
        <div className="px-6 py-6">
          <div className="flex items-start justify-between relative">
            {/* Progress line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary-dark transition-all duration-1000 ease-out rounded-full"
                style={{ width: `${(currentStep / (ORDER_STEPS.length - 1)) * 100}%` }}
              />
            </div>

            {ORDER_STEPS.map((step, i) => {
              const Icon = step.icon;
              const isActive = i <= currentStep;
              const isCurrent = i === currentStep;
              return (
                <div key={step.key} className="relative flex flex-col items-center text-center flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isCurrent
                      ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-110 pulse-glow'
                      : isActive
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-muted'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className={`text-[11px] font-semibold mt-2 ${isActive ? 'text-heading' : 'text-muted'}`}>
                    {step.label}
                  </p>
                  <p className="text-[10px] text-muted mt-0.5 hidden sm:block max-w-[100px]">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Delivery Info */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row gap-4 text-xs">
        <div className="flex items-center gap-2 text-body">
          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="line-clamp-1">{order.customer_address}</span>
        </div>
        <div className="flex items-center gap-2 text-body">
          <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>{order.customer_phone}</span>
        </div>
        {!isDelivered && !isCancelled && (
          <div className="flex items-center gap-2 text-primary font-semibold sm:ml-auto">
            <Clock className="w-3.5 h-3.5" />
            <span>Estimated 25-35 min</span>
          </div>
        )}
      </div>
    </div>
  );
}
