import { buildUser } from '@/builders/user.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { seedUser } from '@/data/users.data'
import { createdSchema, messageSchema, validationErrorSchema } from '@/schemas/common.schema'
import { createUser } from '@/services/users/createUser.service'
import { deleteUser } from '@/services/users/deleteUser.service'
import { updateUser } from '@/services/users/updateUser.service'
import { assertContract } from '@/utils/assertContract'

describe('Contrato de /usuarios (escrita)', () => {
  it('[CTR-002-C] - Validar o contrato do cadastro de usuário (201)', async () => {
    assertContract(await createUser(buildUser(), HttpStatus.CREATED), createdSchema)
  })

  it('[CTR-002-C] - Validar o contrato do erro de validação no cadastro (400)', async () => {
    assertContract(await createUser({}, HttpStatus.BAD_REQUEST), validationErrorSchema)
  })

  it('[CTR-002-C] - Validar o contrato do email duplicado no cadastro (400)', async () => {
    assertContract(await createUser(buildUser({ email: seedUser.email }), HttpStatus.BAD_REQUEST), messageSchema)
  })

  it('[CTR-002-C] - Validar o contrato da edição de usuário (200)', async () => {
    const { json } = await createUser(buildUser(), HttpStatus.CREATED)
    assertContract(await updateUser(json._id, buildUser(), HttpStatus.OK), messageSchema)
  })

  it('[CTR-002-C] - Validar o contrato da exclusão de usuário (200)', async () => {
    const { json } = await createUser(buildUser(), HttpStatus.CREATED)
    assertContract(await deleteUser(json._id, HttpStatus.OK), messageSchema)
  })
})
