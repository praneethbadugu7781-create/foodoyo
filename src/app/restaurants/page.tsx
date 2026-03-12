'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Restaurant } from '@/lib/types';
import RestaurantCard from '@/components/RestaurantCard';
import { Utensils } from 'lucide-react';
import { Suspense } from 'react';

function RestaurantsContent() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true);
      const supabase = createClient();
      const { data } = await supabase.from('restaurants').select('*').order('rating', { ascending: false });
      setRestaurants(data || []);
      setLoading(false);
    };

    fetchRestaurants();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-heading">
            Our Restaurants
          </h1>
          <p className="text-body mt-2">Discover the best food near you</p>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-[360px] shimmer rounded-2xl" />
            ))}
          </div>
        ) : restaurants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-2xl shadow-elevated">
            <Utensils className="w-16 h-16 text-muted/20 mx-auto mb-5" />
            <h3 className="text-xl font-bold text-heading mb-2">No restaurants found</h3>
            <p className="text-body">Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RestaurantsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-[360px] shimmer rounded-2xl" />
            ))}
          </div>
        </div>
      }
    >
      <RestaurantsContent />
    </Suspense>
  );
}
