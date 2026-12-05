
import mongoose, { Schema, models, model } from "mongoose";

const GalleryImageSchema = new Schema(
  {
    title: {
      type: String,
      default: "",
    },
    imageUrl: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: "general",
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const GalleryImage =
  models.GalleryImage ||
  model("GalleryImage", GalleryImageSchema, "gallery");

export default GalleryImage;