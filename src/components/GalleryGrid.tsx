"use client";

import Image from "next/image";
import { Gallery, Item } from "react-photoswipe-gallery";

type GalleryGridProps = {
  images: string[];
};

export default function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <Gallery
      options={{
        padding: { top: 40, bottom: 40, left: 100, right: 100 },
      }}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mx-auto">
        {images.map((src, index) => (
          <Item
            key={index}
            original={src}
            thumbnail={src}
            width={1600}
            height={1067}
          >
            {({ ref, open }) => (
              <div className="relative aspect-square">
                <Image
                  src={src}
                  ref={ref}
                  onClick={open}
                  alt="Villa B&B"
                  fill
                  className="object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                />
              </div>
            )}
          </Item>
        ))}
      </div>
    </Gallery>
  );
}
