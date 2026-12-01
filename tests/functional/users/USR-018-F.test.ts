import { assert } from 'chai'
import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { seedUser, userMessages } from '@/data/users.data'
import { createUser } from '@/services/users/createUser.service'
import { updateUser } from '@/services/users/updateUser.service'

describe('PUT /usuarios/{_id}', () => {
  it('[USR-018-F] - Validar que a edição para um email de outro usuário é rejeitada', async () => {
    const { json: created } = await createUser(buildUser(), HttpStatus.CREATED)

    const { json } = await updateUser(created._id, buildUser({ email: seedUser.email }), HttpStatus.BAD_REQUEST)

    assert.deepEqual(json, { message: userMessages.duplicatedEmail })
  })
})
