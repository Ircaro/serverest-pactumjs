import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import type { UserPayload } from '@/interfaces/user.interface'
import { login } from '@/services/login/login.service'
import { createUser } from '@/services/users/createUser.service'

export async function createSession(administrador: UserPayload['administrador']): Promise<string> {
  const user = buildUser({ administrador })
  await createUser(user, HttpStatus.CREATED)
  const { json } = await login({ email: user.email, password: user.password }, HttpStatus.OK)
  return json.authorization
}
