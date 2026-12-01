import { faker } from '@faker-js/faker'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { ID_LENGTH } from '@/data/users.data'
import { createdSchema, messageSchema, validationErrorSchema } from '@/schemas/common.schema'
import { productListSchema, productSchema } from '@/schemas/product.schema'
import { createProduct } from '@/services/products/createProduct.service'
import { getProductById } from '@/services/products/getProductById.service'
import { getProducts } from '@/services/products/getProducts.service'
import { assertContract } from '@/utils/assertContract'
import { createSession } from '@/utils/session'

describe('Contrato de /produtos', () => {
  let adminToken: string

  before(async () => {
    adminToken = await createSession('true')
  })

  it('[CTR-004-C] - Validar o contrato da listagem de produtos (200)', async () => {
    assertContract(await getProducts(HttpStatus.OK), productListSchema)
  })

  it('[CTR-004-C] - Validar o contrato do cadastro e da busca de produto por id (201 e 200)', async () => {
    const created = await createProduct(buildProduct(), adminToken, HttpStatus.CREATED)
    assertContract(created, createdSchema)
    assertContract(await getProductById(created.json._id, HttpStatus.OK), productSchema)
  })

  it('[CTR-004-C] - Validar o contrato do produto não encontrado (400)', async () => {
    assertContract(await getProductById(faker.string.alphanumeric(ID_LENGTH), HttpStatus.BAD_REQUEST), messageSchema)
  })

  it('[CTR-004-C] - Validar o contrato do erro de validação no cadastro de produto (400)', async () => {
    assertContract(
      await createProduct(buildProduct({ preco: 0 }), adminToken, HttpStatus.BAD_REQUEST),
      validationErrorSchema,
    )
  })

  it('[CTR-004-C] - Validar o contrato do token ausente (401) e do acesso negado (403)', async () => {
    assertContract(await createProduct(buildProduct(), undefined, HttpStatus.UNAUTHORIZED), messageSchema)
    const customerToken = await createSession('false')
    assertContract(await createProduct(buildProduct(), customerToken, HttpStatus.FORBIDDEN), messageSchema)
  })
})
