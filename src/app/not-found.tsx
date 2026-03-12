import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <span className="text-8xl block mb-6">🔍</span>
      <h1 className="text-4xl font-bold text-heading mb-3">Page Not Found</h1>
      <p className="text-body mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-block bg-primary text-white px-6 py-3 font-semibold rounded-full hover:bg-primary-dark transition-colors text-sm"
      >
        Go Home
      </Link>
    </div>
  );
}
