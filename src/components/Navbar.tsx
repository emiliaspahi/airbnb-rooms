"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="fixed top-0 inset-x-0 z-20 bg-cream/85">
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="group leading-none">
          <span className="block text-[10px] tracking-[0.25em] uppercase text-aegean/70">
            Σαρωνίδα
          </span>
          <span className="font-serif text-xl text-petrol tracking-wide">
            Vaggos Rooms
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.15em] text-petrol/70">
          <Link
            href="/"
            className="relative py-1 hover:text-aegean transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-aegean after:transition-all after:duration-300 hover:after:w-full"
          >
            Home
          </Link>
          <Link
            href="/#about"
            className="relative py-1 hover:text-aegean transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-aegean after:transition-all after:duration-300 hover:after:w-full"
          >
            About
          </Link>
          <Link
            href="/gallery"
            className="relative py-1 hover:text-aegean transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-aegean after:transition-all after:duration-300 hover:after:w-full"
          >
            Gallery
          </Link>
          <Link
            href="/#rooms"
            className="relative py-1 hover:text-aegean transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-aegean after:transition-all after:duration-300 hover:after:w-full"
          >
            Rooms
          </Link>
          <Link
            href="/contact"
            className="relative py-1 hover:text-aegean transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-aegean after:transition-all after:duration-300 hover:after:w-full"
          >
            Contact
          </Link>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-petrol"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-cream shadow-lg ${
          isOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        {/* Overlay */}
        <div
          onClick={closeMenu}
          className={`md:hidden fixed inset-0 bg-petrol/50 backdrop-blur-[2px] transition-opacity duration-300 ${
            isOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        />

        {/* Drawer */}
        <div
          className={`md:hidden fixed top-0 right-0 h-full w-72 bg-cream shadow-xl transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between px-6 py-5 border-b border-sand">
              <span className="text-[10px] tracking-[0.25em] uppercase text-aegean/70">
                Menu
              </span>
              <button
                onClick={closeMenu}
                aria-label="Close menu"
                className="text-petrol"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col px-6 pt-6 gap-1">
              <Link
                href="/"
                onClick={closeMenu}
                style={{ transitionDelay: isOpen ? "0ms" : "0ms" }}
                className={`px-6 py-4 border-b border-sand text-petrol hover:bg-sand/40 transition-all duration-300 ${
                  isOpen
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-4"
                }`}
              >
                Home
              </Link>
              <Link
                href="/#about"
                onClick={closeMenu}
                style={{ transitionDelay: isOpen ? "0ms" : "0ms" }}
                className={`px-6 py-4 border-b border-sand text-petrol hover:bg-sand/40 transition-all duration-300 ${
                  isOpen
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-4"
                }`}
              >
                About
              </Link>
              <Link
                href="/gallery"
                onClick={closeMenu}
                style={{ transitionDelay: isOpen ? "0ms" : "0ms" }}
                className={`px-6 py-4 border-b border-sand text-petrol hover:bg-sand/40 transition-all duration-300 ${
                  isOpen
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-4"
                }`}
              >
                Gallery
              </Link>
              <Link
                href="/#rooms"
                onClick={closeMenu}
                style={{ transitionDelay: isOpen ? "0ms" : "0ms" }}
                className={`px-6 py-4 border-b border-sand text-petrol hover:bg-sand/40 transition-all duration-300 ${
                  isOpen
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-4"
                }`}
              >
                Rooms
              </Link>
              <Link
                href="/contact"
                onClick={closeMenu}
                style={{ transitionDelay: isOpen ? "0ms" : "0ms" }}
                className={`px-6 py-4 border-b border-sand text-petrol hover:bg-sand/40 transition-all duration-300 ${
                  isOpen
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-4"
                }`}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
