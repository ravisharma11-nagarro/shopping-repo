import express, { Request, Response, NextFunction } from "express";
import { body } from "express-validator";
import { requireAuth, validateRequest } from "@repo/auth-config";

import { Cart } from "../models/cart";
import { CartItem } from "../models/cart-item";
import { getProduct } from "../services/product.service";

const router = express.Router();

router.post(
  "/carts/items",
  requireAuth,
  [
    body("productId").trim().notEmpty().withMessage("Product ID is required"),
    body("quantity")
      .isInt({ min: 1 })
      .withMessage("Quantity must be at least 1"),
  ],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { productId, quantity } = req.body;
      const userId = req.currentUser!.id;

      const product = await getProduct(productId);

      if (quantity > product.quantity) {
        return res.status(400).send({
          message: "Requested quantity exceeds available stock",
        });
      }

      // Find or create user's cart.
      const cart = await Cart.findOneAndUpdate(
        { userId },
        { $setOnInsert: { userId } },
        { new: true, upsert: true }
      );

      // Add quantity if product already exists.
      let cartItem = await CartItem.findOne({
        cartId: cart._id,
        productId,
      });

      if (cartItem) {
        const newQuantity = cartItem.quantity + Number(quantity);

        if (newQuantity > product.quantity) {
          return res.status(400).send({
            message: "Requested quantity exceeds available stock",
          });
        }

        cartItem.quantity = newQuantity;
        await cartItem.save();
      } else {
        cartItem = await CartItem.create({
          cartId: cart._id,
          productId,
          quantity,
        });

        await Cart.findByIdAndUpdate(cart._id, {
          $addToSet: { items: cartItem._id },
        });
      }

      return res.status(201).send({
        message: "Product added to cart",
        cartId: cart._id,
        item: cartItem,
      });
    } catch (error) {
      next(error);
    }
  }
);

export { router as createCartRouter };