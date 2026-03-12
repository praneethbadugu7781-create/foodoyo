'use client';

import { useEffect, useState, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Restaurant } from '@/lib/types';
import RestaurantCard from '@/components/RestaurantCard';
import { Utensils, Search, SlidersHorizontal } from 'lucide-react';
import { Suspense } from 'react';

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

function RestaurantsContent() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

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

  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    (r.description || '').toLowerCase().includes(search.toLowerCase()) ||
    r.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg relative overflow-hidden py-14 md:py-18">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #FC8A06 1px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Reveal>
            <h1 className="text-white text-3xl md:text-4xl font-extrabold mb-3">
              Our <span className="gradient-text">Restaurants</span>
            </h1>
            <p className="text-white/50 text-sm mb-8">Discover the best food near you</p>
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search restaurants, cuisines..."
                className="w-full h-13 pl-11 pr-4 rounded-xl text-sm text-heading focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-lg"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-[360px] shimmer rounded-2xl" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((restaurant, i) => (
                <div key={restaurant.id} className={`animate-slide-up stagger-${Math.min(i + 1, 6)}`}>
                  <RestaurantCard restaurant={restaurant} />
                </div>
              ))}
            </div>
          </Reveal>
        ) : (
          <Reveal>
            <div className="text-center py-24 bg-white rounded-3xl border border-gray-100">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Utensils className="w-8 h-8 text-primary/50" />
              </div>
              <h3 className="text-xl font-bold text-heading mb-2">No restaurants found</h3>
              <p className="text-body text-sm">{search ? 'Try a different search term' : 'Check back soon!'}</p>
            </div>
          </Reveal>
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
