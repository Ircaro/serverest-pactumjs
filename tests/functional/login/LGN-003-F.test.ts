import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { loginMessages } from '@/data/login.data'
import type { ValidationError } from '@/interfaces/http.interface'
import { login } from '@/services/login/login.service'

describe('POST /login', () => {
  it('[LGN-003-F] - Validar que o login sem corpo informa os campos obrigatórios', async () => {
    const { json } = await login<ValidationError>({}, HttpStatus.BAD_REQUEST)

    assert.deepEqual(json, { email: loginMessages.required('email'), password: loginMessages.required('password') })
  })
})
