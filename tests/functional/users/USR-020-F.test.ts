import { faker } from '@faker-js/faker'
import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { ID_LENGTH, userMessages } from '@/data/users.data'
import { deleteUser } from '@/services/users/deleteUser.service'

describe('DELETE /usuarios/{_id}', () => {
  it('[USR-020-F] - Validar que a exclusão de um id inexistente informa que nada foi excluído', async () => {
    const { json } = await deleteUser(faker.string.alphanumeric(ID_LENGTH), HttpStatus.OK)

    assert.deepEqual(json, { message: userMessages.nothingDeleted })
  })
})
