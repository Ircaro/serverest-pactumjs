import { faker } from '@faker-js/faker'
import type { ProductPayload } from '@/interfaces/product.interface'

export function buildProduct(overrides: Partial<ProductPayload> = {}): ProductPayload {
  return {
    nome: `${faker.commerce.productName()} ${faker.string.alphanumeric(8)}`,
    preco: faker.number.int({ min: 1, max: 5000 }),
    descricao: faker.commerce.productDescription(),
    quantidade: faker.number.int({ min: 0, max: 500 }),
    ...overrides,
  }
}
