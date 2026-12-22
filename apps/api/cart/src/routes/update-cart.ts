import express, { Request, Response, NextFunction } from "express";
import { body } from "express-validator";
import { requireAuth, validateRequest } from "@repo/auth-config";

import { Cart } from "../models/cart";
import { CartItem } from "../models/cart-item";
import { getProduct } from "../services/product.service";

const router = express.Router();

router.patch(
  "/carts/items/:productId",
  requireAuth,
  [
    body("quantity")
      .isInt({ min: 1 })
      .withMessage("Quantity must be at least 1"),
  ],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { productId } = req.params;
      const quantity = Number(req.body.quantity);

      const cart = await Cart.findOne({
        userId: req.currentUser!.id,
      });

      if (!cart) {
        return res.status(404).send({ message: "Cart not found" });
      }

      const product = await getProduct(productId as string);

      if (quantity > product.quantity) {
        return res.status(400).send({
          message: "Requested quantity exceeds available stock",
        });
      }

      const item = await CartItem.findOneAndUpdate(
        {
          cartId: cart._id,
          productId,
        },
        { $set: { quantity } },
        { new: true, runValidators: true }
      );

      if (!item) {
        return res.status(404).send({
          message: "Cart item not found",
        });
      }

      return res.status(200).send({
        message: "Cart item updated",
        item,
      });
    } catch (error) {
      next(error);
    }
  }
);

export { router as updateCartRouter };