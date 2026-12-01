import { assert } from 'chai'
import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { userMessages } from '@/data/users.data'
import { createUser } from '@/services/users/createUser.service'
import { getUserById } from '@/services/users/getUserById.service'
import { updateUser } from '@/services/users/updateUser.service'

describe('PUT /usuarios/{_id}', () => {
  it('[USR-016-F] - Validar que a edição de um usuário existente substitui todos os dados', async () => {
    const { json: created } = await createUser(buildUser({ administrador: 'false' }), HttpStatus.CREATED)
    const changes = buildUser({ administrador: 'true' })

    const { json } = await updateUser(created._id, changes, HttpStatus.OK)

    assert.deepEqual(json, { message: userMessages.updated })
    const { json: saved } = await getUserById(created._id, HttpStatus.OK)
    assert.deepEqual(saved, { ...changes, _id: created._id })
  })
})
