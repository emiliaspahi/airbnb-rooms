export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-cream">
      <div className="flex flex-col items-center gap-4">
        <span className="block text-[10px] tracking-[0.25em] uppercase text-aegean/70">
          Loading
        </span>
        <div className="h-8 w-8 border-2 border-sand border-t-aegean rounded-full animate-spin" />
      </div>
    </main>
  );
}
