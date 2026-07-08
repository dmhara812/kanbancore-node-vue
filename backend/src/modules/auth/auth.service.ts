import { prisma } from '../../config/prisma.js';
import { ConflictError, ForbiddenError } from '../../shared/errors.js';
import { serializeUser } from '../../shared/serializers.js';
import { getPasswordHash, verifyPassword } from '../../utils/password.js';
import { createAccessToken, createRefreshToken } from '../../utils/tokens.js';
import type { LoginInput, RegisterInput } from './auth.schemas.js';

export async function registerUser(input: RegisterInput) {
  const existingUser = await prisma.user.findUnique({ where: { email: input.email } });

  if (existingUser) {
    throw new ConflictError('Email already registered');
  }

  const hashedPassword = await getPasswordHash(input.password);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      hashedPassword,
    },
  });

  return serializeUser(user);
}

export async function loginUser(input: LoginInput) {
  const email = input.email ?? input.username;
  const user = email ? await prisma.user.findUnique({ where: { email } }) : null;

  if (!user || !(await verifyPassword(input.password, user.hashedPassword))) {
    throw new ForbiddenError('Invalid credentials');
  }

  if (!user.isActive) {
    throw new ForbiddenError('Inactive user');
  }

  return {
    access_token: createAccessToken(user.id),
    refresh_token: createRefreshToken(user.id),
    token_type: 'bearer',
  };
}
