import { assert } from 'chai'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { invalidProductFields } from '@/data/products.data'
import type { ValidationError } from '@/interfaces/http.interface'
import { createProduct } from '@/services/products/createProduct.service'
import { createSession } from '@/utils/session'

describe('POST /produtos', () => {
  let token: string

  before(async () => {
    token = await createSession('true')
  })

  for (const { scenario, field, value, message } of invalidProductFields) {
    it(`[PRD-006-F] - Validar que o cadastro de produto rejeita ${scenario}`, async () => {
      const { json } = await createProduct<ValidationError>(
        buildProduct({ [field]: value }),
        token,
        HttpStatus.BAD_REQUEST,
      )

      assert.deepEqual(json, { [field]: message })
    })
  }
})
