import connectDB from "@/lib/db";
import Room from "@/models/Room";
import { notFound } from "next/navigation";
import Image from "next/image";

async function getRoom(slug: string) {
  await connectDB();
  const room = await Room.findOne({ slug }).lean();
  return room;
}

export default async function RoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = await getRoom(slug);

  if (!room) {
    notFound();
  }

  const otherImages = room.images.slice(1);

  return (
    <main className="flex-1 bg-cream mx-auto px-6 py-14">
      <div className="relative h-[60vh] bg-sand rounded-xl overflow-hidden mb-4">
        {room.images.length > 0 ? (
          <Image
            src={room.images[0]}
            alt={room.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
        ) : (
          <div className="h-full flex items-center justify-center text-petrol/40">
            No photo yet
          </div>
        )}
      </div>

      {otherImages.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {otherImages.map((src: string, index: number) => (
            <div
              key={index}
              className="relative h-40 rounded-lg overflow-hidden"
            >
              <Image
                src={src}
                alt={room.title}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-3xl text-petrol mb-2">{room.title}</h1>
        <p className="text-petrol/70 mb-6">{room.maxGuests} guests</p>

        <p className="text-petrol/80 leading-relaxed mb-6">
          {room.description}
        </p>

        {room.amenities?.length > 0 && (
          <div className="mb-6">
            <h2 className="font-serif text-lg text-petrol mb-2">Amenities</h2>
            <ul className="flex flex-wrap gap-2">
              {room.amenities.map((item: string) => (
                <li
                  key={item}
                  className="text-sm bg-sand text-petrol px-3 py-1 rounded-full"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-xl font-medium text-petrol">
          €{room.pricePerNight}{" "}
          <span className="text-sm font-normal text-petrol/70">/ night</span>
        </p>
      </div>
    </main>
  );
}
