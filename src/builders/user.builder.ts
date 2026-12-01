import { faker } from '@faker-js/faker'
import type { UserPayload } from '@/interfaces/user.interface'

export function buildUser(overrides: Partial<UserPayload> = {}): UserPayload {
  return {
    nome: faker.person.fullName(),
    email: `qa.${faker.string.alphanumeric(12).toLowerCase()}@qa.com`,
    password: faker.internet.password({ length: 12 }),
    administrador: 'true',
    ...overrides,
  }
}
