import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { productListSchema } from '@/schemas/product.schema'
import { getProducts } from '@/services/products/getProducts.service'
import { assertSchema } from '@/utils/assertSchema'

describe('GET /produtos', () => {
  it('[PRD-001-F] - Validar que a listagem respeita o contrato e que a quantidade é igual ao tamanho da lista', async () => {
    const { json } = await getProducts(HttpStatus.OK)

    assertSchema(json, productListSchema)
    assert.isAtLeast(json.quantidade, 1)
    assert.lengthOf(json.produtos, json.quantidade)
  })
})
