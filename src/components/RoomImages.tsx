"use client";

import Image from "next/image";
import { Gallery, Item } from "react-photoswipe-gallery";

type RoomImagesProps = {
  images: string[];
  roomName?: string;
};

const RoomImages = ({ images, roomName = "Room" }: RoomImagesProps) => {
  return (
    <Gallery>
      <section className="bg-blue-50 p-4">
        <div className="container mx-auto">
          {images.length === 1 ? (
            <Item
              original={images[0]}
              thumbnail={images[0]}
              width={1000}
              height={600}
            >
              {({ ref, open }) => (
                <Image
                  src={images[0]}
                  ref={ref}
                  onClick={open}
                  alt={`${roomName} photo 1`}
                  className="object-cover h-[280px] md:h-[400px] w-full mx-auto rounded-xl cursor-pointer"
                  width={1800}
                  height={400}
                  priority
                />
              )}
            </Item>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {images.map((image, index) => (
                <div
                  key={index}
                  className={
                    images.length === 3 && index === 2
                      ? "md:col-span-2"
                      : "col-span-1"
                  }
                >
                  <Item
                    original={image}
                    thumbnail={image}
                    width={1000}
                    height={600}
                  >
                    {({ ref, open }) => (
                      <Image
                        src={image}
                        ref={ref}
                        onClick={open}
                        alt={`${roomName} photo ${index + 1}`}
                        className="object-cover h-[280px] md:h-[400px] w-full mx-auto rounded-xl cursor-pointer"
                        width={1800}
                        height={400}
                        priority={index === 0}
                      />
                    )}
                  </Item>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Gallery>
  );
};

export default RoomImages;
