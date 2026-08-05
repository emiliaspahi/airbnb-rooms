import Link from "next/link";
import Image from "next/image";

type Room = {
  _id: string;
  title: string;
  slug: string;
  pricePerNight: number;
  maxGuests: number;
  images: string[];
};

export default function RoomCard({ room }: { room: Room }) {
  return (
    <div>
      <Link
        href={`/rooms/${room.slug}`}
        className="group block relative h-72 bg-sand rounded-sm overflow-hidden hover:shadow-md transition-shadow"
      >
        {room.images.length > 0 ? (
          <Image
            src={room.images[0]}
            alt={room.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="h-full flex items-center justify-center text-petrol/40 text-sm">
            No photo yet
          </div>
        )}
      </Link>

      <div className="pt-5 text-center">
        <h3 className="font-serif text-xl text-petrol mb-2">{room.title}</h3>

        <p className="text-xs tracking-[0.15em] uppercase text-petrol/60 mb-4">
          {room.maxGuests} guests &nbsp;·&nbsp; €{room.pricePerNight} / night
        </p>

        <Link
          href={`/rooms/${room.slug}`}
          className="inline-block text-xs tracking-[0.15em] uppercase text-aegean border-b border-aegean pb-0.5 hover:text-petrol hover:border-petrol transition-colors"
        >
          View More
        </Link>
      </div>
    </div>
  );
}
