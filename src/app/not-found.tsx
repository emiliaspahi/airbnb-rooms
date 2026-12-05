import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-cream px-6">
      <div className="text-center max-w-md">
        <span className="block text-[10px] tracking-[0.25em] uppercase text-aegean/70 mb-2">
          Σαρωνίδα
        </span>
        <h1 className="font-serif text-6xl text-petrol mb-4">404</h1>
        <p className="text-petrol/70 mb-8">
          The page you're looking for doesn't exist. It may have been moved or
          removed.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 border border-petrol text-petrol text-xs uppercase tracking-[0.15em] hover:bg-petrol hover:text-cream transition-colors rounded-full"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
