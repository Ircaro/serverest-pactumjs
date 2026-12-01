import { faker } from '@faker-js/faker'
import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { productMessages } from '@/data/products.data'
import { ID_LENGTH } from '@/data/users.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { getProductById } from '@/services/products/getProductById.service'

describe('GET /produtos/{_id}', () => {
  it('[PRD-007-F] - Validar que a busca por um id de produto inexistente retorna "não encontrado"', async () => {
    const { json } = await getProductById<MessageResponse>(faker.string.alphanumeric(ID_LENGTH), HttpStatus.BAD_REQUEST)

    assert.deepEqual(json, { message: productMessages.notFound })
  })
})
