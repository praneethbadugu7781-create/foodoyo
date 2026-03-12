'use client';

import Link from 'next/link';
import { ArrowRight, Search, MapPin, Star, Clock, ChevronRight, Utensils, Truck, ShieldCheck, Smartphone } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Restaurant } from '@/lib/types';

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

export default function HomePage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from('restaurants')
        .select('*')
        .order('rating', { ascending: false });
      setRestaurants(data || []);
      setLoading(false);
    };
    load();
  }, []);

  const categories = [
    { name: 'Burgers & Fast Food', icon: '🍔', count: 21 },
    { name: 'Salads', icon: '🥗', count: 32 },
    { name: 'Pasta & Cakes', icon: '🍰', count: 4 },
    { name: 'Pizza', icon: '🍕', count: 32 },
    { name: 'Breakfast', icon: '🥞', count: 4 },
    { name: 'Soups', icon: '🥘', count: 32 },
  ];

  const deals = [
    { name: 'Restaurant Day', discount: '-40%', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
    { name: 'Cuisines Special', discount: '-20%', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80' },
    { name: 'Weekend Offer', discount: '-17%', img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80' },
    { name: 'Chef\'s Pick', discount: '-25%', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80' },
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* ══════════════════════════════════════════════════════
          HERO – Split layout (white left, orange right)
         ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row min-h-[520px] lg:min-h-[560px]">
            {/* Left Content */}
            <div className="flex-1 flex items-center px-4 sm:px-6 lg:px-8 py-16 lg:py-0">
              <div className="w-full max-w-xl">
                <Reveal>
                  <p className="text-body text-sm md:text-base mb-3">
                    Order Restaurant food, takeaway and groceries.
                  </p>
                  <h1 className="text-heading text-[2.5rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight">
                    Feast Your Senses,
                    <br />
                    <span className="text-primary">Fast and Fresh</span>
                  </h1>
                  <p className="text-muted text-sm mt-5">
                    Enter a postcode to see what we deliver
                  </p>

                  {/* Search Bar */}
                  <div className="mt-4 flex items-center gap-0 max-w-md">
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        placeholder="e.g. EC4R 3TE"
                        className="w-full h-12 pl-4 pr-4 rounded-l-lg border border-gray-200 border-r-0 text-sm text-heading focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <Link
                      href="/restaurants"
                      className="h-12 px-8 bg-primary hover:bg-primary-dark text-white font-semibold text-sm rounded-r-lg flex items-center gap-2 transition-colors shrink-0"
                    >
                      <Search className="w-4 h-4" />
                      Search
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Right Side – Orange bg with image & order cards */}
            <div className="relative lg:w-[50%] min-h-[360px] lg:min-h-0 bg-primary overflow-hidden">
              {/* Woman with food image */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"
                  alt="Delicious food"
                  className="w-full h-full object-cover opacity-30"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/60" />

              {/* Floating Order Step Cards */}
              <div className="relative z-10 flex flex-col items-end justify-center h-full p-8 lg:p-12 gap-4">
                {[
                  { step: '1', title: 'We\'ve Received your order!', desc: 'Awaiting Restaurant acceptance' },
                  { step: '2', title: 'Order Accepted! ✅', desc: 'Your order will be delivered shortly' },
                  { step: '3', title: 'Your rider\'s nearby 🛵', desc: 'They\'re almost there – get ready!' },
                ].map((card) => (
                  <div key={card.step} className="bg-white rounded-xl px-5 py-4 shadow-elevated max-w-[280px] w-full">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-heading text-sm">Orders</p>
                        <p className="font-semibold text-heading text-xs mt-0.5">{card.title}</p>
                        <p className="text-muted text-[11px] mt-0.5">{card.desc}</p>
                      </div>
                      <span className="text-primary font-bold text-[10px] uppercase shrink-0 ml-2">Now</span>
                    </div>
                  </div>
                ))}
                {/* Step Numbers */}
                <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-16">
                  {['1', '2', '3'].map((n) => (
                    <span key={n} className="text-white/20 text-6xl font-black">{n}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          EXCLUSIVE DEALS – Discount cards like Order.uk
         ══════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <h2 className="text-heading text-xl md:text-2xl font-bold">
                Up to -40% 🎊 Foodoyo exclusive deals
              </h2>
              <div className="flex items-center gap-2 flex-wrap">
                {['Vegan', 'Sushi', 'Pizza & Fast food', 'Others'].map((tag, i) => (
                  <button
                    key={tag}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      i === 2
                        ? 'border-primary text-primary bg-primary-soft'
                        : 'border-gray-200 text-body hover:border-primary hover:text-primary'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {deals.map((deal) => (
                <Link
                  key={deal.name}
                  href="/restaurants"
                  className="group relative rounded-2xl overflow-hidden h-[200px] md:h-[240px] card-hover"
                >
                  <img
                    src={deal.img}
                    alt={deal.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <span className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {deal.discount}
                  </span>
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-semibold text-sm">{deal.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FOOD CATEGORIES – Horizontal colored cards
         ══════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-heading text-xl md:text-2xl font-bold mb-8">
              Order.uk Top Categories
            </h2>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href="/restaurants"
                  className="group relative bg-primary rounded-xl overflow-hidden h-[100px] flex flex-col justify-end p-4 card-hover"
                >
                  <span className="absolute top-3 right-3 text-3xl opacity-80">{cat.icon}</span>
                  <p className="text-white font-semibold text-xs leading-tight">{cat.name}</p>
                  <p className="text-white/60 text-[10px] mt-0.5">{cat.count} Restaurants</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          POPULAR RESTAURANTS – Brand-style logo cards
         ══════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-heading text-xl md:text-2xl font-bold mb-8">
              Popular Restaurants
            </h2>
          </Reveal>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-xl h-[160px] shimmer" />
              ))}
            </div>
          ) : restaurants.length > 0 ? (
            <Reveal>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {restaurants.slice(0, 6).map((r) => (
                  <Link
                    key={r.id}
                    href={`/restaurant/${r.slug}`}
                    className="group block rounded-xl overflow-hidden bg-white border border-gray-100 card-hover"
                  >
                    <div className="relative h-[110px] bg-gray-50 flex items-center justify-center overflow-hidden">
                      {r.cover_url ? (
                        <img
                          src={r.cover_url}
                          alt={r.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                          <Utensils className="w-8 h-8 text-primary/30" />
                        </div>
                      )}
                      {!r.is_open && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <span className="bg-white text-heading text-[10px] px-3 py-1 rounded-full font-semibold">Closed</span>
                        </div>
                      )}
                      {r.rating && (
                        <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/90 rounded px-1.5 py-0.5">
                          <Star className="w-3 h-3 text-primary fill-primary" />
                          <span className="text-[10px] font-bold text-heading">{r.rating}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-3 text-center">
                      <p className="text-primary font-semibold text-xs group-hover:text-primary-dark transition-colors line-clamp-1">
                        {r.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </Reveal>
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-2xl">
              <Utensils className="w-10 h-10 text-muted/30 mx-auto mb-3" />
              <h3 className="text-heading font-bold mb-1">No restaurants yet</h3>
              <p className="text-body text-sm">Restaurants will appear here once added.</p>
            </div>
          )}

          {restaurants.length > 0 && (
            <div className="text-center mt-8">
              <Link href="/restaurants" className="btn-primary px-8 py-3 text-sm">
                View All Restaurants
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CTA BANNER – "Ordering is more Personalised & Instant"
         ══════════════════════════════════════════════════════ */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row items-center overflow-hidden rounded-2xl mx-4 sm:mx-6 lg:mx-8 bg-white shadow-elevated">
              {/* Left Image */}
              <div className="md:w-[45%] h-[280px] md:h-[340px] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
                  alt="Happy customers"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Right Content */}
              <div className="flex-1 px-8 md:px-12 py-10 md:py-0 text-center md:text-left">
                <h2 className="text-heading text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight">
                  <span className="text-heading">Foodoyo</span> ordering is more
                  <br />
                  <span className="text-primary">Personalised</span> & Instant
                </h2>
                <p className="text-body text-sm mt-4 max-w-md">
                  Download the Foodoyo app for faster ordering
                </p>
                <div className="mt-6 flex items-center gap-3 justify-center md:justify-start">
                  <div className="bg-dark-bg text-white px-5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-[#1a1f3a] transition-colors">
                    <Smartphone className="w-5 h-5" />
                    <div className="text-left">
                      <p className="text-[9px] text-white/60 leading-none">Download on the</p>
                      <p className="text-xs font-semibold leading-tight">App Store</p>
                    </div>
                  </div>
                  <div className="bg-dark-bg text-white px-5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-[#1a1f3a] transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    <div className="text-left">
                      <p className="text-[9px] text-white/60 leading-none">GET IT ON</p>
                      <p className="text-xs font-semibold leading-tight">Google Play</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          HOW IT WORKS – 3 Steps
         ══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-heading text-xl md:text-2xl font-bold">
                How does it work
              </h2>
              <p className="text-body text-sm mt-2 max-w-lg mx-auto">
                Order your favourite food in a few simple steps
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { icon: MapPin, title: 'Choose your location', desc: 'Enter your delivery address or allow location access' },
                { icon: Utensils, title: 'Pick your meal', desc: 'Browse menus from top restaurants near you' },
                { icon: Truck, title: 'Get it delivered', desc: 'Your food is prepared and delivered to your door' },
              ].map((step, i) => (
                <div key={step.title} className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-heading font-bold text-base mb-2">{step.title}</h3>
                  <p className="text-body text-sm leading-relaxed max-w-[260px] mx-auto">{step.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BOTTOM CTA
         ══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-heading text-2xl md:text-3xl font-bold leading-tight">
              Ready to order your
              <br />
              <span className="text-primary">favourite food?</span>
            </h2>
            <p className="text-body text-sm mt-4 max-w-md mx-auto">
              Join thousands of happy customers ordering fresh food every day.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/restaurants" className="btn-primary px-8 py-3">
                Order Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/restaurants" className="btn-outline px-8 py-3">
                Browse Menu
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
