import connectDB from "@/lib/db";
import Room from "@/models/Room";
import { notFound } from "next/navigation";
import RoomHeaderImage from "@/components/RoomHeaderImage";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import RoomDetails from "@/components/RoomDetails";
import RoomImages from "@/components/RoomImages";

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

  return (
    <>
      <RoomHeaderImage image={room.images[0]} />
      <section>
        <div className="container m-auto py-6 px-6">
          <Link
            href="/"
            className="flex w-fit items-center gap-2 relative py-1 hover:text-aegean transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-aegean after:transition-all after:duration-300 hover:after:w-full"
          >
            <FaArrowLeft />
            Back to Home
          </Link>
        </div>
      </section>
      <section className="bg-blue-50">
        <div className="container m-auto py-10 px-6">
          <div className="grid grid-cols-1 md:grid-cols-70/30 w-full gap-6">
            <RoomDetails room={room} />
          </div>
        </div>
      </section>
      <RoomImages images={room.images} />
    </>
  );
}
