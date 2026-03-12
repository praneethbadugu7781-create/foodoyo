import Link from 'next/link';
import { Restaurant } from '@/lib/types';
import { getCategoryIcon } from '@/lib/utils';
import { Star, Clock, MapPin, Utensils } from 'lucide-react';

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link
      href={`/restaurant/${restaurant.slug}`}
      className="restaurant-card group block bg-white rounded-2xl overflow-hidden shadow-elevated glow-hover"
    >
      <div className="relative h-52 bg-gray-50 overflow-hidden img-zoom">
        {restaurant.cover_url ? (
          <img
            src={restaurant.cover_url}
            alt={restaurant.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <Utensils className="w-12 h-12 text-muted/20" />
          </div>
        )}
        {!restaurant.is_open && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white text-heading text-xs px-5 py-2 rounded-full font-semibold">Currently Closed</span>
          </div>
        )}
        {restaurant.is_veg && (
          <span className="absolute top-4 left-4 bg-green-accent text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider shadow-sm">Pure Veg</span>
        )}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
          <Star className="w-3.5 h-3.5 text-primary fill-primary" />
          <span className="text-xs font-bold text-heading">{restaurant.rating}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-bold text-heading text-lg group-hover:text-primary transition-colors duration-300 leading-tight">
          {restaurant.name}
        </h3>
        {restaurant.description && (
          <p className="text-sm text-body mt-2 line-clamp-2">{restaurant.description}</p>
        )}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border text-xs text-muted font-medium">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {restaurant.avg_delivery_time}</span>
          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> <span className="line-clamp-1">{restaurant.address || 'Nearby'}</span></span>
        </div>
      </div>
    </Link>
  );
}
