import express from 'express';

import { currentUserRouter } from './current-user';
import { signinRouter } from './signin';
import { signoutRouter } from './signout';
import { signupRouter } from './signup';

const router = express.Router();

const v1Router = express.Router();

v1Router.use(currentUserRouter);
v1Router.use(signinRouter);
v1Router.use(signoutRouter);
v1Router.use(signupRouter);


router.use('/api/v1', v1Router);

export default router;
