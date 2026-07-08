import type { NextFunction, Request, Response } from 'express';
import { prisma } from '../config/prisma.js';
import { ForbiddenError, UnauthorizedError } from '../shared/errors.js';
import { verifyToken } from '../utils/tokens.js';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        name: string;
        email: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
      };
    }
  }
}

export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
      return next(new UnauthorizedError('Not authenticated'));
    }

    const token = authorization.replace('Bearer ', '').trim();
    const payload = verifyToken(token, 'access');

    const user = await prisma.user.findUnique({ where: { id: payload.sub } });

    if (!user || !user.isActive) {
      return next(new ForbiddenError(user ? 'Inactive user' : 'Invalid or expired token'));
    }

    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    next();
  } catch (error) {
    next(new ForbiddenError('Invalid or expired token'));
  }
}
