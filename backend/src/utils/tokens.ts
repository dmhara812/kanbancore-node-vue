import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ForbiddenError } from '../shared/errors.js';

type TokenType = 'access' | 'refresh';

type JwtPayload = {
  sub: string;
  type: TokenType;
};

export function createAccessToken(subject: string) {
  return jwt.sign(
    { sub: subject, type: 'access' },
    env.jwtSecretKey,
    { expiresIn: `${env.accessTokenExpireMinutes}m` as never },
  );
}

export function createRefreshToken(subject: string) {
  return jwt.sign(
    { sub: subject, type: 'refresh' },
    env.jwtSecretKey,
    { expiresIn: `${env.refreshTokenExpireDays}d` as never },
  );
}

export function verifyToken(token: string, expectedType: TokenType) {
  const decoded = jwt.verify(token, env.jwtSecretKey) as JwtPayload;

  if (decoded.type !== expectedType || !decoded.sub) {
    throw new ForbiddenError('Invalid or expired token');
  }

  return decoded;
}
