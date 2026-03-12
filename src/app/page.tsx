'use client';

import Link from 'next/link';
import { ArrowRight, Search, MapPin, Star, Clock, ChevronRight, Utensils, Truck, ShieldCheck, Sparkles, Flame, TrendingUp } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Restaurant } from '@/lib/types';

function useReveal(variant: 'up' | 'left' | 'right' | 'scale' = 'up') {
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

function Reveal({ children, className = '', variant = 'up' }: { children: React.ReactNode; className?: string; variant?: 'up' | 'left' | 'right' | 'scale' }) {
  const ref = useReveal(variant);
  const cls = variant === 'left' ? 'reveal-left' : variant === 'right' ? 'reveal-right' : variant === 'scale' ? 'reveal-scale' : 'reveal';
  return <div ref={ref} className={`${cls} ${className}`}>{children}</div>;
}

// 3D tilt hook
function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
  }, []);
  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (el) el.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
  }, []);
  return { ref, handleMove, handleLeave };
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
          HERO – Split layout with 3D effects
         ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #FC8A06 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row min-h-[520px] lg:min-h-[580px]">
            {/* Left Content */}
            <div className="flex-1 flex items-center px-4 sm:px-6 lg:px-8 py-16 lg:py-0 relative z-10">
              <div className="w-full max-w-xl">
                <Reveal variant="left">
                  <div className="inline-flex items-center gap-2 bg-primary-soft px-4 py-2 rounded-full mb-5">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-primary text-xs font-semibold">Order food, takeaway & groceries</span>
                  </div>
                  <h1 className="text-heading text-[2.5rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight">
                    Feast Your Senses,
                    <br />
                    <span className="gradient-text">Fast and Fresh</span>
                  </h1>
                  <p className="text-body text-sm mt-5 max-w-md">
                    Discover the best restaurants near you. Enter your postcode and get fresh food delivered to your doorstep.
                  </p>

                  {/* Search Bar */}
                  <div className="mt-6 flex items-center gap-0 max-w-md">
                    <div className="flex-1 relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                      <input
                        type="text"
                        placeholder="e.g. EC4R 3TE"
                        className="w-full h-13 pl-11 pr-4 rounded-l-xl border-2 border-gray-200 border-r-0 text-sm text-heading focus:outline-none focus:border-primary transition-all duration-300"
                      />
                    </div>
                    <Link
                      href="/restaurants"
                      className="h-13 px-8 bg-primary hover:bg-primary-dark text-white font-semibold text-sm rounded-r-xl flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 shrink-0"
                    >
                      <Search className="w-4 h-4" />
                      Search
                    </Link>
                  </div>

                  {/* Trust badges */}
                  <div className="mt-8 flex items-center gap-6 text-xs text-muted">
                    <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-green-accent" /> Secure ordering</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> 30 min delivery</span>
                    <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-primary" /> 500+ restaurants</span>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Right Side – Orange bg with 3D floating cards */}
            <div className="relative lg:w-[50%] min-h-[360px] lg:min-h-0 bg-gradient-to-br from-primary via-primary to-primary-dark overflow-hidden">
              {/* Background food image */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"
                  alt="Delicious food"
                  className="w-full h-full object-cover opacity-20"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/40" />
              
              {/* Decorative circles */}
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 animate-float" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/5 animate-float-rotate" />

              {/* Floating Order Step Cards with 3D */}
              <div className="relative z-10 flex flex-col items-end justify-center h-full p-8 lg:p-12 gap-5">
                {[
                  { step: '1', title: 'We\'ve Received your order!', desc: 'Awaiting Restaurant acceptance', delay: '0s' },
                  { step: '2', title: 'Order Accepted! ✅', desc: 'Your order will be delivered shortly', delay: '0.15s' },
                  { step: '3', title: 'Your rider\'s nearby 🛵', desc: 'They\'re almost there – get ready!', delay: '0.3s' },
                ].map((card, i) => (
                  <div 
                    key={card.step} 
                    className="bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-premium max-w-[280px] w-full animate-slide-up hover-spring"
                    style={{ animationDelay: card.delay, animationFillMode: 'forwards', opacity: 0 }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-primary font-bold text-xs">{card.step}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-heading text-xs">{card.title}</p>
                          <p className="text-muted text-[11px] mt-0.5">{card.desc}</p>
                        </div>
                      </div>
                      <span className="text-primary font-bold text-[10px] uppercase shrink-0 ml-2">Now</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          EXCLUSIVE DEALS – 3D hover cards
         ══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Flame className="w-5 h-5 text-primary" />
                  <span className="text-primary text-xs font-bold uppercase tracking-wider">Exclusive Deals</span>
                </div>
                <h2 className="text-heading text-2xl md:text-3xl font-extrabold">
                  Up to -40% 🎊 Foodoyo Deals
                </h2>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {['Vegan', 'Sushi', 'Pizza & Fast food', 'Others'].map((tag, i) => (
                  <button
                    key={tag}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 hover-spring ${
                      i === 2
                        ? 'border-primary text-primary bg-primary-soft shadow-sm shadow-primary/10'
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
              {deals.map((deal, i) => (
                <Link
                  key={deal.name}
                  href="/restaurants"
                  className={`group relative rounded-2xl overflow-hidden h-[200px] md:h-[260px] tilt-card img-zoom animate-slide-up stagger-${i + 1}`}
                >
                  <img
                    src={deal.img}
                    alt={deal.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <span className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg pulse-glow">
                    {deal.discount}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-bold text-sm">{deal.name}</p>
                    <div className="flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white/80 text-xs">Order now</span>
                      <ArrowRight className="w-3 h-3 text-white/80" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FOOD CATEGORIES – 3D animated cards
         ══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20 bg-gray-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="text-center mb-10">
              <span className="text-primary text-xs font-bold uppercase tracking-wider">Browse Categories</span>
              <h2 className="text-heading text-2xl md:text-3xl font-extrabold mt-2">
                Foodoyo Top Categories
              </h2>
            </div>
          </Reveal>

          <Reveal variant="scale">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((cat, i) => (
                <Link
                  key={cat.name}
                  href="/restaurants"
                  className={`group relative bg-gradient-to-br from-primary to-primary-dark rounded-2xl overflow-hidden h-[110px] flex flex-col justify-end p-4 tilt-card animate-slide-up stagger-${Math.min(i + 1, 6)}`}
                >
                  <span className="absolute top-3 right-3 text-4xl opacity-80 group-hover:scale-125 transition-transform duration-500">{cat.icon}</span>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <p className="text-white font-semibold text-xs leading-tight relative z-10">{cat.name}</p>
                  <p className="text-white/50 text-[10px] mt-0.5 relative z-10">{cat.count} Restaurants</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          POPULAR RESTAURANTS – 3D animated cards
         ══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center justify-between mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span className="text-primary text-xs font-bold uppercase tracking-wider">Most Popular</span>
                </div>
                <h2 className="text-heading text-2xl md:text-3xl font-extrabold">
                  Popular Restaurants
                </h2>
              </div>
              {restaurants.length > 0 && (
                <Link href="/restaurants" className="hidden sm:flex items-center gap-1 text-primary text-sm font-semibold hover:gap-2 transition-all duration-300">
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </Reveal>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-2xl h-[180px] shimmer" />
              ))}
            </div>
          ) : restaurants.length > 0 ? (
            <Reveal variant="scale">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {restaurants.slice(0, 6).map((r, i) => (
                  <Link
                    key={r.id}
                    href={`/restaurant/${r.slug}`}
                    className={`group block rounded-2xl overflow-hidden bg-white border border-gray-100 card-3d glow-hover animate-slide-up stagger-${Math.min(i + 1, 6)}`}
                  >
                    <div className="relative h-[120px] bg-gray-50 flex items-center justify-center overflow-hidden img-zoom">
                      {r.cover_url ? (
                        <img
                          src={r.cover_url}
                          alt={r.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                          <Utensils className="w-8 h-8 text-primary/30" />
                        </div>
                      )}
                      {!r.is_open && (
                        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center">
                          <span className="bg-white text-heading text-[10px] px-3 py-1 rounded-full font-semibold">Closed</span>
                        </div>
                      )}
                      {r.rating && (
                        <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/95 backdrop-blur-sm rounded-lg px-2 py-1 shadow-sm">
                          <Star className="w-3 h-3 text-primary fill-primary" />
                          <span className="text-[10px] font-bold text-heading">{r.rating}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-3 text-center">
                      <p className="text-heading font-bold text-xs group-hover:text-primary transition-colors duration-300 line-clamp-1">
                        {r.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </Reveal>
          ) : (
            <Reveal variant="scale">
              <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Utensils className="w-8 h-8 text-primary/50" />
                </div>
                <h3 className="text-heading font-bold text-lg mb-1">No restaurants yet</h3>
                <p className="text-body text-sm">Restaurants will appear here once added.</p>
              </div>
            </Reveal>
          )}

          {restaurants.length > 0 && (
            <div className="text-center mt-10 sm:hidden">
              <Link href="/restaurants" className="btn-primary px-8 py-3 text-sm pulse-glow">
                View All Restaurants
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          HOW IT WORKS – Animated 3 Steps
         ══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="text-center mb-14">
              <span className="text-primary text-xs font-bold uppercase tracking-wider">Simple & Easy</span>
              <h2 className="text-heading text-2xl md:text-3xl font-extrabold mt-2">
                How does it work
              </h2>
              <p className="text-body text-sm mt-3 max-w-lg mx-auto">
                Order your favourite food in just 3 simple steps
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: MapPin, title: 'Choose your location', desc: 'Enter your delivery address or allow location access', color: 'from-orange-400 to-primary' },
              { icon: Utensils, title: 'Pick your meal', desc: 'Browse menus from top restaurants near you', color: 'from-primary to-primary-dark' },
              { icon: Truck, title: 'Get it delivered', desc: 'Your food is prepared & delivered to your door', color: 'from-primary-dark to-orange-600' },
            ].map((step, i) => (
              <Reveal key={step.title} variant={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}>
                <div className="text-center group">
                  <div className={`w-18 h-18 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 shadow-lg shadow-primary/20 group-hover:scale-110 group-hover:shadow-primary/30 transition-all duration-500`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-primary font-bold text-5xl opacity-10 mb-2">0{i + 1}</div>
                  <h3 className="text-heading font-bold text-base mb-2 -mt-6">{step.title}</h3>
                  <p className="text-body text-sm leading-relaxed max-w-[260px] mx-auto">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATS BANNER
         ══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-16 bg-gradient-to-r from-dark-bg via-dark-card to-dark-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #FC8A06 1px, transparent 0)', backgroundSize: '60px 60px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal variant="scale">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: '500+', label: 'Restaurants' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '30 min', label: 'Avg. Delivery' },
                { value: '4.8★', label: 'App Rating' },
              ].map((stat) => (
                <div key={stat.label} className="group">
                  <div className="text-3xl md:text-4xl font-extrabold text-primary mb-1 group-hover:scale-110 transition-transform duration-300">{stat.value}</div>
                  <div className="text-white/50 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BOTTOM CTA
         ══════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Reveal variant="scale">
            <h2 className="text-heading text-3xl md:text-4xl font-extrabold leading-tight">
              Ready to order your
              <br />
              <span className="gradient-text">favourite food?</span>
            </h2>
            <p className="text-body text-sm mt-5 max-w-md mx-auto">
              Join thousands of happy customers ordering fresh food every day.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/restaurants" className="btn-primary px-10 py-3.5 text-sm pulse-glow">
                Order Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/restaurants" className="btn-outline px-10 py-3.5 text-sm">
                Browse Menu
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
