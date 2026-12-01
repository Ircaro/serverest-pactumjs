import { assert } from 'chai'
import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { userMessages } from '@/data/users.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { createUser } from '@/services/users/createUser.service'
import { deleteUser } from '@/services/users/deleteUser.service'
import { getUserById } from '@/services/users/getUserById.service'

describe('DELETE /usuarios/{_id}', () => {
  it('[USR-019-F] - Validar que a exclusão remove o usuário e ele deixa de ser encontrado', async () => {
    const { json: created } = await createUser(buildUser(), HttpStatus.CREATED)

    const { json } = await deleteUser(created._id, HttpStatus.OK)

    assert.deepEqual(json, { message: userMessages.deleted })
    const { json: search } = await getUserById<MessageResponse>(created._id, HttpStatus.BAD_REQUEST)
    assert.deepEqual(search, { message: userMessages.notFound })
  })
})
