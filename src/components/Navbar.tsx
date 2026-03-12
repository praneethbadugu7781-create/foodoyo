'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, X, User, MapPin, Tag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { totalItems } = useCart();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Browse Menu', href: '/restaurants' },
    { label: 'Special Offers', href: '/restaurants' },
    { label: 'Restaurants', href: '/restaurants' },
    { label: 'Track Order', href: '/cart' },
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Top Promo Bar */}
      <div className="bg-dark-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10 text-xs">
          <div className="flex items-center gap-2">
            <Tag className="w-3 h-3 text-primary" />
            <span className="text-white/70">Get 5% Off your first order,</span>
            <span className="text-primary font-semibold cursor-pointer hover:underline">Promo: ORDER5</span>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-white/70">
              <MapPin className="w-3 h-3" />
              <span>Kanchikacherla, AP</span>
            </div>
            <Link href="/cart" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
              <ShoppingCart className="w-3.5 h-3.5" />
              <span className="font-medium">{totalItems} Items</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[70px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-heading font-bold text-xl tracking-tight">
                Foodoyo
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                const isHome = link.href === '/' && pathname === '/';
                const active = isHome || isActive;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                      active
                        ? 'bg-primary text-white'
                        : 'text-heading hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Right Side */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/cart" className="relative p-2 text-heading hover:text-primary transition-colors">
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>
              {user ? (
                <Link href="/profile" className="btn-dark text-[13px] px-6 py-2.5">
                  <User className="w-4 h-4" />
                  Profile
                </Link>
              ) : (
                <Link href="/login" className="btn-dark text-[13px] px-6 py-2.5">
                  <User className="w-4 h-4" />
                  Login/Signup
                </Link>
              )}
            </div>

            {/* Mobile */}
            <div className="flex lg:hidden items-center gap-3">
              <Link href="/cart" className="relative p-1 text-heading">
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button onClick={() => setMobileOpen(!mobileOpen)} className="p-1 text-heading">
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileOpen && (
            <div className="lg:hidden pb-5 pt-2 border-t border-gray-100 space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? 'bg-primary/10 text-primary' : 'text-heading hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-gray-100 mt-2">
                {user ? (
                  <Link href="/profile" onClick={() => setMobileOpen(false)} className="block py-2.5 px-4 rounded-lg text-sm font-medium text-heading hover:bg-gray-50">
                    Profile
                  </Link>
                ) : (
                  <Link href="/login" onClick={() => setMobileOpen(false)} className="block py-2.5 px-4 rounded-lg text-sm font-medium text-primary">
                    Login/Signup
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
