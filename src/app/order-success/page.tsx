'use client';

import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { Suspense } from 'react';

function OrderSuccessContent() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <CheckCircle className="w-20 h-20 text-green-accent mx-auto mb-6" />
      <h1 className="font-serif text-3xl font-bold text-heading mb-3">Order Placed!</h1>
      <p className="text-body mb-2">
        Your order has been sent to the restaurant successfully.
      </p>
        <p className="text-muted text-sm mb-8">
        The restaurant will prepare your food and deliver it to your address.
        Payment is Cash on Delivery.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/profile"
          className="px-6 py-3 border border-black/[0.1] text-heading font-semibold rounded-full hover:border-primary hover:text-primary transition-colors text-sm"
        >
          View My Orders
        </Link>
        <Link
          href="/restaurants"
          className="px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors text-sm"
        >
          Order More Food
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-cream-faint">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
