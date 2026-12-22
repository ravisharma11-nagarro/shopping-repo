import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: Number(process.env.PORT) || 8000,
  jwtSecret: process.env.JWT_SECRET || 'SECRET',
  consulUrl: process.env.CONSUL_URL || 'http://localhost:8500',
};

export interface RouteRule {
  path: string;
  serviceName: string;
  fallbackUrl: string;
  protected: boolean;
}

export const serviceRoutes: RouteRule[] = [
  {
    path: '/api/v1/auth',
    serviceName: 'auth',
    fallbackUrl: 'http://localhost:3001',
    protected: false,
  },
  {
    path: '/api/v1/products',
    serviceName: 'products',
    fallbackUrl: 'http://localhost:3002',
    protected: false,
  },
  {
    path: '/api/v1/carts',
    serviceName: 'carts',
    fallbackUrl: 'http://localhost:3003',
    protected: true,
  },
];
