'use client';

import { Restaurant, Category, MenuItem } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import MenuItemCard from '@/components/MenuItemCard';
import { Star, Clock, MapPin, Phone, Utensils } from 'lucide-react';
import { useState, useRef } from 'react';

type Props = {
  restaurant: Restaurant;
  categories: Category[];
  menuItems: MenuItem[];
};

export default function RestaurantPageClient({
  restaurant,
  categories,
  menuItems,
}: Props) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    sectionRefs.current[categoryId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const menuByCategory = categories.map((cat) => ({
    category: cat,
    items: menuItems.filter((item) => item.category_id === cat.id),
  }));

  const uncategorizedItems = menuItems.filter((item) => !item.category_id);

  return (
    <div className="pb-24 bg-background min-h-screen">
      {/* Restaurant Header */}
      <div className="relative h-64 md:h-80">
        {restaurant.cover_url ? (
          <img
            src={restaurant.cover_url}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <Utensils className="w-20 h-20 text-muted/15" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        {!restaurant.is_open && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="bg-white text-heading px-6 py-2.5 rounded-full font-semibold text-sm">
              Currently Closed
            </span>
          </div>
        )}
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        {/* Info Card */}
        <div className="bg-white rounded-2xl shadow-premium p-6 md:p-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-heading">
                {restaurant.name}
              </h1>
              {restaurant.description && (
                <p className="text-body mt-2 max-w-lg">{restaurant.description}</p>
              )}
            </div>
            <div className="flex items-center gap-1.5 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold shrink-0">
              <Star className="w-4 h-4 fill-current" />
              {restaurant.rating}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 mt-5 pt-5 border-t border-border text-sm text-body">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-primary" />
              {restaurant.avg_delivery_time}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" />
              {restaurant.address}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-primary" />
              {restaurant.phone}
            </span>
            {restaurant.min_order_amount > 0 && (
              <span className="text-muted">Min order: {formatPrice(restaurant.min_order_amount)}</span>
            )}
          </div>
          {restaurant.is_veg && (
            <span className="inline-block mt-4 bg-green-accent/10 text-green-accent text-xs px-3 py-1.5 rounded-full font-semibold tracking-wide uppercase">
              Pure Vegetarian
            </span>
          )}
        </div>

        {/* Category Navigation */}
        {categories.length > 0 && (
          <div className="sticky top-[72px] z-30 bg-background/95 backdrop-blur-lg py-4 mt-6 -mx-4 px-4 border-b border-border">
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`category-pill px-5 py-2.5 text-sm font-semibold whitespace-nowrap rounded-full transition-all ${
                    activeCategory === cat.id
                      ? 'bg-primary text-white category-pill-active'
                      : 'bg-gray-100 text-body hover:bg-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Menu Sections */}
        <div className="mt-8 space-y-12">
          {menuByCategory.map(
            ({ category, items }) =>
              items.length > 0 && (
                <div
                  key={category.id}
                  ref={(el) => { sectionRefs.current[category.id] = el; }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <h2 className="text-2xl font-bold text-heading">
                      {category.name}
                    </h2>
                    <span className="text-xs text-muted bg-gray-100 px-3 py-1 rounded-full font-medium">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {items.map((item) => (
                      <MenuItemCard
                        key={item.id}
                        item={item}
                        restaurantId={restaurant.id}
                        restaurantName={restaurant.name}
                      />
                    ))}
                  </div>
                </div>
              )
          )}

          {uncategorizedItems.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-heading mb-6">Other Items</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {uncategorizedItems.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    restaurantId={restaurant.id}
                    restaurantName={restaurant.name}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {menuItems.length === 0 && (
          <div className="text-center py-24">
            <Utensils className="w-16 h-16 text-muted/20 mx-auto mb-5" />
            <h3 className="text-2xl font-bold text-heading">Menu not available</h3>
            <p className="text-body mt-2">This restaurant hasn&apos;t added their menu yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
