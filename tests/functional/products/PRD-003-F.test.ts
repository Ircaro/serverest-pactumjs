import { assert } from 'chai'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { productMessages } from '@/data/products.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { createProduct } from '@/services/products/createProduct.service'
import { createSession } from '@/utils/session'

describe('POST /produtos', () => {
  it('[PRD-003-F] - Validar que o cadastro de produto com nome já existente é rejeitado', async () => {
    const token = await createSession('true')
    const product = buildProduct()
    await createProduct(product, token, HttpStatus.CREATED)

    const { json } = await createProduct<MessageResponse>(
      buildProduct({ nome: product.nome }),
      token,
      HttpStatus.BAD_REQUEST,
    )

    assert.deepEqual(json, { message: productMessages.duplicatedName })
  })
})
