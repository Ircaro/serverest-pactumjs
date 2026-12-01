import { assert } from 'chai'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { invalidTokens, productMessages } from '@/data/products.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { createProduct } from '@/services/products/createProduct.service'

describe('POST /produtos', () => {
  for (const { scenario, token } of invalidTokens) {
    it(`[PRD-004-F] - Validar que o cadastro de produto é recusado com token ${scenario}`, async () => {
      const { json } = await createProduct<MessageResponse>(buildProduct(), token, HttpStatus.UNAUTHORIZED)

      assert.deepEqual(json, { message: productMessages.invalidToken })
    })
  }
})
