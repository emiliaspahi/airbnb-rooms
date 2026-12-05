import RoomCard from "@/components/RoomCard";
import HeroSlider from "@/components/HeroSlider";
import RoomCarousel from "@/components/RoomCarousel";
import HashScroll from "@/components/HashScroll";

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
      <HashScroll />
      <HeroSlider images={heroImages} />

      {/* Welcome section */}
      <section id="about" className="max-w-3xl mx-auto px-6 pt-16 pb-6">
        <div className="text-center mb-10">
          <p className="text-xs tracking-widest uppercase text-petrol/60 mb-3">
            A place to stay
          </p>
          <h2 className="font-serif text-2xl text-petrol mb-4">
            Welcome to our <em className="text-aegean">home</em>
          </h2>
          <p className="text-petrol/70 leading-relaxed max-w-xl mx-auto">
            17km from Lavrio Technological Cultural Park, Viva B&B offers
            accommodation with a garden, veranda, and room service — with free
            WiFi throughout.
          </p>
        </div>

        {/* Amenities — scannable instead of prose */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center mb-10">
          {[
            { label: "Free WiFi" },
            { label: "Air Conditioning" },
            { label: "Flat-screen TV" },
            { label: "Bike Rental" },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-sand rounded-lg py-4 px-2 text-xs uppercase tracking-wide text-petrol/70"
            >
              {item.label}
            </div>
          ))}
        </div>

        {/* Nearby — short list instead of one long sentence */}
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-widest text-petrol/50 mb-3">
            Nearby
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-petrol/70">
            <span>Orfeas Beach — 2.5km</span>
            <span>Temple of Poseidon — 22km</span>
            <span>Athens Airport — 24km</span>
          </div>
        </div>

        <div className="text-center">
          <a
            href="#rooms"
            className="inline-block border border-petrol text-petrol px-8 py-3 rounded-full text-sm tracking-wide hover:bg-petrol hover:text-cream transition-colors"
          >
            Browse our rooms
          </a>
        </div>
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
