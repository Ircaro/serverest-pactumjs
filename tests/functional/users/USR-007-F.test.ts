import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { userMessages } from '@/data/users.data'
import type { ValidationError } from '@/interfaces/http.interface'
import { getUsers } from '@/services/users/getUsers.service'

describe('GET /usuarios', () => {
  it('[USR-007-F] - Validar que o filtro por email com formato inválido é rejeitado', async () => {
    const { json } = await getUsers<ValidationError>({ email: 'fulano.qa.com' }, HttpStatus.BAD_REQUEST)

    assert.deepEqual(json, { email: userMessages.invalidEmail })
  })
})
