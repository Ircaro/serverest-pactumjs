import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { loginMessages, seedCredentials } from '@/data/login.data'
import { loginSchema } from '@/schemas/login.schema'
import { login } from '@/services/login/login.service'
import { assertSchema } from '@/utils/assertSchema'

describe('POST /login', () => {
  it('[LGN-001-F] - Validar que credenciais válidas retornam um token Bearer no formato JWT', async () => {
    const { json } = await login(seedCredentials, HttpStatus.OK)

    assertSchema(json, loginSchema)
    assert.equal(json.message, loginMessages.success)
  })
})
