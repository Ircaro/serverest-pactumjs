import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { seedUser } from '@/data/users.data'
import { userSchema } from '@/schemas/user.schema'
import { getUserById } from '@/services/users/getUserById.service'
import { assertSchema } from '@/utils/assertSchema'

describe('GET /usuarios/{_id}', () => {
  it('[USR-009-F] - Validar que a busca por id existente retorna o usuário dentro do contrato', async () => {
    const { json } = await getUserById(seedUser._id, HttpStatus.OK)

    assertSchema(json, userSchema)
    assert.deepInclude(json, seedUser)
  })
})
