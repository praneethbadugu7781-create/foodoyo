'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Restaurant, Order, PartnerRequest } from '@/lib/types';
import { formatPrice, generateSlug } from '@/lib/utils';
import Link from 'next/link';
import {
  Store,
  ShoppingBag,
  Users,
  Plus,
  Edit,
  Clock,
  ChevronRight,
  BarChart3,
} from 'lucide-react';

export default function AdminDashboard() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [partnerRequests, setPartnerRequests] = useState<PartnerRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'restaurants' | 'orders' | 'partners'>('overview');

  // Add restaurant form state
  const [showAddRestaurant, setShowAddRestaurant] = useState(false);
  const [restaurantForm, setRestaurantForm] = useState({
    name: '',
    owner_name: '',
    phone: '',
    whatsapp_number: '',
    address: '',
    description: '',
    category: 'restaurant',
    is_veg: false,
  });
  const [savingRestaurant, setSavingRestaurant] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    fetchData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchData = async () => {
    setLoading(true);
    const [restaurantsRes, ordersRes, partnersRes] = await Promise.all([
      supabase.from('restaurants').select('*').order('created_at', { ascending: false }),
      supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(50),
      supabase.from('partner_requests').select('*').order('created_at', { ascending: false }),
    ]);
    setRestaurants(restaurantsRes.data || []);
    setOrders(ordersRes.data || []);
    setPartnerRequests(partnersRes.data || []);
    setLoading(false);
  };

  const handleAddRestaurant = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingRestaurant(true);
    const slug = generateSlug(restaurantForm.name);
    const { error } = await supabase.from('restaurants').insert({
      ...restaurantForm,
      slug,
      name: restaurantForm.name.trim(),
      owner_name: restaurantForm.owner_name.trim(),
      phone: restaurantForm.phone.trim(),
      whatsapp_number: restaurantForm.whatsapp_number.trim(),
      address: restaurantForm.address.trim(),
      description: restaurantForm.description.trim() || null,
    });
    if (error) {
      alert('Error adding restaurant: ' + error.message);
    } else {
      setShowAddRestaurant(false);
      setRestaurantForm({ name: '', owner_name: '', phone: '', whatsapp_number: '', address: '', description: '', category: 'restaurant', is_veg: false });
      fetchData();
    }
    setSavingRestaurant(false);
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', orderId);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'preparing': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'ready': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'delivered': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-dark-elevated text-cream-faint border-white/[0.06]';
    }
  };

  const totalRevenue = orders
    .filter((o) => o.status === 'delivered')
    .reduce((sum, o) => sum + o.total_amount, 0);

  const pendingOrders = orders.filter((o) => o.status === 'pending').length;

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-dark-elevated w-60" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => <div key={i} className="h-28 bg-dark-elevated" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-light text-cream">Admin Dashboard</h1>
          <p className="text-cream-faint mt-1">Manage restaurants, orders, and more</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8">
        {[
          { key: 'overview', label: 'Overview', icon: BarChart3 },
          { key: 'restaurants', label: 'Restaurants', icon: Store },
          { key: 'orders', label: 'Orders', icon: ShoppingBag },
          { key: 'partners', label: 'Partner Requests', icon: Users },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.1em] whitespace-nowrap transition-colors ${
              activeTab === key
                ? 'bg-gold text-dark'
                : 'bg-dark-card border border-white/[0.06] text-cream-muted hover:text-cream'
            }`}
          >
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-dark-card border border-white/[0.06] p-5">
              <Store className="w-8 h-8 text-gold mb-3" />
              <p className="text-3xl font-light font-serif text-cream">{restaurants.length}</p>
              <p className="text-[11px] text-cream-faint uppercase tracking-[0.1em]">Restaurants</p>
            </div>
            <div className="bg-dark-card border border-white/[0.06] p-5">
              <ShoppingBag className="w-8 h-8 text-blue-400 mb-3" />
              <p className="text-3xl font-light font-serif text-cream">{orders.length}</p>
              <p className="text-[11px] text-cream-faint uppercase tracking-[0.1em]">Total Orders</p>
            </div>
            <div className="bg-dark-card border border-white/[0.06] p-5">
              <Clock className="w-8 h-8 text-yellow-400 mb-3" />
              <p className="text-3xl font-light font-serif text-cream">{pendingOrders}</p>
              <p className="text-[11px] text-cream-faint uppercase tracking-[0.1em]">Pending Orders</p>
            </div>
            <div className="bg-dark-card border border-white/[0.06] p-5">
              <BarChart3 className="w-8 h-8 text-green-accent mb-3" />
              <p className="text-3xl font-light font-serif text-cream">{formatPrice(totalRevenue)}</p>
              <p className="text-[11px] text-cream-faint uppercase tracking-[0.1em]">Revenue (Delivered)</p>
            </div>
          </div>

          {/* Recent Orders */}
          <h2 className="font-serif text-xl font-light text-cream mb-4">Recent Orders</h2>
          <div className="bg-dark-card border border-white/[0.06] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-dark-elevated">
                  <tr>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">#</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Customer</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Amount</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Status</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Date</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {orders.slice(0, 10).map((order) => (
                    <tr key={order.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 text-sm font-medium text-cream">{order.order_number}</td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-cream">{order.customer_name}</p>
                        <p className="text-xs text-cream-faint">{order.customer_phone}</p>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-gold">{formatPrice(order.total_amount)}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 font-medium border ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-cream-faint">
                        {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="text-xs border border-white/[0.08] bg-dark-elevated text-cream px-2 py-1 focus:outline-none focus:border-gold/30"
                        >
                          <option value="pending">Pending</option>
                          <option value="preparing">Preparing</option>
                          <option value="ready">Ready</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Restaurants Tab */}
      {activeTab === 'restaurants' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-serif text-xl font-light text-cream">All Restaurants</h2>
            <button
              onClick={() => setShowAddRestaurant(!showAddRestaurant)}
              className="flex items-center gap-2 bg-gold text-dark px-4 py-2 font-medium hover:bg-gold-light transition-colors text-[11px] uppercase tracking-[0.1em]"
            >
              <Plus className="w-4 h-4" /> Add Restaurant
            </button>
          </div>

          {/* Add Restaurant Form */}
          {showAddRestaurant && (
            <form onSubmit={handleAddRestaurant} className="bg-dark-card border border-white/[0.06] p-6 mb-6 space-y-4">
              <h3 className="font-serif font-light text-cream">New Restaurant</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Restaurant Name *"
                  value={restaurantForm.name}
                  onChange={(e) => setRestaurantForm({ ...restaurantForm, name: e.target.value })}
                  className="px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint"
                  required
                />
                <input
                  type="text"
                  placeholder="Owner Name *"
                  value={restaurantForm.owner_name}
                  onChange={(e) => setRestaurantForm({ ...restaurantForm, owner_name: e.target.value })}
                  className="px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={restaurantForm.phone}
                  onChange={(e) => setRestaurantForm({ ...restaurantForm, phone: e.target.value })}
                  className="px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint"
                  required
                />
                <input
                  type="tel"
                  placeholder="WhatsApp Number (with country code) *"
                  value={restaurantForm.whatsapp_number}
                  onChange={(e) => setRestaurantForm({ ...restaurantForm, whatsapp_number: e.target.value })}
                  className="px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint"
                  required
                />
                <input
                  type="text"
                  placeholder="Address *"
                  value={restaurantForm.address}
                  onChange={(e) => setRestaurantForm({ ...restaurantForm, address: e.target.value })}
                  className="px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint"
                  required
                />
                <select
                  value={restaurantForm.category}
                  onChange={(e) => setRestaurantForm({ ...restaurantForm, category: e.target.value })}
                  className="px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30"
                >
                  <option value="restaurant">General</option>
                  <option value="tiffins">Tiffins</option>
                  <option value="biryani">Biryani</option>
                  <option value="meals">Meals</option>
                  <option value="beverages">Beverages</option>
                  <option value="sweets">Sweets</option>
                  <option value="snacks">Snacks</option>
                  <option value="chinese">Chinese</option>
                </select>
              </div>
              <textarea
                placeholder="Description"
                value={restaurantForm.description}
                onChange={(e) => setRestaurantForm({ ...restaurantForm, description: e.target.value })}
                rows={2}
                className="w-full px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint resize-none"
              />
              <label className="flex items-center gap-2 text-sm text-cream">
                <input
                  type="checkbox"
                  checked={restaurantForm.is_veg}
                  onChange={(e) => setRestaurantForm({ ...restaurantForm, is_veg: e.target.checked })}
                  className="w-4 h-4 text-green-accent rounded"
                />
                Pure Vegetarian
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddRestaurant(false)}
                  className="px-4 py-2 border border-white/[0.15] text-cream-muted hover:bg-dark-elevated text-[11px] uppercase tracking-[0.1em]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingRestaurant}
                  className="px-6 py-2 bg-gold text-dark font-medium hover:bg-gold-light disabled:opacity-50 text-[11px] uppercase tracking-[0.1em]"
                >
                  {savingRestaurant ? 'Saving...' : 'Add Restaurant'}
                </button>
              </div>
            </form>
          )}

          {/* Restaurants List */}
          <div className="space-y-3">
            {restaurants.map((r) => (
              <div
                key={r.id}
                className="bg-dark-card border border-white/[0.06] p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-dark-elevated flex items-center justify-center text-2xl">
                    {r.is_veg ? '🟢' : '🍽️'}
                  </div>
                  <div>
                    <h3 className="font-medium text-cream">{r.name}</h3>
                    <p className="text-sm text-cream-faint">{r.address}</p>
                    <p className="text-xs text-cream-faint">
                      {r.phone} • {r.is_open ? '🟢 Open' : '🔴 Closed'}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/admin/restaurant/${r.id}`}
                  className="flex items-center gap-1 text-gold hover:text-gold-light font-medium text-sm"
                >
                  <Edit className="w-4 h-4" /> Manage <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          <h2 className="font-serif text-xl font-light text-cream mb-6">All Orders</h2>
          <div className="bg-dark-card border border-white/[0.06] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-dark-elevated">
                  <tr>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">#</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Customer</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Address</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Amount</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Status</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Date</th>
                    <th className="px-4 py-3 text-left text-[10px] font-medium text-cream-muted uppercase tracking-[0.15em]">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 text-sm font-medium text-cream">{order.order_number}</td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-cream">{order.customer_name}</p>
                        <p className="text-xs text-cream-faint">{order.customer_phone}</p>
                      </td>
                      <td className="px-4 py-3 text-sm text-cream-faint max-w-[200px] truncate">{order.customer_address}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gold">{formatPrice(order.total_amount)}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 font-medium border ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-cream-faint">
                        {new Date(order.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="text-xs border border-white/[0.08] bg-dark-elevated text-cream px-2 py-1.5 focus:outline-none focus:border-gold/30"
                        >
                          <option value="pending">Pending</option>
                          <option value="preparing">Preparing</option>
                          <option value="ready">Ready</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {orders.length === 0 && (
              <div className="text-center py-12 text-cream-faint">No orders yet.</div>
            )}
          </div>
        </div>
      )}

      {/* Partner Requests Tab */}
      {activeTab === 'partners' && (
        <div>
          <h2 className="font-serif text-xl font-light text-cream mb-6">Partner Requests</h2>
          {partnerRequests.length === 0 ? (
            <div className="text-center py-12 bg-dark-card border border-white/[0.06]">
              <p className="text-cream-faint">No partner requests yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {partnerRequests.map((pr) => (
                <div key={pr.id} className="bg-dark-card border border-white/[0.06] p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-cream">{pr.restaurant_name}</h3>
                      <p className="text-sm text-cream-faint">Owner: {pr.owner_name}</p>
                      <p className="text-sm text-cream-faint">Phone: {pr.phone}</p>
                      <p className="text-sm text-cream-faint">Address: {pr.address}</p>
                      {pr.message && <p className="text-sm text-cream-faint mt-2 italic">&quot;{pr.message}&quot;</p>}
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-1 font-medium ${
                        pr.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400' :
                        pr.status === 'approved' ? 'bg-green-500/10 text-green-400' :
                        'bg-red-500/10 text-red-400'
                      }`}>
                        {pr.status}
                      </span>
                      <p className="text-xs text-cream-faint mt-1">
                        {new Date(pr.created_at).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
