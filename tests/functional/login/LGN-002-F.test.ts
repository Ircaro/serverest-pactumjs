import { assert } from 'chai'
import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { loginMessages, seedCredentials } from '@/data/login.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { login } from '@/services/login/login.service'

const scenarios = [
  { scenario: 'senha errada para um email existente', payload: { ...seedCredentials, password: 'senha-errada' } },
  { scenario: 'email não cadastrado', payload: { email: buildUser().email, password: seedCredentials.password } },
  {
    scenario: 'email com letras maiúsculas',
    payload: { ...seedCredentials, email: seedCredentials.email.toUpperCase() },
  },
]

describe('POST /login', () => {
  for (const { scenario, payload } of scenarios) {
    it(`[LGN-002-F] - Validar que o login é recusado com ${scenario}`, async () => {
      const { json } = await login<MessageResponse>(payload, HttpStatus.UNAUTHORIZED)

      assert.deepEqual(json, { message: loginMessages.invalidCredentials })
    })
  }
})
