import { assert } from 'chai'
import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { seedUser, userMessages } from '@/data/users.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { createUser } from '@/services/users/createUser.service'

describe('POST /usuarios', () => {
  it('[USR-013-F] - Validar que o cadastro com email já usado é rejeitado', async () => {
    const { json } = await createUser<MessageResponse>(buildUser({ email: seedUser.email }), HttpStatus.BAD_REQUEST)

    assert.deepEqual(json, { message: userMessages.duplicatedEmail })
  })
})
