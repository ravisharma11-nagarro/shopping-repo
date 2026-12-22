import express, { Request, Response } from 'express';
import { body } from 'express-validator';
import {
  validateRequest,
  NotFoundError,
  requireAuth,
  NotAuthorizedError,
} from '@repo/auth-config';
import { Product } from '../models/product';

const router = express.Router();

router.put(
  '/products/:id',
  requireAuth,
  [
    body('name')
      .not()
      .isEmpty()
      .withMessage('Name is required'),
    body('price')
      .isFloat({ gt: 0 })
      .withMessage('Price must be provided and must be greater than 0'),
  ],
  validateRequest,
  async (req: Request, res: Response) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
      throw new NotFoundError();
    }

    if (product.userId !== req.currentUser!.id) {
      throw new NotAuthorizedError();
    }

    product.set({
      title: req.body.name,
      price: req.body.price,
    });
    await product.save();

    res.send(product);
  }
);

export { router as updateProductRouter };
