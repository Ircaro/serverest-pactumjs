import { faker } from '@faker-js/faker'
import { HttpStatus } from '@/constants/httpStatus'
import { ID_LENGTH, seedUser } from '@/data/users.data'
import { messageSchema, validationErrorSchema } from '@/schemas/common.schema'
import { userListSchema, userSchema } from '@/schemas/user.schema'
import { getUserById } from '@/services/users/getUserById.service'
import { getUsers } from '@/services/users/getUsers.service'
import { assertContract } from '@/utils/assertContract'

describe('Contrato de /usuarios (leitura)', () => {
  it('[CTR-001-C] - Validar o contrato da listagem de usuários (200)', async () => {
    assertContract(await getUsers({}, HttpStatus.OK), userListSchema)
  })

  it('[CTR-001-C] - Validar o contrato do erro de filtro inválido na listagem (400)', async () => {
    assertContract(await getUsers({ administrador: 'abc' }, HttpStatus.BAD_REQUEST), validationErrorSchema)
  })

  it('[CTR-001-C] - Validar o contrato da busca de usuário por id (200)', async () => {
    assertContract(await getUserById(seedUser._id, HttpStatus.OK), userSchema)
  })

  it('[CTR-001-C] - Validar o contrato do usuário não encontrado (400)', async () => {
    assertContract(await getUserById(faker.string.alphanumeric(ID_LENGTH), HttpStatus.BAD_REQUEST), messageSchema)
  })
})
