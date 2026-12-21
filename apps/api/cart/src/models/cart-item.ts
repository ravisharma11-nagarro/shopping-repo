import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICartItem extends Document {
  cartId: mongoose.Types.ObjectId;
  productId: string;
  quantity: number;
}

const cartItemSchema = new Schema<ICartItem>(
  {
    cartId: {
      type: Schema.Types.ObjectId,
      ref: "Cart",
      required: true,
      index: true,
    },
    productId: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

// A product can appear only once in a particular cart.
cartItemSchema.index(
  { cartId: 1, productId: 1 },
  { unique: true }
);

export const CartItem: Model<ICartItem> =
  mongoose.models.CartItem ||
  mongoose.model<ICartItem>("CartItem", cartItemSchema);