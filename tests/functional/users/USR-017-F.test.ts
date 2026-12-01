import { faker } from '@faker-js/faker'
import { assert } from 'chai'
import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { ID_LENGTH, userMessages } from '@/data/users.data'
import type { CreatedResponse } from '@/interfaces/http.interface'
import { createdSchema } from '@/schemas/common.schema'
import { updateUser } from '@/services/users/updateUser.service'
import { assertSchema } from '@/utils/assertSchema'

describe('PUT /usuarios/{_id}', () => {
  it('[USR-017-F] - Validar que a edição de um id inexistente cadastra um novo usuário com outro id', async () => {
    const unknownId = faker.string.alphanumeric(ID_LENGTH)

    const { json } = await updateUser<CreatedResponse>(unknownId, buildUser(), HttpStatus.CREATED)

    assertSchema(json, createdSchema)
    assert.equal(json.message, userMessages.created)
    assert.notEqual(json._id, unknownId)
  })
})
