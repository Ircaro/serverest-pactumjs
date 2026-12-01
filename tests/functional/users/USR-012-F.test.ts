import { assert } from 'chai'
import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { userMessages } from '@/data/users.data'
import { createdSchema } from '@/schemas/common.schema'
import { createUser } from '@/services/users/createUser.service'
import { getUserById } from '@/services/users/getUserById.service'
import { assertSchema } from '@/utils/assertSchema'

describe('POST /usuarios', () => {
  it('[USR-012-F] - Validar que o cadastro de um usuário válido persiste os dados enviados', async () => {
    const user = buildUser()

    const { json } = await createUser(user, HttpStatus.CREATED)

    assertSchema(json, createdSchema)
    assert.equal(json.message, userMessages.created)
    const { json: saved } = await getUserById(json._id, HttpStatus.OK)
    assert.deepEqual(saved, { ...user, _id: json._id })
  })
})
