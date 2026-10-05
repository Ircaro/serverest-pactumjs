import { existsSync } from 'node:fs'

if (existsSync('.env')) process.loadEnvFile()

export const env = {
  baseUrl: process.env.BASE_URL ?? 'http://localhost:3000',
  requestTimeout: Number(process.env.REQUEST_TIMEOUT ?? 10000),
}
