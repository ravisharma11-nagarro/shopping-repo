import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICart extends Document {
  userId: string;
  items: mongoose.Types.ObjectId[];
}

const cartSchema = new Schema<ICart>(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    items: [
      {
        type: Schema.Types.ObjectId,
        ref: "CartItem",
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Cart: Model<ICart> =
  mongoose.models.Cart ||
  mongoose.model<ICart>("Cart", cartSchema);