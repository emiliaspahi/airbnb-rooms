import connectDB from "@/lib/db";
import Room from "@/models/Room";
import GalleryImage from "@/models/GalleryImage";
import GalleryGrid from "@/components/GalleryGrid";

async function getImages() {
  await connectDB();
  const rooms = await Room.find({}).lean();
  const roomImages = rooms.flatMap((room) => room.images ?? []);

  const extraImages = await GalleryImage.find({})
    .sort({ order: 1, createdAt: -1 })
    .select("imageUrl -_id")
    .lean();

  const independentImages = extraImages.map((image) => image.imageUrl);

  // Συνδυάζουμε τις δύο πηγές
  return [...roomImages, ...independentImages];
}

export default async function GalleryPage() {
  const images = await getImages();

  return (
    <main className="flex-1 bg-cream px-6 py-25">
      <h1 className="font-serif text-3xl text-petrol text-center mb-10">
        Gallery
      </h1>
      <GalleryGrid images={images} />
    </main>
  );
}
