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

export function verifyJwt(req: Request, res: Response, next: NextFunction): void {
  try {
    if (!extractUser(req)) {
      res.status(401).json({ error: 'Create an account or sign in to access view Cart' });
      return;
    }
    next();
  } catch {
    res.status(401).json({ error: 'Unable to access your account. Please log in again.' });
  }
}

export function optionalJwt(req: Request, _res: Response, next: NextFunction): void {
  try {
    extractUser(req);
  } catch {
    delete req.headers['x-user-id'];
    delete req.headers['x-user-role'];
  }
  next();
}
