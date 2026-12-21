import express, { Request, Response } from 'express';
import { body } from 'express-validator';
import { requireAuth, validateRequest } from '@repo/auth-config';
import { Product } from '../models/product';

const router = express.Router();

router.post(
  '/products',
  requireAuth,
  [
    body('name').not().isEmpty().withMessage('Name is required'),
    body('image').not().isEmpty().withMessage('Image Url is required'),
    body('quantity')
      .isInt({ gt: 0 })
      .withMessage('Quantity must be greater than 0'),
    body('price')
      .isFloat({ gt: 0 })
      .withMessage('Price must be greater than 0'),
  ],
  validateRequest,
  async (req: Request, res: Response) => {
    const { name, price, quantity, image } = req.body;

    const product = Product.build({
      name,
      price,
      quantity,
      image,
      userId: req.currentUser!.id,
    });
    await product.save();

    res.status(201).send(product);
  }
);

export { router as createProductRouter };
