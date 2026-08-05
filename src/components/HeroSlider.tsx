"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function HeroSlider({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  function goPrev() {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  }

  function goNext() {
    setCurrent((prev) => (prev + 1) % images.length);
  }

  return (
    <div className="relative h-[70vh] overflow-hidden">
      {images.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt="Vaggos Rooms"
            fill
            sizes="100vw"
            className="object-cover"
            priority
            loading="eager"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <p className="text-xs tracking-widest uppercase text-cream/90 mb-3">
          Saronida, Greece
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-cream">
          Welcome to <em>Vaggos Rooms</em>
        </h1>
      </div>

      <button
        onClick={goPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-cream text-3xl px-2 hover:opacity-70"
        aria-label="Previous photo"
      >
        ‹
      </button>
      <button
        onClick={goNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-cream text-3xl px-2 hover:opacity-70"
        aria-label="Next photo"
      >
        ›
      </button>
    </div>
  );
}
