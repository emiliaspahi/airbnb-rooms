"use client";

import { useState, useEffect } from "react";
import RoomCard from "./RoomCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function RoomCarousel({ rooms }: { rooms: any[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const maxIndex = Math.max(rooms.length - itemsPerView, 0);

  useEffect(() => {
    function updateItemsPerView() {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    }

    updateItemsPerView(); // τρέξε μία φορά αμέσως, μόλις φορτώσει
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  function goPrev() {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }

  function goNext() {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  }

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
          }}
        >
          {rooms.map((room) => (
            <div
              key={room._id}
              className="flex-shrink-0 px-3"
              style={{ width: `${100 / itemsPerView}%` }}
            >
              <RoomCard room={room} />
            </div>
          ))}
        </div>

        <button
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="absolute left-0 top-1/3 -translate-y-1/2 -translate-x-1/2 z-10 w-10 h-10 rounded-full bg-cream shadow-md flex items-center justify-center text-petrol hover:bg-sand transition-colors disabled:opacity-30 disabled:pointer-events-none"
          aria-label="Previous rooms"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={goNext}
          disabled={currentIndex === maxIndex}
          className="absolute right-0 top-1/3 -translate-y-1/2 translate-x-1/2 z-10 w-10 h-10 rounded-full bg-cream shadow-md flex items-center justify-center text-petrol hover:bg-sand transition-colors disabled:opacity-30 disabled:pointer-events-none"
          aria-label="Next rooms"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
