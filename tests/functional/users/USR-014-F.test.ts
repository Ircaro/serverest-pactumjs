import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { userMessages } from '@/data/users.data'
import type { ValidationError } from '@/interfaces/http.interface'
import { createUser } from '@/services/users/createUser.service'

describe('POST /usuarios', () => {
  it('[USR-014-F] - Validar que o cadastro sem corpo informa todos os campos obrigatórios', async () => {
    const { json } = await createUser<ValidationError>({}, HttpStatus.BAD_REQUEST)

    assert.deepEqual(json, {
      nome: userMessages.required('nome'),
      email: userMessages.required('email'),
      password: userMessages.required('password'),
      administrador: userMessages.required('administrador'),
    })
  })
})
