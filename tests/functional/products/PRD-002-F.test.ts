import { assert } from 'chai'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { productMessages } from '@/data/products.data'
import { createdSchema } from '@/schemas/common.schema'
import { productSchema } from '@/schemas/product.schema'
import { createProduct } from '@/services/products/createProduct.service'
import { getProductById } from '@/services/products/getProductById.service'
import { assertSchema } from '@/utils/assertSchema'
import { createSession } from '@/utils/session'

describe('POST /produtos', () => {
  it('[PRD-002-F] - Validar que um administrador cadastra um produto e os dados ficam salvos', async () => {
    const token = await createSession('true')
    const product = buildProduct()

    const { json } = await createProduct(product, token, HttpStatus.CREATED)

    assertSchema(json, createdSchema)
    assert.equal(json.message, productMessages.created)
    const { json: saved } = await getProductById(json._id, HttpStatus.OK)
    assertSchema(saved, productSchema)
    assert.deepEqual(saved, { ...product, _id: json._id })
  })
})
