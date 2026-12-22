import express, { Request, Response, NextFunction } from "express";
import { requireAuth } from "@repo/auth-config";

import { Cart } from "../models/cart";
import { CartItem } from "../models/cart-item";

const router = express.Router();

router.delete(
  "/carts/items/:productId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const cart = await Cart.findOne({
        userId: req.currentUser!.id,
      });

      if (!cart) {
        return res.status(404).send({ message: "Cart not found" });
      }

      const item = await CartItem.findOneAndDelete({
        cartId: cart._id,
        productId: req.params.productId,
      });

      if (!item) {
        return res.status(404).send({
          message: "Cart item not found",
        });
      }

      await Cart.findByIdAndUpdate(cart._id, {
        $pull: { items: item._id },
      });

      return res.status(200).send({
        message: "Cart item removed successfully",
      });
    } catch (error) {
      next(error);
    }
  }
);

export { router as deleteCartRouter };