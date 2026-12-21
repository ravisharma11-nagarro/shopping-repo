import cors from 'cors';
import cookieSession from 'cookie-session';
import express, { json, type Express } from 'express';
import router from './routes';
import { errorHandler, NotFoundError } from '@repo/auth-config';
import { log } from '@repo/logger';

export const createServer = (): Express => {
  // const { JWT_KEY: jwtKey = "SECRET" } = process.env || {};
  const app = express();

  // if (!jwtKey) {
  //   log('System Token configuration is missing');
  //   throw new Error('Internal Server configuration is not defined');
  // }

  app
    .disable('x-powered-by')
    .use(express.urlencoded({ extended: true }))
    .use(express.json())
    .use(cors());

  app.set('trust proxy', true);
  app.use(json());
  app.use(
    cookieSession({
      signed: false,
      secure: false
    })
  );

  app.use(router);

  app.all('/{*splat}', async (req, res) => {
    throw new NotFoundError();
  });

  app.use(errorHandler);

  return app;
};