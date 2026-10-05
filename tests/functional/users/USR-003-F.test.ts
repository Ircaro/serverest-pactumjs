import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { seedUser } from '@/data/users.data'
import { getUsers } from '@/services/users/getUsers.service'

describe('GET /usuarios', () => {
  it('[USR-003-F] - Validar que o filtro por nome aceita trecho do nome sem diferenciar maiúsculas', async () => {
    const partialName = 'fulano'

    const { json } = await getUsers({ nome: partialName }, HttpStatus.OK)

    assert.isTrue(json.usuarios.every((user) => user.nome.toLowerCase().includes(partialName)))
    assert.include(
      json.usuarios.map((user) => user._id),
      seedUser._id,
    )
  })
})
