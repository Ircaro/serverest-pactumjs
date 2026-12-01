import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { userMessages } from '@/data/users.data'
import type { ValidationError } from '@/interfaces/http.interface'
import type { UserPayload } from '@/interfaces/user.interface'
import { createUser } from '@/services/users/createUser.service'

describe('POST /usuarios', () => {
  it('[USR-015-F] - Validar que o cadastro com campos em branco ou fora do formato é rejeitado campo a campo', async () => {
    const payload = { nome: '', email: 'email-sem-arroba', password: '', administrador: 'sim' }

    const { json } = await createUser<ValidationError>(payload as unknown as UserPayload, HttpStatus.BAD_REQUEST)

    assert.deepEqual(json, {
      nome: userMessages.blank('nome'),
      email: userMessages.invalidEmail,
      password: userMessages.blank('password'),
      administrador: userMessages.invalidAdmin,
    })
  })
})
