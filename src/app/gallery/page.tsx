import connectDB from "@/lib/db";
import Room from "@/models/Room";
import Image from "next/image";

async function getImages() {
  await connectDB();
  const rooms = await Room.find({}).lean();
  const images = rooms.flatMap((room) => room.images);
  return images;
}

export default async function GalleryPage() {
  const images = await getImages();

  return (
    <main className="flex-1 bg-cream px-6 py-25">
      <h1 className="font-serif text-3xl text-petrol text-center mb-10">
        Gallery
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mx-auto">
        {images.map((src: string, index: number) => (
          <div key={index} className="relative aspect-square">
            <Image
              src={src}
              alt="Vaggos Rooms"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
