import { FaTimes, FaCheck, FaUser, FaMoon } from "react-icons/fa";

type Room = {
  title: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  amenities: string[];
  available: boolean;
};

const RoomDetails = ({ room }: { room: Room }) => {
  return (
    <main className="space-y-6">
      {/* Title + Availability */}
      <div>
        <h1 className="font-alegreya text-4xl font-bold text-[#1a2e4a] mb-2">
          {room.title}
        </h1>
      </div>

      {/* Rates */}
      <div className="border border-[#d6cfc4] rounded-xl p-6 bg-white shadow-sm">
        <h2 className="text-xs uppercase tracking-widest text-[#8a7968] font-semibold mb-5">
          Rates & Availability
        </h2>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 flex items-center gap-4 bg-[#f7f4f0] rounded-lg px-5 py-4">
            <FaMoon className="text-[#1a2e4a] text-xl" />
            <div>
              <p className="text-xs text-[#8a7968] uppercase tracking-wider">
                Per Night
              </p>
              {room.pricePerNight ? (
                <p className="text-2xl font-bold text-[#1a2e4a]">
                  €{room.pricePerNight.toLocaleString()}
                </p>
              ) : (
                <FaTimes className="text-red-500 text-xl" />
              )}
            </div>
          </div>

          <div className="flex-1 flex items-center gap-4 bg-[#f7f4f0] rounded-lg px-5 py-4">
            <FaUser className="text-[#1a2e4a] text-xl" />
            <div>
              <p className="text-xs text-[#8a7968] uppercase tracking-wider">
                Max Guests
              </p>
              <p className="text-2xl font-bold text-[#1a2e4a]">
                {room.maxGuests}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="border border-[#d6cfc4] rounded-xl p-6 bg-white shadow-sm">
        <h2 className="text-xs uppercase tracking-widest text-[#8a7968] font-semibold mb-4">
          Description
        </h2>
        <p className="text-[#4a4a4a] leading-relaxed">{room.description}</p>
      </div>

      {/* Amenities */}
      <div className="border border-[#d6cfc4] rounded-xl p-6 bg-white shadow-sm">
        <h2 className="text-xs uppercase tracking-widest text-[#8a7968] font-semibold mb-5">
          Amenities
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {room.amenities.map((amenity: string, index: number) => (
            <li key={index} className="flex items-center gap-2 text-[#1a2e4a]">
              <FaCheck className="text-[#8a7968] shrink-0" />
              <span>{amenity}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default RoomDetails;
