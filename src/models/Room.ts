import mongoose, { Schema, models, model } from "mongoose";

const RoomSchema = new Schema(
    {
        title: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        description: { type: String, required: true },
        images: [{ type: String }],
        pricePerNight: { type: Number, required: true },
        maxGuests: { type: Number, required: true },
        amenities: [{ type: String }],
        available: { type: Boolean, default: true},
    },
    {timestamps: true}
);

const Room = models.Room || model('Room', RoomSchema);

export default Room;