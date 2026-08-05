export default function Footer() {
  return (
    <footer className="border-t border-sand bg-sand /40 mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-8 text-center text-sm text-petrol/70">
        <p className="font-serif text-abse text-petrol mb-2">Vaggos Rooms</p>
        <p>Saronida. Greece</p>
        <p className="mt-3 text-xs text-petrol/50">
          © {new Date().getFullYear()} Vaggos Rooms. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
