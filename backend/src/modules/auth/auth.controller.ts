import type { Request, Response } from 'express';
import { serializeUser } from '../../shared/serializers.js';
import { loginUser, registerUser } from './auth.service.js';

export async function register(req: Request, res: Response) {
  const user = await registerUser(req.body);
  return res.status(201).json(user);
}

export async function login(req: Request, res: Response) {
  const tokens = await loginUser(req.body);
  return res.json(tokens);
}

export async function me(req: Request, res: Response) {
  return res.json({ user: serializeUser(req.user!) });
}
