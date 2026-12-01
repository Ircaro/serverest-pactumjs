import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import type { UserPayload } from '@/interfaces/user.interface'
import { login } from '@/services/login/login.service'
import { createUser } from '@/services/users/createUser.service'

export interface Session {
  userId: string
  token: string
}

export async function startSession(administrador: UserPayload['administrador']): Promise<Session> {
  const user = buildUser({ administrador })
  const { json: created } = await createUser(user, HttpStatus.CREATED)
  const { json } = await login({ email: user.email, password: user.password }, HttpStatus.OK)
  return { userId: created._id, token: json.authorization }
}

export async function createSession(administrador: UserPayload['administrador']): Promise<string> {
  const { token } = await startSession(administrador)
  return token
}
