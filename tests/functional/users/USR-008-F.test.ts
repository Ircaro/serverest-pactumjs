import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { userMessages } from '@/data/users.data'
import type { ValidationError } from '@/interfaces/http.interface'
import { getUsers } from '@/services/users/getUsers.service'

describe('GET /usuarios', () => {
  it('[USR-008-F] - Validar que um parâmetro de busca desconhecido é rejeitado', async () => {
    const param = 'cidade'

    const { json } = await getUsers<ValidationError>({ [param]: 'Recife' }, HttpStatus.BAD_REQUEST)

    assert.deepEqual(json, { [param]: userMessages.paramNotAllowed(param) })
  })
})
