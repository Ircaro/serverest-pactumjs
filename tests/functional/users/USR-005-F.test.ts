import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { seedUser } from '@/data/users.data'
import { getUsers } from '@/services/users/getUsers.service'

describe('GET /usuarios', () => {
  it('[USR-005-F] - Validar que o filtro administrador=true retorna apenas administradores', async () => {
    const { json } = await getUsers({ administrador: 'true' }, HttpStatus.OK)

    assert.isTrue(json.usuarios.every((user) => user.administrador === 'true'))
    assert.include(
      json.usuarios.map((user) => user._id),
      seedUser._id,
    )
  })
})
