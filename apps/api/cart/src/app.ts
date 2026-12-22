import express from 'express';
import { json } from 'body-parser';
import cookieSession from 'cookie-session';
import { errorHandler, NotFoundError, currentUser } from '@repo/auth-config';
import router from './routes/index';

const app = express();
app
  .set('trust proxy', true)
  .use(json())
  .use(
    cookieSession({
      signed: false,
      secure: false,
    })
  )
  .use(currentUser)
  .use(router)

  .get('/health', (_req, res) => {
    res.status(200).json({
      status: 'UP',
      service: 'cart',
      timestamp: new Date().toISOString(),
    });
  })

  .all('/{*splat}', async (req, res) => {
    throw new NotFoundError();
  })

  .use(errorHandler);

export { app };
