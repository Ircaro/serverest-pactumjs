import { faker } from '@faker-js/faker'
import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { ID_LENGTH, userMessages } from '@/data/users.data'
import type { ValidationError } from '@/interfaces/http.interface'
import { getUserById } from '@/services/users/getUserById.service'

describe('GET /usuarios/{_id}', () => {
  it('[USR-010-F] - Validar que um id com formato válido e inexistente retorna usuário não encontrado', async () => {
    const unknownId = faker.string.alphanumeric(ID_LENGTH)

    const { json } = await getUserById<ValidationError>(unknownId, HttpStatus.BAD_REQUEST)

    assert.deepEqual(json, { message: userMessages.notFound })
  })
})
