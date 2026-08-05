import RoomCard from "@/components/RoomCard";
import HeroSlider from "@/components/HeroSlider";
import RoomCarousel from "@/components/RoomCarousel";

async function getRooms() {
  const res = await fetch("http://localhost:3000/api/rooms", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch rooms");
  return res.json();
}

export default async function Home() {
  const rooms = await getRooms();
  const heroImages = rooms.flatMap((room: any) => room.images);

  return (
    <main className="flex-1 bg-cream">
      <HeroSlider images={heroImages} />

      {/* Welcome section */}
      <section
        id="about"
        className="max-w-2xl mx-auto px-6 pt-16 pb-6 text-center"
      >
        <p className="text-xs tracking-widest uppercase text-petrol/60 mb-3">
          A place to stay
        </p>
        <h2 className="font-serif text-2xl text-petrol mb-4">
          Welcome to our <em className="text-aegean">home</em>
        </h2>
        <p className="text-petrol/70 leading-relaxed mb-8">
          Nestled in Saronida, just steps from the Aegean Sea, our rooms offer a
          warm, quiet retreat away from the city. Whether you&apos;re here for
          the beach, the sunsets, or simply to relax, we&apos;d love to host
          you.
        </p>

        <a
          href="#rooms"
          className="inline-block border border-petrol text-petrol
        px-8 py-3 rounded-full text-sm tracking-wide hover:bg-petrol
        hover:text-cream transition-colors"
        >
          Browse our rooms
        </a>
      </section>

      {/* Rooms grid */}
      <section id="rooms" className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="font-serif text-2xl text-petrol text-center mb-10">
          Rooms
        </h2>
        {rooms.length <= 3 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {rooms.map((room: any) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>
        ) : (
          <RoomCarousel rooms={rooms} />
        )}
      </section>
    </main>
  );
}
