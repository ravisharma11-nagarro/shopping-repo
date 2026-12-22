import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { config, serviceRoutes } from './config';
import { resolveServiceUrl } from './consul';
import { verifyJwt } from './middlewares/auth';
import aggregateRouter from './routes/aggregate';
import { log } from '@repo/logger';

const app = express();

app.use(helmet());
app.use(
  cors({
    // origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    // credentials: true,
  })
);
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// Health endpoints
app.get('/health', (_req, res) => {
  res.json({ status: 'UP', service: 'api-gateway' });
});

app.get('/health/services', async (_req, res) => {
  const checks = await Promise.all(
    serviceRoutes.map(async ({ serviceName, fallbackUrl }) => {
      try {
        const url = await resolveServiceUrl(serviceName);
        const healthRes = await fetch(`${url}/health`, {
          signal: AbortSignal.timeout(2000),
        });
        return {
          service: serviceName,
          url,
          status: healthRes.ok ? 'UP' : 'DOWN',
        };
      } catch {
        return { service: serviceName, url: fallbackUrl, status: 'UNREACHABLE' };
      }
    })
  );

  const allUp = checks.every((c) => c.status === 'UP');
  res.status(allUp ? 200 : 503).json({ gateway: 'UP', services: checks });
});

// Aggregated endpoint (products + optional cart)
app.use('/api/v1/aggregate', express.json(), aggregateRouter);

// Dynamic proxy routes
serviceRoutes.forEach((route) => {
  const proxy = createProxyMiddleware({
    changeOrigin: true,
    router: async () => resolveServiceUrl(route.serviceName),
    pathRewrite: (_path, req) => (req as express.Request).originalUrl,
    on: {
      error: (err, _req, res) => {
        if ('writeHead' in res && !res.headersSent) {
          res.writeHead(502, { 'Content-Type': 'application/json' });
          res.end(
            JSON.stringify({
              error: `Service '${route.serviceName}' unavailable`,
              details: err.message,
            })
          );
        }
      },
    },
  });

  // if (route.protected) {
  //   app.use(route.path, verifyJwt, proxy);
  // } else {
    app.use(route.path, proxy);
  // }
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Gateway route not found' });
});

app.listen(config.port, () => {
  log(`API Gateway running on http://localhost:${config.port}`);
  log('Mounted routes:' + serviceRoutes.map((r) => `${r.path} -> ${r.serviceName}`));
});
