'use client';

import { useState, useEffect, use } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Restaurant, Category, MenuItem } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  FolderPlus,
} from 'lucide-react';

type Props = {
  params: Promise<{ id: string }>;
};

export default function AdminRestaurantPage({ params }: Props) {
  const { id: restaurantId } = use(params);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Category form
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [categoryName, setCategoryName] = useState('');

  // Menu item form
  const [showItemForm, setShowItemForm] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemForm, setItemForm] = useState({
    name: '',
    description: '',
    price: '',
    category_id: '',
    is_veg: false,
    is_available: true,
    is_bestseller: false,
  });

  const supabase = createClient();

  useEffect(() => {
    fetchAll();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchAll = async () => {
    setLoading(true);
    const [restRes, catRes, itemsRes] = await Promise.all([
      supabase.from('restaurants').select('*').eq('id', restaurantId).single(),
      supabase.from('categories').select('*').eq('restaurant_id', restaurantId).order('sort_order'),
      supabase.from('menu_items').select('*').eq('restaurant_id', restaurantId).order('created_at'),
    ]);
    setRestaurant(restRes.data);
    setCategories(catRes.data || []);
    setMenuItems(itemsRes.data || []);
    setLoading(false);
  };

  const addCategory = async () => {
    if (!categoryName.trim()) return;
    const { error } = await supabase.from('categories').insert({
      restaurant_id: restaurantId,
      name: categoryName.trim(),
      sort_order: categories.length,
    });
    if (!error) {
      setCategoryName('');
      setShowCategoryForm(false);
      fetchAll();
    }
  };

  const deleteCategory = async (catId: string) => {
    if (!confirm('Delete this category? Items will become uncategorized.')) return;
    await supabase.from('categories').delete().eq('id', catId);
    fetchAll();
  };

  const openAddItem = (categoryId?: string) => {
    setEditingItem(null);
    setItemForm({
      name: '',
      description: '',
      price: '',
      category_id: categoryId || '',
      is_veg: false,
      is_available: true,
      is_bestseller: false,
    });
    setShowItemForm(true);
  };

  const openEditItem = (item: MenuItem) => {
    setEditingItem(item);
    setItemForm({
      name: item.name,
      description: item.description || '',
      price: String(item.price),
      category_id: item.category_id || '',
      is_veg: item.is_veg,
      is_available: item.is_available,
      is_bestseller: item.is_bestseller,
    });
    setShowItemForm(true);
  };

  const saveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseInt(itemForm.price, 10);
    if (!itemForm.name.trim() || isNaN(priceNum) || priceNum <= 0) {
      alert('Please fill name and a valid price');
      return;
    }

    const data = {
      restaurant_id: restaurantId,
      name: itemForm.name.trim(),
      description: itemForm.description.trim() || null,
      price: priceNum,
      category_id: itemForm.category_id || null,
      is_veg: itemForm.is_veg,
      is_available: itemForm.is_available,
      is_bestseller: itemForm.is_bestseller,
    };

    if (editingItem) {
      await supabase.from('menu_items').update(data).eq('id', editingItem.id);
    } else {
      await supabase.from('menu_items').insert(data);
    }

    setShowItemForm(false);
    fetchAll();
  };

  const deleteItem = async (itemId: string) => {
    if (!confirm('Delete this menu item?')) return;
    await supabase.from('menu_items').delete().eq('id', itemId);
    fetchAll();
  };

  const toggleRestaurantOpen = async () => {
    if (!restaurant) return;
    await supabase.from('restaurants').update({ is_open: !restaurant.is_open }).eq('id', restaurantId);
    setRestaurant({ ...restaurant, is_open: !restaurant.is_open });
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-dark-elevated w-60" />
          <div className="h-40 bg-dark-elevated" />
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-cream-faint">Restaurant not found.</p>
        <Link href="/admin" className="text-gold mt-4 inline-block">Back to dashboard</Link>
      </div>
    );
  }

  const menuByCategory = categories.map((cat) => ({
    category: cat,
    items: menuItems.filter((i) => i.category_id === cat.id),
  }));
  const uncategorizedItems = menuItems.filter((i) => !i.category_id);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin" className="text-cream-faint hover:text-cream transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="flex-1">
          <h1 className="font-serif text-2xl font-light text-cream">{restaurant.name}</h1>
          <p className="text-sm text-cream-faint">{restaurant.address}</p>
        </div>
        <button
          onClick={toggleRestaurantOpen}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            restaurant.is_open
              ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20'
              : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
          }`}
        >
          {restaurant.is_open ? '🟢 Open' : '🔴 Closed'}
        </button>
      </div>

      {/* Categories Management */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-lg font-light text-cream">Menu Categories</h2>
          <button
            onClick={() => setShowCategoryForm(!showCategoryForm)}
            className="flex items-center gap-1 text-sm text-gold hover:text-gold-light font-medium"
          >
            <FolderPlus className="w-4 h-4" /> Add Category
          </button>
        </div>
        {showCategoryForm && (
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="flex-1 px-4 py-2 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint"
            />
            <button
              onClick={addCategory}
              className="px-4 py-2 bg-gold text-dark font-medium hover:bg-gold-light text-[11px] uppercase tracking-[0.1em]"
            >
              Add
            </button>
            <button
              onClick={() => { setShowCategoryForm(false); setCategoryName(''); }}
              className="px-3 py-2 text-cream-faint hover:text-cream"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-1 bg-dark-elevated px-3 py-1.5 text-sm border border-white/[0.06]">
              <span className="font-medium text-cream">{cat.name}</span>
              <button onClick={() => deleteCategory(cat.id)} className="text-red-400 hover:text-red-300 ml-1">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
          {categories.length === 0 && <p className="text-sm text-cream-faint">No categories yet</p>}
        </div>
      </div>

      {/* Menu Item Form Modal */}
      {showItemForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form onSubmit={saveItem} className="bg-dark-card border border-white/[0.06] shadow-xl p-6 w-full max-w-lg space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-light text-lg text-cream">
                {editingItem ? 'Edit Menu Item' : 'Add Menu Item'}
              </h3>
              <button type="button" onClick={() => setShowItemForm(false)} className="text-cream-faint hover:text-cream">
                <X className="w-6 h-6" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Item Name *"
              value={itemForm.name}
              onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
              className="w-full px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint"
              required
            />
            <textarea
              placeholder="Description"
              value={itemForm.description}
              onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
              rows={2}
              className="w-full px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint resize-none"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Price (₹) *"
                value={itemForm.price}
                onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })}
                className="px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30 placeholder:text-cream-faint"
                required
                min="1"
              />
              <select
                value={itemForm.category_id}
                onChange={(e) => setItemForm({ ...itemForm, category_id: e.target.value })}
                className="px-4 py-2.5 border border-white/[0.08] bg-dark-elevated text-cream focus:outline-none focus:border-gold/30"
              >
                <option value="">No Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 text-sm text-cream">
                <input type="checkbox" checked={itemForm.is_veg} onChange={(e) => setItemForm({ ...itemForm, is_veg: e.target.checked })} className="w-4 h-4 rounded" />
                Vegetarian
              </label>
              <label className="flex items-center gap-2 text-sm text-cream">
                <input type="checkbox" checked={itemForm.is_available} onChange={(e) => setItemForm({ ...itemForm, is_available: e.target.checked })} className="w-4 h-4 rounded" />
                Available
              </label>
              <label className="flex items-center gap-2 text-sm text-cream">
                <input type="checkbox" checked={itemForm.is_bestseller} onChange={(e) => setItemForm({ ...itemForm, is_bestseller: e.target.checked })} className="w-4 h-4 rounded" />
                Bestseller
              </label>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowItemForm(false)} className="flex-1 py-2.5 border border-white/[0.15] text-cream-muted hover:bg-dark-elevated text-[11px] uppercase tracking-[0.1em]">
                Cancel
              </button>
              <button type="submit" className="flex-1 py-2.5 bg-gold text-dark font-medium hover:bg-gold-light flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.1em]">
                <Save className="w-4 h-4" /> {editingItem ? 'Update' : 'Add Item'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Menu Items */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-light text-cream">Menu Items ({menuItems.length})</h2>
          <button
            onClick={() => openAddItem()}
            className="flex items-center gap-1 bg-gold text-dark px-4 py-2 text-[11px] font-medium uppercase tracking-[0.1em] hover:bg-gold-light"
          >
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>

        {menuByCategory.map(({ category, items }) => (
          <div key={category.id}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-cream">
                {category.name} <span className="text-cream-faint text-sm font-normal">({items.length})</span>
              </h3>
              <button
                onClick={() => openAddItem(category.id)}
                className="text-xs text-gold hover:text-gold-light font-medium flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
            {items.length === 0 ? (
              <p className="text-sm text-cream-faint ml-4 mb-4">No items in this category</p>
            ) : (
              <div className="bg-dark-card border border-white/[0.06] divide-y divide-white/[0.04] mb-4">
                {items.map((item) => (
                  <div key={item.id} className="p-3 flex items-center gap-3">
                    <span className={`w-3 h-3 border-2 rounded-sm text-[6px] flex items-center justify-center ${item.is_veg ? 'border-green-accent text-green-accent' : 'border-red-500 text-red-500'}`}>●</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-cream text-sm">{item.name}</span>
                        {item.is_bestseller && <span className="text-[10px] bg-yellow-500/10 text-yellow-400 px-1.5 py-0.5">★</span>}
                        {!item.is_available && <span className="text-[10px] bg-red-500/10 text-red-400 px-1.5 py-0.5">Unavailable</span>}
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gold">{formatPrice(item.price)}</span>
                    <button onClick={() => openEditItem(item)} className="text-cream-faint hover:text-gold p-1">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteItem(item.id)} className="text-cream-faint hover:text-red-400 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {uncategorizedItems.length > 0 && (
          <div>
            <h3 className="font-medium text-cream mb-2">Uncategorized ({uncategorizedItems.length})</h3>
            <div className="bg-dark-card border border-white/[0.06] divide-y divide-white/[0.04]">
              {uncategorizedItems.map((item) => (
                <div key={item.id} className="p-3 flex items-center gap-3">
                  <span className={`w-3 h-3 border-2 rounded-sm text-[6px] flex items-center justify-center ${item.is_veg ? 'border-green-accent text-green-accent' : 'border-red-500 text-red-500'}`}>●</span>
                  <div className="flex-1">
                    <span className="font-medium text-cream text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium text-gold">{formatPrice(item.price)}</span>
                  <button onClick={() => openEditItem(item)} className="text-cream-faint hover:text-gold p-1">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteItem(item.id)} className="text-cream-faint hover:text-red-400 p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {menuItems.length === 0 && (
          <div className="text-center py-12 bg-dark-card border border-white/[0.06]">
            <span className="text-5xl block mb-4">📋</span>
            <p className="text-cream-faint mb-4">No menu items yet</p>
            <button
              onClick={() => openAddItem()}
              className="bg-gold text-dark px-6 py-2 font-medium hover:bg-gold-light text-[11px] uppercase tracking-[0.1em]"
            >
              Add Your First Item
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
