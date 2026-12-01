import { HttpStatus } from '@/constants/httpStatus'
import { seedCredentials } from '@/data/login.data'
import { messageSchema, validationErrorSchema } from '@/schemas/common.schema'
import { loginSchema } from '@/schemas/login.schema'
import { login } from '@/services/login/login.service'
import { assertContract } from '@/utils/assertContract'

describe('Contrato de /login', () => {
  it('[CTR-003-C] - Validar o contrato do login com sucesso (200)', async () => {
    assertContract(await login(seedCredentials, HttpStatus.OK), loginSchema)
  })

  it('[CTR-003-C] - Validar o contrato das credenciais inválidas (401)', async () => {
    assertContract(await login({ ...seedCredentials, password: 'errada' }, HttpStatus.UNAUTHORIZED), messageSchema)
  })

  it('[CTR-003-C] - Validar o contrato do erro de validação no login (400)', async () => {
    assertContract(await login({}, HttpStatus.BAD_REQUEST), validationErrorSchema)
  })
})
