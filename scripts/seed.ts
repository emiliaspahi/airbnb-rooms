import mongoose from "mongoose";
import dotenv from "dotenv";
import rooms from "../src/data/rooms.json";

dotenv.config({ path: ".env" }); // άλλαξε σε ".env.local" αν έτσι λέγεται το δικό σου

const RoomSchema = new mongoose.Schema(
  {
    title: String,
    slug: String,
    description: String,
    images: [String],
    pricePerNight: Number,
    maxGuests: Number,
    amenities: [String],
    available: Boolean,
  },
  { timestamps: true }
);

async function seed() {
  const uri = process.env.MONGODB_URI as string;
  if (!uri) throw new Error("MONGODB_URI not found in .env");

  await mongoose.connect(uri);
  const Room = mongoose.model("Room", RoomSchema);

  await Room.deleteMany({});
  console.log("Cleared existing rooms");

  await Room.insertMany(rooms);
  console.log(`Inserted ${rooms.length} rooms`);

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});