import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { userListSchema } from '@/schemas/user.schema'
import { getUsers } from '@/services/users/getUsers.service'
import { assertSchema } from '@/utils/assertSchema'

describe('GET /usuarios', () => {
  it('[USR-001-F] - Validar que a listagem respeita o contrato e que a quantidade é igual ao tamanho da lista', async () => {
    const { json } = await getUsers({}, HttpStatus.OK)

    assertSchema(json, userListSchema)
    assert.isAtLeast(json.quantidade, 1)
    assert.lengthOf(json.usuarios, json.quantidade)
  })
})
