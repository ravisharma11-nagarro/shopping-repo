import express, { Request, Response, NextFunction } from "express";
import { requireAuth } from "@repo/auth-config";

import { Cart } from "../models/cart";
import { CartItem } from "../models/cart-item";
import { getProduct } from "../services/product.service";

const router = express.Router();

router.get(
  "/carts/items",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const cart = await Cart.findOne({
        userId: req.currentUser!.id,
      });

      if (!cart) {
        return res.status(200).send({
          items: [],
          total: 0,
        });
      }

      const cartItems = await CartItem.find({
        cartId: cart._id,
      });

      const items = await Promise.all(
        cartItems.map(async (item) => {
          const product = await getProduct(item.productId);

          return {
            cartItemId: item._id,
            productId: item.productId,
            name: product.name,
            image: product.image,
            price: product.price,
            quantity: item.quantity,
            subtotal: product.price * item.quantity,
          };
        })
      );

      const total = items.reduce(
        (sum, item) => sum + item.subtotal,
        0
      );

      return res.status(200).send({
        cartId: cart._id,
        items,
        total,
      });
    } catch (error) {
      next(error);
    }
  }
);

export { router as getCartRouter };