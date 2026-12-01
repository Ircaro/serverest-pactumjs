import { assert } from 'chai'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { productMessages } from '@/data/products.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { createProduct } from '@/services/products/createProduct.service'
import { createSession } from '@/utils/session'

describe('POST /produtos', () => {
  it('[PRD-005-F] - Validar que um usuário que não é administrador não cadastra produto', async () => {
    const token = await createSession('false')

    const { json } = await createProduct<MessageResponse>(buildProduct(), token, HttpStatus.FORBIDDEN)

    assert.deepEqual(json, { message: productMessages.adminOnly })
  })
})
