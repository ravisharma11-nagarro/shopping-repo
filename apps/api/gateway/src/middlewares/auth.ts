import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';

interface JwtPayload {
  sub: string;
  role?: string;
}

function extractUser(req: Request): boolean {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return false;

  const token = authHeader.split(' ')[1];
  const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload;
  const role = decoded.role ?? 'user';

  req.user = { id: decoded.sub, role };
  req.headers['x-user-id'] = decoded.sub;
  req.headers['x-user-role'] = role;
  return true;
}

// Strict: blocks unauthenticated requests (used on /api/cart)
export function verifyJwt(req: Request, res: Response, next: NextFunction): void {
  try {
    if (!extractUser(req)) {
      res.status(401).json({ error: 'Authentication required to access cart' });
      return;
    }
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// Optional: attaches user if token exists, otherwise continues as guest
export function optionalJwt(req: Request, _res: Response, next: NextFunction): void {
  try {
    extractUser(req);
  } catch {
    delete req.headers['x-user-id'];
    delete req.headers['x-user-role'];
  }
  next();
}
