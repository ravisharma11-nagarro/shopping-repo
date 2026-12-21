import { createServer } from './server';
import { connectDB } from './db/connect';
import { log } from '@repo/logger';

const start = async () => {
  await connectDB();
  const { PORT: authPort = 3001 } = process.env;

  const app = createServer();

  app.listen(authPort, () => {
    log(`Auth service listening on the port ${authPort}`);
  });
};

start();
