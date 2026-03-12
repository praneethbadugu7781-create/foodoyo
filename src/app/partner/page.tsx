'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Store, User, Phone, MapPin, MessageSquare, CheckCircle } from 'lucide-react';

export default function PartnerPage() {
  const [form, setForm] = useState({
    restaurant_name: '',
    owner_name: '',
    phone: '',
    address: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.restaurant_name.trim() || !form.owner_name.trim() || !form.phone.trim() || !form.address.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    const supabase = createClient();
    const { error } = await supabase.from('partner_requests').insert({
      restaurant_name: form.restaurant_name.trim(),
      owner_name: form.owner_name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      message: form.message.trim() || null,
    });

    if (error) {
      console.error('Submit error:', error);
      alert('Failed to submit. Please try again.');
    } else {
      setSubmitted(true);
    }
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <CheckCircle className="w-20 h-20 text-green-accent mx-auto mb-6" />
        <h1 className="font-serif text-3xl font-bold text-heading mb-3">Request Submitted!</h1>
        <p className="text-body mb-8">
          Thank you for your interest! We&apos;ll review your request and get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <span className="text-5xl block mb-4">🤝</span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-heading mb-3">
          Partner with Foodoyo
        </h1>
        <p className="text-body max-w-lg mx-auto">
          List your restaurant on our platform and reach more customers.
          It&apos;s completely free to join!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Benefits */}
        <div>
          <h2 className="font-serif text-xl font-bold text-heading mb-6">Why join us?</h2>
          <div className="space-y-5">
            {[
              { icon: '📱', title: 'Get Orders on WhatsApp', desc: 'Receive customer orders directly on your WhatsApp number' },
              { icon: '💰', title: 'Zero Commission', desc: 'No commission fees. You keep 100% of your earnings' },
              { icon: '📊', title: 'Restaurant Dashboard', desc: 'Manage your menu, view orders, and track sales' },
              { icon: '🎯', title: 'Reach More Customers', desc: 'Get discovered by students, families, and PG residents' },
              { icon: '🚚', title: 'Your Own Delivery', desc: 'Use your own delivery staff. We handle the orders' },
            ].map((benefit, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-3xl shrink-0">{benefit.icon}</span>
                <div>
                  <h3 className="font-semibold text-heading">{benefit.title}</h3>
                  <p className="text-sm text-body">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div>
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-black/[0.06] shadow-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-heading mb-2">Register Your Restaurant</h2>

            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1">
                <Store className="w-3.5 h-3.5" /> Restaurant Name *
              </label>
              <input
                type="text"
                value={form.restaurant_name}
                onChange={(e) => setForm({ ...form, restaurant_name: e.target.value })}
                placeholder="e.g., Sri Sai Tiffins"
                className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all"
                required
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1">
                <User className="w-3.5 h-3.5" /> Owner Name *
              </label>
              <input
                type="text"
                value={form.owner_name}
                onChange={(e) => setForm({ ...form, owner_name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all"
                required
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1">
                <Phone className="w-3.5 h-3.5" /> Phone / WhatsApp *
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="e.g., 9876543210"
                className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all"
                required
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1">
                <MapPin className="w-3.5 h-3.5" /> Restaurant Address *
              </label>
              <textarea
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Full restaurant address"
                rows={2}
                className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all resize-none"
                required
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-body mb-1">
                <MessageSquare className="w-3.5 h-3.5" /> Additional Message (optional)
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your restaurant, cuisine type, etc."
                rows={3}
                className="w-full px-4 py-2.5 border border-black/[0.08] bg-gray-50 text-heading rounded-xl focus:outline-none focus:border-primary/50 placeholder:text-muted transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors disabled:opacity-50 text-sm"
            >
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
