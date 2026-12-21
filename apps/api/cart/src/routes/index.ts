import express from 'express';
import { createCartRouter } from './create-cart';
import { deleteCartRouter } from './delete-cart';
import { updateCartRouter } from './update-cart';
import { getCartRouter } from './get-cart';


const router = express.Router();

const v1Router = express.Router();

v1Router.use(createCartRouter);
v1Router.use(deleteCartRouter);
v1Router.use(updateCartRouter);
v1Router.use(getCartRouter);


router.use('/api/v1', v1Router);

export default router;
