import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  APP_NAME: z.string().default('KanbanCore API'),
  APP_ENV: z.string().default('local'),
  APP_DEBUG: z.coerce.boolean().default(true),
  APP_VERSION: z.string().default('0.1.0'),
  PORT: z.coerce.number().default(8000),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET_KEY: z.string().min(8),
  JWT_ALGORITHM: z.string().default('HS256'),
  ACCESS_TOKEN_EXPIRE_MINUTES: z.coerce.number().default(30),
  REFRESH_TOKEN_EXPIRE_DAYS: z.coerce.number().default(7),
  CORS_ORIGINS: z.string().default(''),
});

const parsedEnv = envSchema.parse(process.env);

export const env = {
  appName: parsedEnv.APP_NAME,
  appEnv: parsedEnv.APP_ENV,
  appDebug: parsedEnv.APP_DEBUG,
  appVersion: parsedEnv.APP_VERSION,
  port: parsedEnv.PORT,
  databaseUrl: parsedEnv.DATABASE_URL,
  jwtSecretKey: parsedEnv.JWT_SECRET_KEY,
  jwtAlgorithm: parsedEnv.JWT_ALGORITHM,
  accessTokenExpireMinutes: parsedEnv.ACCESS_TOKEN_EXPIRE_MINUTES,
  refreshTokenExpireDays: parsedEnv.REFRESH_TOKEN_EXPIRE_DAYS,
  corsOrigins: parsedEnv.CORS_ORIGINS.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};
