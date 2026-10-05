import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { seedUser } from '@/data/users.data'
import { getUsers } from '@/services/users/getUsers.service'

describe('GET /usuarios', () => {
  it('[USR-002-F] - Validar que o filtro por email retorna somente o usuário com o email exato', async () => {
    const { json } = await getUsers({ email: seedUser.email }, HttpStatus.OK)

    assert.equal(json.quantidade, 1)
    assert.deepInclude(json.usuarios[0], seedUser)
  })
})
