import { faker } from '@faker-js/faker'
import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { getUsers } from '@/services/users/getUsers.service'

describe('GET /usuarios', () => {
  it('[USR-004-F] - Validar que um filtro sem correspondência retorna lista vazia com status 200', async () => {
    const unknownName = `unknown-${faker.string.alphanumeric(12)}`

    const { json } = await getUsers({ nome: unknownName }, HttpStatus.OK)

    assert.equal(json.quantidade, 0)
    assert.isEmpty(json.usuarios)
  })
})
