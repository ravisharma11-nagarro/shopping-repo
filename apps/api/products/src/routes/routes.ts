import express from 'express';

import { createProductRouter } from './new';
import { showProductRouter } from './getById';
import { indexProductRouter } from './index';
import { updateProductRouter } from './update';

const router = express.Router();

const v1Router = express.Router();

v1Router.use(createProductRouter);
v1Router.use(showProductRouter);
v1Router.use(indexProductRouter);
v1Router.use(updateProductRouter);


router.use('/api/v1', v1Router);

export default router;
